import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ImageScanner } from '../../components/reports/ImageScanner';
import { DuplicateWarning } from '../../components/reports/DuplicateWarning';
import { AlternativePrediction, Report } from '../../types';
import api from '../../services/api';
import {
  Camera,
  Upload,
  Sparkles,
  CheckCircle2,
  MapPin,
  AlertTriangle,
  ArrowRight,
  ArrowLeft,
  RotateCcw
} from 'lucide-react';

export const ReportWizardPage: React.FC = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');
  const [uploadedRelativeUrl, setUploadedRelativeUrl] = useState<string>('');

  const [isScanning, setIsScanning] = useState(false);
  const [aiResult, setAiResult] = useState<{
    issueType: string;
    category: string;
    confidence: number;
    priority: string;
    department: string;
    alternatives?: AlternativePrediction[];
    isAiOnline?: boolean;
  } | null>(null);
  const [isManualEditing, setIsManualEditing] = useState(false);

  const [issueType, setIssueType] = useState('Broken Fan');
  const [category, setCategory] = useState('Electrical Maintenance');
  const [priority, setPriority] = useState('Medium');
  const [departmentName, setDepartmentName] = useState('Electrical Maintenance');
  const [block, setBlock] = useState('Block A (Engineering)');
  const [floor, setFloor] = useState('2nd Floor');
  const [roomArea, setRoomArea] = useState('Room 204 (CSE Lab)');
  const [locationDescription, setLocationDescription] = useState('');
  const [description, setDescription] = useState('');
  const [latitude, setLatitude] = useState(13.0827);
  const [longitude, setLongitude] = useState(80.2707);

  const [duplicateData, setDuplicateData] = useState<{
    hasDuplicate: boolean;
    duplicateReport: Report | null;
    duplicateCount: number;
  }>({ hasDuplicate: false, duplicateReport: null, duplicateCount: 0 });

  const [submitting, setSubmitting] = useState(false);
  const [createdReport, setCreatedReport] = useState<Report | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      const url = URL.createObjectURL(file);
      setImagePreview(url);
    }
  };

  const handleStartAIScan = async () => {
    if (!selectedFile && !imagePreview) return;
    setStep(2);
    setIsScanning(true);

    try {
      const formData = new FormData();
      if (selectedFile) {
        formData.append('image', selectedFile);
      }
      const res = await api.post('/reports/scan', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      const data = res.data;
      setUploadedRelativeUrl(data.imageUrl);
      setAiResult(data.aiResult);

      setIssueType(data.aiResult.issueType);
      setCategory(data.aiResult.category);
      setPriority(data.aiResult.priority);
      setDepartmentName(data.aiResult.department);
    } catch (e: any) {
      console.warn('Scan error, using local fallback...');
      const fallbackResult = {
        issueType: selectedFile?.name.toLowerCase().includes('water') ? 'Water Leakage' : 'Broken Fan',
        category: selectedFile?.name.toLowerCase().includes('water') ? 'Plumbing' : 'Electrical Maintenance',
        confidence: 0.95,
        priority: 'Medium',
        department: 'Electrical Maintenance',
        alternatives: [
          { issueType: 'Broken Light', category: 'Electrical Maintenance', confidence: 0.2, priority: 'High', department: 'Electrical Maintenance' },
          { issueType: 'Damaged Furniture', category: 'Furniture Maintenance', confidence: 0.12, priority: 'Low', department: 'Furniture Maintenance' }
        ],
        isAiOnline: false
      };
      setAiResult(fallbackResult);
      setIssueType(fallbackResult.issueType);
      setCategory(fallbackResult.category);
      setPriority(fallbackResult.priority);
      setDepartmentName(fallbackResult.department);
    } finally {
      setIsScanning(false);
    }
  };

  const handleSelectAlternative = (alt: AlternativePrediction) => {
    setIssueType(alt.issueType);
    setCategory(alt.category);
    setPriority(alt.priority);
    setDepartmentName(alt.department);
    if (aiResult) {
      setAiResult({
        ...aiResult,
        issueType: alt.issueType,
        category: alt.category,
        priority: alt.priority,
        department: alt.department
      });
    }
  };

  const handleConfirmAI = async () => {
    setStep(3);
    try {
      const dupRes = await api.post('/reports/check-duplicates', {
        block,
        floor,
        issueType,
        category
      });
      if (dupRes.data.hasDuplicate) {
        setDuplicateData({
          hasDuplicate: true,
          duplicateReport: dupRes.data.duplicateReport,
          duplicateCount: dupRes.data.duplicateCount
        });
      }
    } catch (e) {
      // Optional
    }
  };

  const handleFinalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const formData = new FormData();
      if (selectedFile) formData.append('image', selectedFile);
      formData.append('existingImageUrl', uploadedRelativeUrl);
      formData.append('issueType', issueType);
      formData.append('category', category);
      formData.append('priority', priority);
      formData.append('departmentName', departmentName);
      formData.append('block', block);
      formData.append('floor', floor);
      formData.append('roomArea', roomArea);
      formData.append('locationDescription', locationDescription);
      formData.append('description', description);
      formData.append('latitude', latitude.toString());
      formData.append('longitude', longitude.toString());
      formData.append('aiConfidence', aiResult?.confidence.toString() || '0.94');

      const res = await api.post('/reports/create', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      setCreatedReport(res.data.report);
      setStep(4);
    } catch (err: any) {
      alert(err.response?.data?.message || 'Submission error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleFollowDuplicate = async () => {
    if (duplicateData.duplicateReport) {
      try {
        await api.post(`/reports/${duplicateData.duplicateReport._id}/upvote`);
        navigate(`/student/reports/${duplicateData.duplicateReport._id}`);
      } catch (e) {
        console.error(e);
      }
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Step Indicator Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-2xl font-extrabold text-white">AI Campus Problem Reporter</h2>
          <p className="text-xs text-slate-400 mt-0.5">Automated visual diagnostics & department dispatch</p>
        </div>

        <div className="flex items-center space-x-2">
          {[1, 2, 3, 4].map((s) => (
            <div
              key={s}
              className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                step === s
                  ? 'bg-emerald-500 text-slate-950 ring-4 ring-emerald-500/20'
                  : step > s
                  ? 'bg-emerald-500/20 text-emerald-400'
                  : 'bg-slate-800 text-slate-500'
              }`}
            >
              {step > s ? '✓' : s}
            </div>
          ))}
        </div>
      </div>

      {step === 1 && (
        <div className="rounded-3xl bg-slate-900 border border-slate-800 p-8 shadow-2xl space-y-6">
          <div className="text-center max-w-lg mx-auto">
            <h3 className="text-lg font-bold text-white">Step 1: Upload or Capture Campus Issue</h3>
            <p className="text-xs text-slate-400 mt-1">
              Take a clear picture of broken fans, lights, pipeline leaks, or hazards
            </p>
          </div>

          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/png, image/jpeg, image/jpg, image/webp"
            className="hidden"
          />

          {!imagePreview ? (
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-slate-700 hover:border-emerald-500 rounded-3xl p-12 text-center cursor-pointer transition-all bg-slate-950/50 hover:bg-emerald-500/5 group"
            >
              <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center group-hover:scale-110 transition-transform">
                <Camera className="w-8 h-8" />
              </div>
              <h4 className="text-sm font-bold text-white mt-4">Click to Browse or Capture Photo</h4>
              <p className="text-xs text-slate-500 mt-1">Supports JPG, PNG, WEBP up to 10MB</p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="relative rounded-2xl overflow-hidden border border-slate-700 bg-slate-950 aspect-[16/9] max-h-96 flex items-center justify-center">
                <img
                  src={imagePreview}
                  alt="Selected Preview"
                  className="w-full h-full object-contain"
                />
                <button
                  type="button"
                  onClick={() => {
                    setSelectedFile(null);
                    setImagePreview('');
                  }}
                  className="absolute top-3 right-3 px-3 py-1.5 rounded-xl bg-slate-950/80 text-xs font-semibold text-slate-300 hover:text-white border border-slate-700"
                >
                  Change Image
                </button>
              </div>

              <button
                type="button"
                onClick={handleStartAIScan}
                className="w-full py-3.5 rounded-2xl bg-emerald-500 text-slate-950 font-bold text-sm hover:bg-emerald-400 shadow-xl shadow-emerald-500/20 transition-all flex items-center justify-center space-x-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>Analyze with AI Neural Network</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {step === 2 && (
        <div className="space-y-6">
          <ImageScanner
            imagePreview={imagePreview}
            isScanning={isScanning}
            aiResult={aiResult}
            onConfirm={handleConfirmAI}
            onSelectAlternative={handleSelectAlternative}
            onToggleManualEdit={() => setIsManualEditing(!isManualEditing)}
            isManualEditing={isManualEditing}
          />

          {isManualEditing && (
            <div className="rounded-3xl bg-slate-900 border border-slate-800 p-6 shadow-xl space-y-4 animate-in fade-in duration-200">
              <h4 className="text-sm font-bold text-white">Manual Issue Override</h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Issue Type</label>
                  <select
                    value={issueType}
                    onChange={(e) => setIssueType(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
                  >
                    <option>Broken Fan</option>
                    <option>Broken Light</option>
                    <option>Water Leakage</option>
                    <option>Damaged Furniture</option>
                    <option>Dustbin Overflow</option>
                    <option>Damaged Door</option>
                    <option>Damaged Pathway</option>
                    <option>Electrical Issue</option>
                    <option>Washroom Issue</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Category</label>
                  <input
                    type="text"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Priority</label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
                  >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                    <option>Critical</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          <div className="flex justify-between">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold flex items-center space-x-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Back to Upload</span>
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <form onSubmit={handleFinalSubmit} className="space-y-6">
          {duplicateData.hasDuplicate && duplicateData.duplicateReport && (
            <DuplicateWarning
              duplicateReport={duplicateData.duplicateReport}
              duplicateCount={duplicateData.duplicateCount}
              onFollow={handleFollowDuplicate}
              onSubmitAnyway={() =>
                setDuplicateData({ hasDuplicate: false, duplicateReport: null, duplicateCount: 0 })
              }
            />
          )}

          <div className="rounded-3xl bg-slate-900 border border-slate-800 p-6 sm:p-8 shadow-2xl space-y-6">
            <div>
              <h3 className="text-lg font-bold text-white">Step 3: Specify Problem Location</h3>
              <p className="text-xs text-slate-400 mt-1">Help maintenance staff pinpoint exact spot</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Campus Block</label>
                <select
                  value={block}
                  onChange={(e) => setBlock(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
                >
                  <option>Block A (Engineering)</option>
                  <option>Block B (Science)</option>
                  <option>Block C (Main Block)</option>
                  <option>Admin Block</option>
                  <option>Central Library</option>
                  <option>Central Cafeteria</option>
                  <option>Sports Complex</option>
                  <option>Tech Park Block</option>
                  <option>Mechanical Block</option>
                  <option>Boys Hostel Block 1</option>
                  <option>Girls Hostel Block 2</option>
                  <option>Campus Main Grounds</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Floor Level</label>
                <select
                  value={floor}
                  onChange={(e) => setFloor(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
                >
                  <option>Ground Floor</option>
                  <option>1st Floor</option>
                  <option>2nd Floor</option>
                  <option>3rd Floor</option>
                  <option>4th Floor</option>
                  <option>Terrace / Roof</option>
                  <option>Basement</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Room / Specific Spot</label>
                <input
                  type="text"
                  required
                  value={roomArea}
                  onChange={(e) => setRoomArea(e.target.value)}
                  placeholder="e.g. Room 204 (CSE Lab)"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">
                Detailed Problem Description (Optional)
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="e.g. Fan blades wobbling severely, sparks seen on switch..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-emerald-400" />
                <div>
                  <p className="text-xs font-semibold text-white">Campus Map Coordinates</p>
                  <p className="text-[10px] text-slate-400 font-mono">
                    Lat: {latitude.toFixed(4)}, Lng: {longitude.toFixed(4)}
                  </p>
                </div>
              </div>
              <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2.5 py-1 rounded-full font-semibold border border-emerald-500/20">
                Auto Pinpoint
              </span>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="px-4 py-2.5 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold hover:bg-slate-700"
              >
                Back to AI Review
              </button>

              <button
                type="submit"
                disabled={submitting}
                className="px-8 py-3 rounded-xl bg-emerald-500 text-slate-950 font-bold text-sm hover:bg-emerald-400 shadow-xl shadow-emerald-500/20 transition-all flex items-center space-x-2"
              >
                <span>{submitting ? 'Submitting...' : 'Submit Report to Maintenance'}</span>
                <CheckCircle2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </form>
      )}

      {step === 4 && createdReport && (
        <div className="rounded-3xl bg-slate-900 border border-slate-800 p-8 text-center shadow-2xl space-y-6 animate-in zoom-in-95 duration-200">
          <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center text-3xl font-bold border border-emerald-500/30">
            🎉
          </div>

          <div>
            <h3 className="text-2xl font-extrabold text-white">Report Submitted Successfully!</h3>
            <p className="text-xs text-slate-400 mt-1">
              Your issue has been logged into MongoDB and dispatched to the department.
            </p>
          </div>

          <div className="max-w-md mx-auto p-5 rounded-2xl bg-slate-950 border border-slate-800 text-left space-y-3">
            <div className="flex justify-between items-center border-b border-slate-800/80 pb-2">
              <span className="text-xs text-slate-400">Tracking Report ID</span>
              <span className="text-sm font-mono font-bold text-emerald-400">
                #{createdReport.reportId}
              </span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400">Issue Type</span>
              <span className="font-semibold text-white">{createdReport.issueType}</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400">Location</span>
              <span className="font-semibold text-white">
                {createdReport.location.block} - {createdReport.location.roomArea}
              </span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400">Assigned Priority</span>
              <span className="font-bold text-amber-400">{createdReport.priority}</span>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <button
              onClick={() => navigate(`/student/reports/${createdReport._id}`)}
              className="px-6 py-3 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 shadow-md shadow-emerald-500/20 transition-all flex items-center space-x-1.5"
            >
              <span>Track Live Timeline</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                setStep(1);
                setSelectedFile(null);
                setImagePreview('');
                setAiResult(null);
              }}
              className="px-6 py-3 rounded-xl bg-slate-800 text-slate-300 font-semibold text-xs hover:bg-slate-700 transition-colors"
            >
              Report Another Problem
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
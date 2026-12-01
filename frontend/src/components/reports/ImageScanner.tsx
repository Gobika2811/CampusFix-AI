import React from 'react';
import { Cpu, CheckCircle2, Edit3, AlertCircle, Sparkles } from 'lucide-react';
import { AlternativePrediction } from '../../types';

interface ImageScannerProps {
  imagePreview: string;
  isScanning: boolean;
  aiResult: {
    issueType: string;
    category: string;
    confidence: number;
    priority: string;
    department: string;
    alternatives?: AlternativePrediction[];
    isAiOnline?: boolean;
  } | null;
  onConfirm: () => void;
  onSelectAlternative: (alt: AlternativePrediction) => void;
  onToggleManualEdit: () => void;
  isManualEditing: boolean;
}

export const ImageScanner: React.FC<ImageScannerProps> = ({
  imagePreview,
  isScanning,
  aiResult,
  onConfirm,
  onSelectAlternative,
  onToggleManualEdit,
  isManualEditing
}) => {
  return (
    <div className="rounded-3xl bg-slate-900/90 border border-slate-800 p-6 shadow-2xl backdrop-blur-xl">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left: Image Scanner Preview Box */}
        <div className="lg:col-span-5 relative group overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 aspect-[4/3] flex items-center justify-center">
          <img
            src={imagePreview}
            alt="Campus Issue Preview"
            className="w-full h-full object-cover object-center"
          />

          {isScanning && (
            <div className="absolute inset-0 bg-emerald-500/10 backdrop-blur-[2px] flex flex-col items-center justify-center">
              {/* Animated Laser Beam */}
              <div className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_15px_#10b981] animate-scan-beam" />
              <div className="p-3 bg-slate-950/80 rounded-2xl border border-emerald-500/40 text-center shadow-xl">
                <Cpu className="w-8 h-8 text-emerald-400 mx-auto animate-spin" />
                <p className="text-xs font-semibold text-emerald-300 mt-2">
                  DNN Model is analyzing image...
                </p>
                <p className="text-[10px] text-slate-400">MobileNetV2 Feature Extraction</p>
              </div>
            </div>
          )}

          {!isScanning && aiResult && (
            <div className="absolute bottom-3 left-3 right-3 p-2.5 rounded-xl bg-slate-950/90 border border-slate-700/80 backdrop-blur-md flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-semibold text-white">AI Detection Complete</span>
              </div>
              <span className="text-xs font-bold text-emerald-400">
                {Math.round(aiResult.confidence * 100)}% Confidence
              </span>
            </div>
          )}
        </div>

        {/* Right: AI Telemetry & Detection Card */}
        <div className="lg:col-span-7 space-y-5">
          {isScanning ? (
            <div className="space-y-4 py-8">
              <div className="h-6 w-3/4 bg-slate-800 rounded-lg animate-pulse"></div>
              <div className="h-4 w-1/2 bg-slate-800/60 rounded-lg animate-pulse"></div>
              <div className="h-16 w-full bg-slate-800/40 rounded-xl animate-pulse"></div>
            </div>
          ) : aiResult ? (
            <div className="space-y-5">
              <div>
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                    Primary Detection
                  </span>
                  {aiResult.isAiOnline === false && (
                    <span className="text-[10px] bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-full border border-amber-500/30">
                      Heuristic Engine Fallback
                    </span>
                  )}
                </div>
                <h3 className="text-2xl font-bold text-white mt-1 flex items-center gap-2">
                  {aiResult.issueType}
                </h3>
              </div>

              {/* Confidence Progress Bar */}
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-300 mb-1.5">
                  <span>Detection Confidence</span>
                  <span className="text-emerald-400 font-bold">
                    {Math.round(aiResult.confidence * 100)}%
                  </span>
                </div>
                <div className="w-full h-3 rounded-full bg-slate-800 overflow-hidden p-0.5 border border-slate-700">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-1000 shadow-sm"
                    style={{ width: `${Math.round(aiResult.confidence * 100)}%` }}
                  />
                </div>
              </div>

              {/* Inferred Attributes Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                  <span className="text-[10px] text-slate-500 font-semibold uppercase">Category</span>
                  <p className="text-xs font-bold text-white mt-0.5 truncate">{aiResult.category}</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                  <span className="text-[10px] text-slate-500 font-semibold uppercase">Priority</span>
                  <p className="text-xs font-bold text-amber-400 mt-0.5">{aiResult.priority}</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 col-span-2 sm:col-span-1">
                  <span className="text-[10px] text-slate-500 font-semibold uppercase">Routing Dept</span>
                  <p className="text-xs font-bold text-emerald-300 mt-0.5 truncate">{aiResult.department}</p>
                </div>
              </div>

              {/* Alternative Predictions */}
              {aiResult.alternatives && aiResult.alternatives.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-slate-400 mb-2 flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5 text-slate-400" />
                    <span>Alternative Possibilities (Click to switch):</span>
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {aiResult.alternatives.map((alt, idx) => (
                      <button
                        key={idx}
                        onClick={() => onSelectAlternative(alt)}
                        type="button"
                        className="px-3 py-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-xs text-slate-200 border border-slate-700 transition-colors flex items-center space-x-2"
                      >
                        <span>{alt.issueType}</span>
                        <span className="text-slate-400 font-mono text-[10px]">
                          {Math.round(alt.confidence * 100)}%
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Actions: Confirm or Manual Edit */}
              <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onConfirm}
                  className="flex-1 px-5 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-sm hover:bg-emerald-400 shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center space-x-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Confirm AI Result & Proceed</span>
                </button>
                <button
                  type="button"
                  onClick={onToggleManualEdit}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 text-sm font-semibold border border-slate-700 transition-colors flex items-center space-x-1.5"
                >
                  <Edit3 className="w-4 h-4" />
                  <span>{isManualEditing ? 'Hide Manual' : 'Edit Manually'}</span>
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};
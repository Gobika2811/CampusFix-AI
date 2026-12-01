import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShieldAlert, User as UserIcon, Mail, Lock, Building, ArrowRight, Wrench, Phone, Sparkles } from 'lucide-react';

export const RegisterPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialRole = searchParams.get('role') === 'maintenance' 
    ? 'maintenance' 
    : searchParams.get('role') === 'admin' 
      ? 'admin' 
      : 'student';

  const [role, setRole] = useState<'student' | 'maintenance' | 'admin'>(initialRole);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    studentId: '',
    department: 'Computer Science',
    year: '3rd Year',
    phone: ''
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { registerUser } = useAuth();
  const navigate = useNavigate();

  // Reset or adjust defaults when role changes
  const handleRoleChange = (newRole: 'student' | 'maintenance' | 'admin') => {
    setRole(newRole);
    setError('');
    if (newRole === 'maintenance') {
      setFormData(prev => ({
        ...prev,
        department: 'Furniture Maintenance'
      }));
    } else if (newRole === 'admin') {
      setFormData(prev => ({
        ...prev,
        department: 'Campus Estate Office'
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        department: 'Computer Science'
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const payload: any = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: role,
        department: formData.department,
        phone: formData.phone
      };

      if (role === 'student') {
        payload.studentId = formData.studentId;
        payload.year = formData.year;
      }

      const user = await registerUser(payload);
      
      if (user.role === 'admin') {
        navigate('/admin');
      } else if (user.role === 'maintenance') {
        navigate('/maintenance');
      } else {
        navigate('/student');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg space-y-6">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 mb-3 shadow-lg shadow-emerald-500/20">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-extrabold text-white">Create Your Account</h2>
          <p className="text-xs text-slate-400 mt-1">Join CampusFix AI for campus issue management & repairs</p>
        </div>

        {/* Role Selector Tabs */}
        <div className="p-1.5 rounded-2xl bg-slate-900 border border-slate-800 grid grid-cols-3 gap-1 shadow-lg">
          <button
            type="button"
            onClick={() => handleRoleChange('student')}
            className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
              role === 'student'
                ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <span>🎓</span>
            <span>Student</span>
          </button>

          <button
            type="button"
            onClick={() => handleRoleChange('maintenance')}
            className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
              role === 'maintenance'
                ? 'bg-blue-500 text-white shadow-md shadow-blue-500/20'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <span>🔧</span>
            <span>Staff / Tech</span>
          </button>

          <button
            type="button"
            onClick={() => handleRoleChange('admin')}
            className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
              role === 'admin'
                ? 'bg-purple-500 text-white shadow-md shadow-purple-500/20'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <span>🛡️</span>
            <span>Admin</span>
          </button>
        </div>

        <div className="rounded-3xl bg-slate-900 border border-slate-800 p-6 sm:p-8 shadow-2xl">
          <div className="mb-4 pb-3 border-b border-slate-800/80 flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
              {role === 'student' && '🎓 Student Registration Details'}
              {role === 'maintenance' && '🔧 Maintenance Staff Registration'}
              {role === 'admin' && '🛡️ Administrator Account Setup'}
            </span>
            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
              role === 'student' ? 'bg-emerald-500/20 text-emerald-300' :
              role === 'maintenance' ? 'bg-blue-500/20 text-blue-300' :
              'bg-purple-500/20 text-purple-300'
            }`}>
              Role: {role}
            </span>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder={role === 'student' ? 'Gobika' : role === 'maintenance' ? 'Murugan C' : 'Dr. Ramanathan'}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-emerald-500"
                />
              </div>

              {role === 'student' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Student Roll ID *</label>
                  <input
                    type="text"
                    required
                    value={formData.studentId}
                    onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
                    placeholder="2024CS101"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-emerald-500"
                  />
                </div>
              )}

              {role !== 'student' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Contact Phone *</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-emerald-500"
                  />
                </div>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">
                {role === 'student' ? 'College Student Email *' : role === 'maintenance' ? 'Official Staff Email *' : 'Campus Admin Email *'}
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder={
                  role === 'student'
                    ? 'student@campusfix.edu'
                    : role === 'maintenance'
                    ? 'carpenter@campusfix.edu'
                    : 'admin@campusfix.edu'
                }
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-emerald-500"
              />
            </div>

            {/* Department Selection based on Role */}
            {role === 'student' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Academic Department</label>
                  <select
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-emerald-500"
                  >
                    <option>Computer Science</option>
                    <option>Information Technology</option>
                    <option>Electronics & Comm.</option>
                    <option>Electrical Engg</option>
                    <option>Mechanical Engg</option>
                    <option>Civil Engg</option>
                    <option>Biotechnology</option>
                    <option>Architecture</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Year of Study</label>
                  <select
                    value={formData.year}
                    onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-emerald-500"
                  >
                    <option>1st Year</option>
                    <option>2nd Year</option>
                    <option>3rd Year</option>
                    <option>4th Year</option>
                    <option>Postgraduate</option>
                  </select>
                </div>
              </div>
            )}

            {role === 'maintenance' && (
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Maintenance Division / Trade *</label>
                <select
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-emerald-500"
                >
                  <option value="Furniture Maintenance">Furniture & Infrastructure Maintenance (Desks, Chairs, Doors, Pathways)</option>
                  <option value="Electrical Maintenance">Electrical Maintenance (Fans, Lights, Power)</option>
                  <option value="Plumbing">Plumbing & Sanitation (Leaks, Pipes, Washrooms)</option>
                  <option value="Cleaning & Sanitation">Housekeeping & Cleaning (Bins, Waste)</option>
                  <option value="IT Support">IT & Smart Classroom Support</option>
                  <option value="Security">Campus Security & Safety</option>
                </select>
              </div>
            )}

            {role === 'admin' && (
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Administrative Designation / Office</label>
                <select
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-emerald-500"
                >
                  <option value="Campus Estate Office">Campus Estate Office</option>
                  <option value="Infrastructure Administration">Infrastructure Administration</option>
                  <option value="Dean of Student Affairs">Dean of Student Affairs</option>
                  <option value="Principal's Office">Principal's Office</option>
                  <option value="Facilities Management">Facilities Management</option>
                </select>
              </div>
            )}

            {role === 'student' && (
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Mobile Phone (Optional)</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+91 98765 43210"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-emerald-500"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Create Password *</label>
              <input
                type="password"
                required
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="••••••••"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-emerald-500"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3 rounded-xl font-bold text-sm shadow-lg transition-all flex items-center justify-center space-x-2 ${
                role === 'student'
                  ? 'bg-emerald-500 text-slate-950 hover:bg-emerald-400 shadow-emerald-500/20'
                  : role === 'maintenance'
                  ? 'bg-blue-500 text-white hover:bg-blue-400 shadow-blue-500/20'
                  : 'bg-purple-500 text-white hover:bg-purple-400 shadow-purple-500/20'
              }`}
            >
              <span>{loading ? 'Registering Account...' : `Complete ${role === 'student' ? 'Student' : role === 'maintenance' ? 'Staff' : 'Admin'} Registration`}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <p className="text-center text-xs text-slate-400 mt-6">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-emerald-400 hover:text-emerald-300">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};
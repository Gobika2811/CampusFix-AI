import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  ShieldAlert,
  Sparkles,
  Camera,
  Cpu,
  CheckCircle2,
  Clock,
  ArrowRight,
  TrendingUp,
  Building,
  Zap,
  Lock,
  Layers
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  const { user, login } = useAuth();
  const navigate = useNavigate();

  const handleQuickDemo = async (email: string, pass: string, targetPath: string) => {
    try {
      await login(email, pass);
      navigate(targetPath);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-b from-emerald-500/15 via-teal-500/5 to-transparent blur-3xl pointer-events-none -z-10" />

      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold mb-6 animate-pulse">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Next-Gen Deep Learning Campus Maintenance</span>
        </div>

        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-tight">
          Make Your Campus Better,{' '}
          <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
            One Report at a Time.
          </span>
        </h1>

        <p className="mt-6 text-base sm:text-xl text-slate-400 max-w-2xl mx-auto">
          Capture a campus problem. Let AI identify it, prioritize it, and route it to the right department in milliseconds.
        </p>

        {/* CTA Buttons */}
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            to={user ? (user.role === 'admin' ? '/admin' : user.role === 'maintenance' ? '/maintenance' : '/student/report') : '/login'}
            className="px-8 py-3.5 rounded-2xl bg-emerald-500 text-slate-950 font-bold text-base hover:bg-emerald-400 shadow-xl shadow-emerald-500/25 transition-all hover:scale-105 flex items-center space-x-2"
          >
            <Camera className="w-5 h-5" />
            <span>Report a Problem</span>
          </Link>
          <Link
            to="/login"
            className="px-8 py-3.5 rounded-2xl bg-slate-900 text-slate-200 font-bold text-base hover:bg-slate-800 border border-slate-700 transition-all hover:scale-105"
          >
            Portal Login
          </Link>
        </div>

        {/* Quick 1-Click Demo Launcher Bar */}
        <div className="mt-12 max-w-4xl mx-auto p-4 rounded-3xl bg-slate-900/80 border border-slate-800 shadow-2xl backdrop-blur-xl">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <Zap className="w-4 h-4 text-emerald-400" />
              <span>Instant 1-Click Demo Logins (Evaluator Shortcuts)</span>
            </span>
            <span className="text-[11px] font-mono text-emerald-400">Database: campusfix_ai</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-3">
            <button
              onClick={() => handleQuickDemo('admin@campusfix.edu', 'Admin@123', '/admin')}
              className="p-3 rounded-2xl bg-purple-500/10 border border-purple-500/30 hover:bg-purple-500/20 text-left transition-all group"
            >
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-purple-300">Admin Officer</span>
                <ArrowRight className="w-3.5 h-3.5 text-purple-400 group-hover:translate-x-1 transition-transform" />
              </div>
              <p className="text-[11px] text-slate-400 mt-1">Analytics, Map, Triage, AI telemetry</p>
            </button>

            <button
              onClick={() => handleQuickDemo('student1@campusfix.edu', 'Student@123', '/student')}
              className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 hover:bg-emerald-500/20 text-left transition-all group"
            >
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-emerald-300">Student Portal (Gobika)</span>
                <ArrowRight className="w-3.5 h-3.5 text-emerald-400 group-hover:translate-x-1 transition-transform" />
              </div>
              <p className="text-[11px] text-slate-400 mt-1">4-Step AI Wizard, Follow-up, Feedback</p>
            </button>

            <button
              onClick={() => handleQuickDemo('electrician@campusfix.edu', 'Staff@123', '/maintenance')}
              className="p-3 rounded-2xl bg-blue-500/10 border border-blue-500/30 hover:bg-blue-500/20 text-left transition-all group"
            >
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-blue-300">Maintenance Staff</span>
                <ArrowRight className="w-3.5 h-3.5 text-blue-400 group-hover:translate-x-1 transition-transform" />
              </div>
              <p className="text-[11px] text-slate-400 mt-1">Task queue, Start work, Proof upload</p>
            </button>
          </div>
        </div>
      </section>

      {/* Feature Highlights Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Automating Campus Infrastructure Lifecycle</h2>
          <p className="text-sm text-slate-400 mt-2">From camera capture to technician sign-off</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">
              <Camera className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">1. Instant Photo Scan</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Upload a picture of broken lights, water leaks, or damaged furniture. The MobileNetV2 Deep Neural Network identifies the issue in 200ms.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center font-bold">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">2. Smart Duplicate Prevention</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Prevents spam by checking if the problem was already reported in that block or room, allowing students to upvote existing issues.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center font-bold">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">3. Resolution Proof & Rating</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Technicians upload after-repair photo proof upon completion. Students verify the fix and leave a 5-star rating.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
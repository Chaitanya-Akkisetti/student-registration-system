import React, { useState } from 'react';
import { LogIn, GraduationCap, ArrowRight, ShieldCheck, CheckCircle2, AlertCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface StudentLoginPageProps {
  setActiveView: (view: string) => void;
}

export const StudentLoginPage: React.FC<StudentLoginPageProps> = ({ setActiveView }) => {
  const { loginUser } = useApp();
  const [email, setEmail] = useState('aarav.sharma@example.edu.in');
  const [password, setPassword] = useState('Student@2026');
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please provide both registered email and password.');
      return;
    }
    setError('');
    setSuccess(true);
    setTimeout(() => {
      loginUser(email, 'student');
      setActiveView('student-dashboard');
    }, 600);
  };

  const handleUseDemo = () => {
    setEmail('aarav.sharma@example.edu.in');
    setPassword('Student@2026');
    setError('');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 bg-slate-50">
      <div className="max-w-md w-full space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 bg-blue-600 rounded-2xl mx-auto flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
            <GraduationCap className="w-7 h-7 text-white" />
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900">Student Portal Login</h2>
          <p className="text-xs text-slate-500">
            Access your admission application, document uploads, and merit status.
          </p>
        </div>

        {/* Demo Credentials Box */}
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 text-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-bold text-blue-900 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-blue-600" />
              Demo Student Credentials
            </span>
            <button
              type="button"
              onClick={handleUseDemo}
              className="text-[11px] font-bold text-blue-700 bg-white px-2 py-0.5 rounded-lg border border-blue-200 hover:bg-blue-100 transition-colors shadow-2xs"
            >
              Auto-Fill
            </button>
          </div>
          <p className="text-slate-600 text-[11px]">
            <strong>Email:</strong> <code className="text-blue-800">aarav.sharma@example.edu.in</code><br />
            <strong>Password:</strong> <code className="text-blue-800">Student@2026</code>
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          {error && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Login successful! Opening Student Dashboard...</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Student Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.edu.in"
                className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-semibold text-slate-700">Password</label>
                <button
                  type="button"
                  onClick={() => alert('Demo Mode: Use password Student@2026')}
                  className="text-[11px] font-semibold text-blue-600 hover:underline"
                >
                  Forgot password?
                </button>
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
              />
            </div>

            <div className="flex items-center">
              <input
                id="rememberMe"
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 text-blue-600 border-slate-300 rounded-sm focus:ring-blue-500"
              />
              <label htmlFor="rememberMe" className="ml-2 text-xs text-slate-600 cursor-pointer">
                Remember me on this browser
              </label>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2"
            >
              <LogIn className="w-4 h-4" />
              Sign In to Student Portal
            </button>
          </form>

          <div className="pt-4 border-t border-slate-100 text-center text-xs text-slate-600">
            Don't have an application account yet?{' '}
            <button
              onClick={() => setActiveView('register-student')}
              className="font-bold text-blue-600 hover:underline"
            >
              Register here
            </button>
          </div>
        </div>

        {/* Switch to Staff Login */}
        <div className="text-center">
          <button
            onClick={() => setActiveView('login-staff')}
            className="text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors inline-flex items-center gap-1"
          >
            <span>Are you a Faculty / Staff Member? Go to Staff Login</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

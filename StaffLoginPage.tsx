import React, { useState } from 'react';
import { ShieldCheck, LogIn, ArrowLeft, CheckCircle2, AlertCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';

interface StaffLoginPageProps {
  setActiveView: (view: string) => void;
}

export const StaffLoginPage: React.FC<StaffLoginPageProps> = ({ setActiveView }) => {
  const { switchRole } = useApp();
  const [selectedRole, setSelectedRole] = useState<UserRole>('staff');
  const [emailOrId, setEmailOrId] = useState('meenakshi.s@apextech.edu.in');
  const [password, setPassword] = useState('Staff@2026');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const staffDemos: Record<string, { role: UserRole; name: string; email: string; pass: string; title: string }> = {
    staff: {
      role: 'staff',
      name: 'Dr. Meenakshi Sundaram',
      email: 'meenakshi.s@apextech.edu.in',
      pass: 'Staff@2026',
      title: 'Registration Verification Staff'
    },
    coordinator: {
      role: 'coordinator',
      name: 'Prof. Rajesh Kulkarni',
      email: 'coordinator.cse@apextech.edu.in',
      pass: 'Coord@2026',
      title: 'Dept Coordinator (CSE)'
    },
    hod: {
      role: 'hod',
      name: 'Dr. S. Radhakrishnan',
      email: 'hod.cse@apextech.edu.in',
      pass: 'Hod@2026',
      title: 'Head of Department (CSE)'
    },
    admin: {
      role: 'admin',
      name: 'Er. Vikramaditya Sen',
      email: 'admin@apextech.edu.in',
      pass: 'Admin@2026',
      title: 'System Administrator'
    }
  };

  const handleRoleTabChange = (role: UserRole) => {
    setSelectedRole(role);
    const demo = staffDemos[role];
    if (demo) {
      setEmailOrId(demo.email);
      setPassword(demo.pass);
    }
    setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailOrId || !password) {
      setError('Please provide your official staff ID or email and password.');
      return;
    }
    setError('');
    setSuccess(true);

    setTimeout(() => {
      switchRole(selectedRole);
      if (selectedRole === 'staff') setActiveView('staff-dashboard');
      else if (selectedRole === 'coordinator') setActiveView('coordinator-dashboard');
      else if (selectedRole === 'hod') setActiveView('hod-dashboard');
      else if (selectedRole === 'admin') setActiveView('admin-dashboard');
    }, 500);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 bg-slate-50">
      <div className="max-w-md w-full space-y-6">
        <button
          onClick={() => setActiveView('landing')}
          className="text-xs font-semibold text-slate-500 hover:text-slate-800 flex items-center gap-1.5 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Portal Home
        </button>

        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 bg-slate-900 rounded-2xl mx-auto flex items-center justify-center text-white shadow-lg shadow-slate-900/20">
            <ShieldCheck className="w-7 h-7 text-emerald-400" />
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900">Faculty & Staff Login</h2>
          <p className="text-xs text-slate-500">
            Secure administrative access for verification, approval, and management.
          </p>
        </div>

        {/* Role Selector Tabs */}
        <div className="bg-slate-200/70 p-1 rounded-xl grid grid-cols-4 gap-1 text-xs font-semibold text-center">
          {(['staff', 'coordinator', 'hod', 'admin'] as UserRole[]).map(r => (
            <button
              key={r}
              type="button"
              onClick={() => handleRoleTabChange(r)}
              className={`py-2 px-1 rounded-lg transition-all capitalize ${
                selectedRole === r
                  ? 'bg-white text-slate-900 shadow-xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {r === 'staff' ? 'Staff' : r === 'coordinator' ? 'Coord' : r.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Active Demo Role Card */}
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="font-bold text-emerald-950 flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              Role: {staffDemos[selectedRole].title}
            </span>
            <span className="text-[10px] bg-emerald-200/60 text-emerald-900 font-bold px-2 py-0.5 rounded">
              Demo Ready
            </span>
          </div>
          <p className="text-emerald-800 text-[11px]">
            User: <strong>{staffDemos[selectedRole].name}</strong><br />
            ID/Email: <code>{staffDemos[selectedRole].email}</code>
          </p>
        </div>

        {/* Login Form */}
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
              <span>Authentication successful! Launching {selectedRole} workspace...</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Official Staff ID or Email
              </label>
              <input
                type="text"
                required
                value={emailOrId}
                onChange={(e) => setEmailOrId(e.target.value)}
                placeholder="STF-REG-204 or email@apextech.edu.in"
                className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Security Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2"
            >
              <LogIn className="w-4 h-4 text-emerald-400" />
              Authorize & Enter Dashboard
            </button>
          </form>

          <div className="pt-4 border-t border-slate-100 text-center text-xs text-slate-600">
            Looking for student admissions?{' '}
            <button
              onClick={() => setActiveView('login-student')}
              className="font-bold text-blue-600 hover:underline"
            >
              Go to Student Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

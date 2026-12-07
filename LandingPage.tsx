import React, { useState } from 'react';
import { 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  FileText, 
  Search, 
  Users, 
  Clock, 
  UploadCloud, 
  Award, 
  Send,
  Building,
  GraduationCap,
  Sparkles,
  BookOpen,
  Check
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { UserRole } from '../types';

interface LandingPageProps {
  setActiveView: (view: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ setActiveView }) => {
  const { switchRole } = useApp();
  const [quickTrackAppNum, setQuickTrackAppNum] = useState('');
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactForm, setContactForm] = useState({ name: '', email: '', query: '' });

  const handleQuickTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (quickTrackAppNum.trim()) {
      setActiveView('tracking');
    }
  };

  const handleDirectRoleLogin = (role: UserRole) => {
    switchRole(role);
    if (role === 'student') setActiveView('student-dashboard');
    else if (role === 'staff') setActiveView('staff-dashboard');
    else if (role === 'coordinator') setActiveView('coordinator-dashboard');
    else if (role === 'hod') setActiveView('hod-dashboard');
    else if (role === 'admin') setActiveView('admin-dashboard');
  };

  const features = [
    {
      title: 'Online Student Registration',
      description: 'Effortless 5-step digital application workflow with instant draft saving and pre-validation.',
      icon: <FileText className="w-6 h-6 text-blue-600" />,
      color: 'bg-blue-50'
    },
    {
      title: 'Digital Document Submission',
      description: 'Upload high-resolution marksheets, category proofs, and photos with real-time format validation.',
      icon: <UploadCloud className="w-6 h-6 text-indigo-600" />,
      color: 'bg-indigo-50'
    },
    {
      title: 'Dynamic Course Selection',
      description: 'Intelligent cascading dropdowns for Departments, Programmes, Semesters, and specialized tracks.',
      icon: <BookOpen className="w-6 h-6 text-emerald-600" />,
      color: 'bg-emerald-50'
    },
    {
      title: 'Live Application Tracking',
      description: 'Visual 5-stage progress timeline with instant status updates and one-click resubmissions.',
      icon: <Search className="w-6 h-6 text-purple-600" />,
      color: 'bg-purple-50'
    },
    {
      title: 'Multi-Tier Staff Verification',
      description: 'Role-based review workflows for Registration Staff, Department Coordinators, and HODs.',
      icon: <ShieldCheck className="w-6 h-6 text-amber-600" />,
      color: 'bg-amber-50'
    },
    {
      title: 'Instant Status Notifications',
      description: 'Automatic email and in-portal alert notifications for approvals, corrections, and remarks.',
      icon: <Clock className="w-6 h-6 text-rose-600" />,
      color: 'bg-rose-50'
    }
  ];

  const steps = [
    { number: '01', title: 'Create an Account', desc: 'Register with your verified email and mobile number to obtain your Student Portal ID.' },
    { number: '02', title: 'Complete Registration', desc: 'Enter academic scores, previous qualification details, and select your target programme.' },
    { number: '03', title: 'Submit Documents', desc: 'Upload scanned copies of required certificates, marksheets, and identity proof.' },
    { number: '04', title: 'Track & Get Admitted', desc: 'Monitor your review status in real-time and download your confirmed Admission Slip upon approval.' }
  ];

  return (
    <div className="space-y-16 pb-16 bg-slate-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-slate-900 to-blue-950 text-white pt-16 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px]" />
        
        <div className="relative max-w-6xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-semibold backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span>Admissions Now Open for Academic Year 2026-2027</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight max-w-4xl mx-auto leading-tight">
            Smart Student Registration <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-sky-300">
              Starts Here.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            A unified, transparent digital admission platform for college applicants and staff. Complete verification, track progress in real-time, and confirm your seat seamlessly.
          </p>

          {/* Call to action buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={() => setActiveView('register-student')}
              className="px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-lg shadow-blue-600/30 hover:scale-105 transition-all flex items-center gap-2"
            >
              Get Started (Register)
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => setActiveView('tracking')}
              className="px-6 py-3.5 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 text-white font-semibold text-sm border border-slate-700 shadow-md backdrop-blur-sm transition-all flex items-center gap-2"
            >
              <Search className="w-4 h-4 text-blue-400" />
              Track Application
            </button>

            <button
              onClick={() => setActiveView('login-staff')}
              className="px-5 py-3.5 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 font-semibold text-sm border border-emerald-500/30 transition-all flex items-center gap-2"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              Staff Portal Login
            </button>
          </div>

          {/* Quick Track Input Bar */}
          <div className="pt-6 max-w-md mx-auto">
            <form onSubmit={handleQuickTrack} className="flex items-center bg-white/10 p-1.5 rounded-2xl border border-white/20 backdrop-blur-md shadow-2xl">
              <input
                type="text"
                placeholder="Enter Application No (e.g. APP-2026-CSE-1001)"
                value={quickTrackAppNum}
                onChange={(e) => setQuickTrackAppNum(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-transparent text-white placeholder-slate-400 focus:outline-hidden"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl shrink-0 transition-colors"
              >
                Track Now
              </button>
            </form>
          </div>

          {/* 1-Click Role Switcher Demo Cards */}
          <div className="pt-8">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
              Fast Demo Evaluator: Select any role to jump directly into its live portal
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 max-w-4xl mx-auto">
              <button
                onClick={() => handleDirectRoleLogin('student')}
                className="p-3 bg-white/5 hover:bg-blue-600/30 border border-white/10 hover:border-blue-400/50 rounded-xl transition-all text-left"
              >
                <div className="text-[11px] text-blue-400 font-bold uppercase">Student</div>
                <div className="text-xs font-bold text-white truncate">Aarav Sharma</div>
                <div className="text-[10px] text-slate-400">Applicant View</div>
              </button>

              <button
                onClick={() => handleDirectRoleLogin('staff')}
                className="p-3 bg-white/5 hover:bg-emerald-600/30 border border-white/10 hover:border-emerald-400/50 rounded-xl transition-all text-left"
              >
                <div className="text-[11px] text-emerald-400 font-bold uppercase">Staff</div>
                <div className="text-xs font-bold text-white truncate">Dr. Meenakshi</div>
                <div className="text-[10px] text-slate-400">Review & Verify</div>
              </button>

              <button
                onClick={() => handleDirectRoleLogin('coordinator')}
                className="p-3 bg-white/5 hover:bg-purple-600/30 border border-white/10 hover:border-purple-400/50 rounded-xl transition-all text-left"
              >
                <div className="text-[11px] text-purple-400 font-bold uppercase">Coordinator</div>
                <div className="text-xs font-bold text-white truncate">Prof. Kulkarni</div>
                <div className="text-[10px] text-slate-400">Dept CSE Intake</div>
              </button>

              <button
                onClick={() => handleDirectRoleLogin('hod')}
                className="p-3 bg-white/5 hover:bg-amber-600/30 border border-white/10 hover:border-amber-400/50 rounded-xl transition-all text-left"
              >
                <div className="text-[11px] text-amber-400 font-bold uppercase">HOD</div>
                <div className="text-xs font-bold text-white truncate">Dr. Radhakrishnan</div>
                <div className="text-[10px] text-slate-400">Head Overview</div>
              </button>

              <button
                onClick={() => handleDirectRoleLogin('admin')}
                className="p-3 bg-white/5 hover:bg-rose-600/30 border border-white/10 hover:border-rose-400/50 rounded-xl transition-all text-left"
              >
                <div className="text-[11px] text-rose-400 font-bold uppercase">Admin</div>
                <div className="text-xs font-bold text-white truncate">Er. Vikramaditya</div>
                <div className="text-[10px] text-slate-400">System Admin</div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Counter Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-white p-6 rounded-2xl shadow-xl border border-slate-200">
          <div className="text-center p-3 border-r border-slate-100 last:border-r-0">
            <div className="text-2xl sm:text-3xl font-extrabold text-blue-600">15,000+</div>
            <div className="text-xs font-medium text-slate-600 mt-1">Applications Processed</div>
          </div>
          <div className="text-center p-3 border-r border-slate-100 last:border-r-0">
            <div className="text-2xl sm:text-3xl font-extrabold text-indigo-600">99.4%</div>
            <div className="text-xs font-medium text-slate-600 mt-1">Paperless Digitization</div>
          </div>
          <div className="text-center p-3 border-r border-slate-100 last:border-r-0">
            <div className="text-2xl sm:text-3xl font-extrabold text-emerald-600">24-48 Hrs</div>
            <div className="text-xs font-medium text-slate-600 mt-1">Avg Verification Turnaround</div>
          </div>
          <div className="text-center p-3">
            <div className="text-2xl sm:text-3xl font-extrabold text-purple-600">45+</div>
            <div className="text-xs font-medium text-slate-600 mt-1">Accredited Programmes</div>
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section id="features" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">Features & Capabilities</span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Engineered for Pain-Free Admissions
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto">
            Everything applicants and academic faculty need to register, verify certificates, and finalize admissions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feat, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs hover:shadow-md transition-all hover:-translate-y-1"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${feat.color}`}>
                {feat.icon}
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">{feat.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{feat.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">Simple 4-Step Process</span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            How The Registration System Works
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto">
            From initial registration to the final admission letter in four structured steps.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((st, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-xs relative">
              <span className="text-4xl font-extrabold text-blue-100 absolute top-4 right-4">
                {st.number}
              </span>
              <div className="w-8 h-8 rounded-lg bg-blue-600 text-white text-xs font-bold flex items-center justify-center mb-4">
                {i + 1}
              </div>
              <h3 className="text-sm font-bold text-slate-900 mb-2">{st.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{st.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About The System Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-blue-900 to-indigo-950 text-white rounded-3xl p-8 sm:p-12 shadow-xl flex flex-col md:flex-row items-center gap-8">
          <div className="space-y-4 flex-1">
            <span className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-semibold">
              About Apex SRS
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold">
              Digitizing Higher Education Admissions with High Precision
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Apex Institute of Technology developed this Student Registration System to eliminate paper queues, eradicate document loss, and guarantee equitable merit-based admission.
            </p>
            <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>AICTE Compliant Workflow</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Transparent Audit Trail</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Dynamic Seat Matrix</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Instant Confirmation Slip</span>
              </div>
            </div>
          </div>

          <div className="bg-white/10 p-6 rounded-2xl border border-white/20 backdrop-blur-md max-w-sm w-full space-y-4 text-center">
            <Award className="w-12 h-12 text-amber-400 mx-auto" />
            <h3 className="text-base font-bold">Accredited Excellence</h3>
            <p className="text-xs text-slate-300">
              Ranked among India's top 20 technical colleges for student portal transparency.
            </p>
            <button
              onClick={() => setActiveView('register-student')}
              className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl shadow-md transition-colors"
            >
              Apply Online Now
            </button>
          </div>
        </div>
      </section>

      {/* Interactive Contact & Query Form */}
      <section id="contact" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">Admission Query Cell</span>
              <h2 className="text-2xl font-bold text-slate-900">Have Questions About Registration?</h2>
              <p className="text-xs text-slate-600 leading-relaxed">
                Our student support desk assists with document upload questions, eligibility criteria, category certificates, and admission schedules.
              </p>
              <div className="space-y-2 text-xs text-slate-700 pt-2">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-blue-600" />
                  <span><strong>Admissions Office Hours:</strong> 9:00 AM – 5:30 PM (Mon – Sat)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-600" />
                  <span><strong>Toll-Free Helpline:</strong> 1800-425-APEX (2739)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-purple-600" />
                  <span><strong>Official Email:</strong> admissions@apextech.edu.in</span>
                </div>
              </div>
            </div>

            <div>
              {contactSubmitted ? (
                <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-xl text-center space-y-2">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                  <h4 className="text-sm font-bold text-emerald-900">Query Received</h4>
                  <p className="text-xs text-emerald-700">
                    Thank you, {contactForm.name}! Our admissions coordinator will reach out to {contactForm.email} within 24 hours.
                  </p>
                  <button
                    onClick={() => {
                      setContactSubmitted(false);
                      setContactForm({ name: '', email: '', query: '' });
                    }}
                    className="mt-3 px-3 py-1.5 bg-emerald-600 text-white text-xs font-semibold rounded-lg"
                  >
                    Submit Another Query
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (contactForm.name && contactForm.email) {
                      setContactSubmitted(true);
                    }
                  }}
                  className="space-y-3"
                >
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Your Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh Kumar"
                      value={contactForm.name}
                      onChange={e => setContactForm({ ...contactForm, name: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. ramesh@example.com"
                      value={contactForm.email}
                      onChange={e => setContactForm({ ...contactForm, email: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Your Query / Question</label>
                    <textarea
                      rows={3}
                      required
                      placeholder="Ask about cutoffs, required documents, or transfer certificates..."
                      value={contactForm.query}
                      onChange={e => setContactForm({ ...contactForm, query: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Send Admission Query
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

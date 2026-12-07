import React from 'react';
import { 
  FilePlus, 
  FileText, 
  UploadCloud, 
  Search, 
  Download, 
  Clock, 
  CheckCircle, 
  AlertTriangle, 
  ArrowRight, 
  User, 
  Calendar, 
  BookOpen, 
  GraduationCap,
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { StatusBadge } from '../../components/common/StatusBadge';
import { StatsCard } from '../../components/common/StatsCard';

interface StudentDashboardProps {
  setActiveView: (view: string) => void;
  onSelectApplicationForTrack?: (appNum: string) => void;
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({ 
  setActiveView, 
  onSelectApplicationForTrack 
}) => {
  const { currentUser, applications, notifications } = useApp();

  // Applications for this student
  const studentApps = applications.filter(a => a.studentId === currentUser.id);
  const primaryApp = studentApps[0] || applications[0]; // fallback to first demo application

  const totalApps = studentApps.length;
  const pendingApps = studentApps.filter(a => a.status === 'Submitted' || a.status === 'Resubmitted' || a.status === 'Under Verification').length;
  const approvedApps = studentApps.filter(a => a.status === 'Approved').length;
  const correctionApps = studentApps.filter(a => a.status === 'Correction Required').length;

  // Calculate progress percent
  const getProgressPercent = () => {
    if (!primaryApp) return 20;
    if (primaryApp.status === 'Draft') return 25;
    if (primaryApp.status === 'Submitted') return 50;
    if (primaryApp.status === 'Under Verification') return 70;
    if (primaryApp.status === 'Correction Required') return 45;
    if (primaryApp.status === 'Resubmitted') return 65;
    if (primaryApp.status === 'Approved') return 100;
    if (primaryApp.status === 'Rejected') return 100;
    return 50;
  };

  const handleTrackApp = (appNum: string) => {
    if (onSelectApplicationForTrack) onSelectApplicationForTrack(appNum);
    setActiveView('tracking');
  };

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-md relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px] opacity-15" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-semibold backdrop-blur-sm">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Academic Session 2026–2027</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Welcome back, {currentUser.name}!
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
              Track your admission status, submit required certificates, or start a new course registration.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              onClick={() => setActiveView('new-registration')}
              className="px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl shadow-md transition-all flex items-center gap-2"
            >
              <FilePlus className="w-4 h-4" />
              New Registration
            </button>
            <button
              onClick={() => setActiveView('student-profile')}
              className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold rounded-xl border border-white/20 transition-all flex items-center gap-2"
            >
              <User className="w-4 h-4 text-blue-300" />
              Edit Profile
            </button>
          </div>
        </div>
      </div>

      {/* Primary Application Summary Card */}
      {primaryApp && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-100">
            <div className="space-y-1">
              <div className="flex items-center gap-2.5 flex-wrap">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Primary Application</span>
                <span className="text-xs font-mono font-bold text-slate-900 bg-slate-100 px-2.5 py-0.5 rounded-lg border border-slate-200">
                  {primaryApp.applicationNumber}
                </span>
                <StatusBadge status={primaryApp.status} size="md" />
              </div>
              <h2 className="text-lg font-bold text-slate-900">
                {primaryApp.programmeSelection?.programmeName}
              </h2>
              <p className="text-xs text-slate-500">
                Specialization: <strong>{primaryApp.programmeSelection?.courseName}</strong> • {primaryApp.programmeSelection?.departmentName}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => handleTrackApp(primaryApp.applicationNumber)}
                className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-xl flex items-center gap-1.5 transition-colors"
              >
                <Search className="w-3.5 h-3.5 text-blue-400" />
                Track Status
              </button>
              {primaryApp.status === 'Approved' ? (
                <button
                  onClick={() => setActiveView('confirmation-slip')}
                  className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-xl flex items-center gap-1.5 transition-colors shadow-xs"
                >
                  <Download className="w-3.5 h-3.5" />
                  Admission Slip
                </button>
              ) : (
                <button
                  onClick={() => setActiveView('documents')}
                  className="px-3.5 py-2 bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200 text-xs font-semibold rounded-xl flex items-center gap-1.5 transition-colors"
                >
                  <UploadCloud className="w-3.5 h-3.5 text-blue-600" />
                  Manage Documents
                </button>
              )}
            </div>
          </div>

          {/* Progress Bar Indicator */}
          <div className="mt-5 space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold text-slate-700">Application Progression</span>
              <span className="font-bold text-blue-600">{getProgressPercent()}% Completed</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
              <div 
                className={`h-2.5 rounded-full transition-all duration-500 ${
                  primaryApp.status === 'Approved' ? 'bg-emerald-500' :
                  primaryApp.status === 'Correction Required' ? 'bg-orange-500' :
                  primaryApp.status === 'Rejected' ? 'bg-rose-500' : 'bg-blue-600'
                }`}
                style={{ width: `${getProgressPercent()}%` }}
              />
            </div>
            <div className="flex justify-between text-[11px] text-slate-400 pt-1">
              <span>Submitted</span>
              <span>Documents Verification</span>
              <span>Staff Review</span>
              <span>Final Decision</span>
            </div>
          </div>

          {/* Alert if correction required */}
          {primaryApp.status === 'Correction Required' && (
            <div className="mt-4 p-4 rounded-xl bg-orange-50 border border-orange-200 text-orange-900 text-xs flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-bold">Staff Action Required: Remarks Added</p>
                <p className="text-orange-800">{primaryApp.staffRemarks}</p>
                <button
                  onClick={() => handleTrackApp(primaryApp.applicationNumber)}
                  className="mt-2 text-xs font-bold text-orange-900 underline hover:text-orange-950 inline-block"
                >
                  Click here to Edit and Resubmit Application →
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Applications"
          value={totalApps}
          subtitle="Registered this session"
          icon={<FileText className="w-5 h-5" />}
          color="blue"
        />
        <StatsCard
          title="Pending / Review"
          value={pendingApps}
          subtitle="Awaiting staff review"
          icon={<Clock className="w-5 h-5" />}
          color="amber"
        />
        <StatsCard
          title="Approved"
          value={approvedApps}
          subtitle="Seat confirmed"
          icon={<CheckCircle className="w-5 h-5" />}
          color="emerald"
        />
        <StatsCard
          title="Correction Required"
          value={correctionApps}
          subtitle="Action pending by student"
          icon={<AlertTriangle className="w-5 h-5" />}
          color="rose"
        />
      </div>

      {/* Quick Action Cards Grid (5 Cards specified in Requirement 5.C) */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Quick Actions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {/* Card 1: Complete Profile */}
          <button
            onClick={() => setActiveView('student-profile')}
            className="p-5 bg-white rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-md hover:border-blue-300 text-left transition-all group flex flex-col justify-between"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-3 group-hover:bg-blue-600 group-hover:text-white transition-colors">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900">1. Complete Profile</h4>
              <p className="text-[11px] text-slate-500 mt-1">Review contact and guardian details</p>
            </div>
          </button>

          {/* Card 2: New Registration */}
          <button
            onClick={() => setActiveView('new-registration')}
            className="p-5 bg-white rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-md hover:border-emerald-300 text-left transition-all group flex flex-col justify-between"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
              <FilePlus className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900">2. New Registration</h4>
              <p className="text-[11px] text-slate-500 mt-1">Apply for another course or branch</p>
            </div>
          </button>

          {/* Card 3: Upload Documents */}
          <button
            onClick={() => setActiveView('documents')}
            className="p-5 bg-white rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-md hover:border-purple-300 text-left transition-all group flex flex-col justify-between"
          >
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mb-3 group-hover:bg-purple-600 group-hover:text-white transition-colors">
              <UploadCloud className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900">3. Upload Documents</h4>
              <p className="text-[11px] text-slate-500 mt-1">Manage marksheets & certificates</p>
            </div>
          </button>

          {/* Card 4: Track Application */}
          <button
            onClick={() => setActiveView('tracking')}
            className="p-5 bg-white rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-md hover:border-amber-300 text-left transition-all group flex flex-col justify-between"
          >
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-3 group-hover:bg-amber-600 group-hover:text-white transition-colors">
              <Search className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900">4. Track Application</h4>
              <p className="text-[11px] text-slate-500 mt-1">Live status timeline & remarks</p>
            </div>
          </button>

          {/* Card 5: Download Confirmation */}
          <button
            onClick={() => {
              if (approvedApps > 0) setActiveView('confirmation-slip');
              else alert('Admission Confirmation Slip is unlocked once an application is Approved by Registration Staff.');
            }}
            className="p-5 bg-white rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-md hover:border-indigo-300 text-left transition-all group flex flex-col justify-between"
          >
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-3 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
              <Download className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900">5. Download Confirmation</h4>
              <p className="text-[11px] text-slate-500 mt-1">
                {approvedApps > 0 ? 'Print official admission letter' : 'Available upon approval'}
              </p>
            </div>
          </button>
        </div>
      </div>

      {/* Two Columns: Recent Applications & Recent Activity/Notifications */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: My Application List */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900">My Applications</h3>
            <button
              onClick={() => setActiveView('new-registration')}
              className="text-xs text-blue-600 font-semibold hover:underline flex items-center gap-1"
            >
              <span>+ Apply for Course</span>
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {studentApps.length === 0 ? (
              <div className="text-center py-8 text-slate-400 text-xs">
                No applications submitted yet. Click "New Registration" to begin.
              </div>
            ) : (
              studentApps.map(app => (
                <div key={app.id} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/70 p-2 rounded-xl transition-colors">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-slate-800">{app.applicationNumber}</span>
                      <StatusBadge status={app.status} size="sm" />
                    </div>
                    <p className="text-xs font-semibold text-slate-900">{app.programmeSelection?.programmeName}</p>
                    <p className="text-[11px] text-slate-500">
                      Submitted on {app.submissionDate} • Academic Year {app.programmeSelection?.academicYear}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 self-end sm:self-center">
                    <button
                      onClick={() => handleTrackApp(app.applicationNumber)}
                      className="px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                    >
                      Track
                    </button>
                    {app.status === 'Approved' && (
                      <button
                        onClick={() => setActiveView('confirmation-slip')}
                        className="px-3 py-1.5 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors flex items-center gap-1"
                      >
                        <Download className="w-3 h-3" />
                        Slip
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right Col: Recent Activity & Notifications */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900">Recent Activity</h3>
            <span className="text-[11px] text-slate-400">Live Updates</span>
          </div>

          <div className="space-y-3">
            {notifications.slice(0, 4).map(notif => (
              <div key={notif.id} className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-800">{notif.title}</span>
                  <span className="text-[10px] text-slate-400">{notif.timestamp}</span>
                </div>
                <p className="text-[11px] text-slate-600 leading-snug">{notif.message}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

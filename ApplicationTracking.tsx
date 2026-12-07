import React, { useState } from 'react';
import { 
  Search, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  XCircle, 
  FileText, 
  Download, 
  RotateCcw, 
  UploadCloud, 
  Send,
  Building,
  User,
  Calendar,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { StatusBadge } from '../../components/common/StatusBadge';
import { ApplicationStatus, StudentApplication } from '../../types';

interface ApplicationTrackingProps {
  initialAppNumber?: string;
  setActiveView: (view: string) => void;
}

export const ApplicationTracking: React.FC<ApplicationTrackingProps> = ({ 
  initialAppNumber, 
  setActiveView 
}) => {
  const { applications, resubmitApplication } = useApp();
  const [searchTerm, setSearchTerm] = useState(initialAppNumber || 'APP-2026-CSE-1001');
  const [selectedApp, setSelectedApp] = useState<StudentApplication | null>(() => {
    if (initialAppNumber) {
      return applications.find(a => a.applicationNumber.toLowerCase() === initialAppNumber.toLowerCase()) || applications[0];
    }
    return applications[0];
  });

  const [isResubmitting, setIsResubmitting] = useState(false);
  const [resubmitRemarks, setResubmitRemarks] = useState('');
  const [resubmitSuccess, setResubmitSuccess] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const found = applications.find(
      a => a.applicationNumber.toLowerCase().includes(searchTerm.trim().toLowerCase()) ||
           a.personalDetails.fullName.toLowerCase().includes(searchTerm.trim().toLowerCase())
    );
    if (found) {
      setSelectedApp(found);
      setIsResubmitting(false);
      setResubmitSuccess(false);
    } else {
      alert(`No application found matching "${searchTerm}". Please try a sample reference such as APP-2026-CSE-1001 or APP-2026-IT-1003.`);
    }
  };

  const handleQuickSelect = (app: StudentApplication) => {
    setSelectedApp(app);
    setSearchTerm(app.applicationNumber);
    setIsResubmitting(false);
    setResubmitSuccess(false);
  };

  // Determine active step index on the 5-step timeline (0 to 4)
  const getTimelineStepIndex = (status: ApplicationStatus): number => {
    switch (status) {
      case 'Draft': return 0;
      case 'Submitted': return 1;
      case 'Under Verification': return 2;
      case 'Correction Required': return 2; // paused at verification
      case 'Resubmitted': return 3; // review resumes
      case 'Approved':
      case 'Rejected': return 4;
      default: return 1;
    }
  };

  const timelineSteps = [
    { label: 'Registration Started', desc: 'Account created & profile initiated' },
    { label: 'Application Submitted', desc: 'Online application submitted with documents' },
    { label: 'Documents Under Verification', desc: 'Marksheets & category certificates scanned' },
    { label: 'Staff Review', desc: 'Eligibility threshold and academic merit evaluated' },
    { label: 'Final Decision', desc: 'Admission seat confirmation or feedback' }
  ];

  const handlePerformResubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedApp) return;

    resubmitApplication(selectedApp.id);
    setIsResubmitting(false);
    setResubmitSuccess(true);
    // Refresh selected app
    const updated = applications.find(a => a.id === selectedApp.id);
    if (updated) setSelectedApp({ ...updated, status: 'Resubmitted' });
  };

  const currentStepIdx = selectedApp ? getTimelineStepIndex(selectedApp.status) : 1;

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      {/* Header & Search */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Application Status Tracking</h1>
        <p className="text-xs text-slate-500">
          Track the live progression of your registration application and staff remarks in real-time.
        </p>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              placeholder="Search by Application Number (e.g. APP-2026-CSE-1001) or Candidate Name"
              className="w-full pl-9 pr-3 py-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden font-mono"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors shrink-0"
          >
            Track Status
          </button>
        </form>

        {/* Quick select pills */}
        <div className="mt-3 flex items-center gap-1.5 overflow-x-auto text-xs pt-1">
          <span className="text-[11px] text-slate-400 font-semibold shrink-0">Sample Applications:</span>
          {applications.slice(0, 5).map(app => (
            <button
              key={app.id}
              onClick={() => handleQuickSelect(app)}
              className={`px-2 py-0.5 rounded-lg text-[11px] font-mono shrink-0 transition-colors ${
                selectedApp?.id === app.id
                  ? 'bg-blue-100 text-blue-800 font-bold border border-blue-300'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {app.applicationNumber} ({app.status})
            </button>
          ))}
        </div>
      </div>

      {selectedApp ? (
        <div className="space-y-6">
          {/* Main Info Card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-base font-extrabold text-blue-600">
                    {selectedApp.applicationNumber}
                  </span>
                  <StatusBadge status={selectedApp.status} size="lg" />
                </div>
                <h2 className="text-xl font-bold text-slate-900 mt-1">
                  {selectedApp.personalDetails.fullName}
                </h2>
                <p className="text-xs text-slate-500">
                  {selectedApp.programmeSelection.programmeName} • {selectedApp.programmeSelection.courseName}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {selectedApp.status === 'Approved' && (
                  <button
                    onClick={() => setActiveView('confirmation-slip')}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-xs transition-colors flex items-center gap-1.5"
                  >
                    <Download className="w-4 h-4" />
                    Download Registration Confirmation
                  </button>
                )}

                {selectedApp.status === 'Correction Required' && (
                  <button
                    onClick={() => setIsResubmitting(true)}
                    className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold rounded-xl shadow-xs transition-colors flex items-center gap-1.5 animate-bounce"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Edit and Resubmit Application
                  </button>
                )}
              </div>
            </div>

            {/* Visual 5-Stage Timeline */}
            <div>
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">
                Application Review Timeline
              </h3>

              <div className="relative">
                {/* Horizontal progress track for desktop */}
                <div className="hidden md:grid grid-cols-5 gap-2 relative">
                  <div className="absolute top-4 left-6 right-6 h-1 bg-slate-200 -z-0" />
                  <div 
                    className="absolute top-4 left-6 h-1 bg-blue-600 transition-all duration-500 -z-0"
                    style={{ width: `${(currentStepIdx / 4) * 85}%` }}
                  />

                  {timelineSteps.map((step, idx) => {
                    const isCompleted = idx <= currentStepIdx;
                    const isCurrent = idx === currentStepIdx;
                    const isRejectedAtFinal = selectedApp.status === 'Rejected' && idx === 4;

                    return (
                      <div key={idx} className="relative z-10 flex flex-col items-center text-center px-1">
                        <div
                          className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                            isRejectedAtFinal
                              ? 'bg-rose-600 text-white shadow-md'
                              : isCurrent && selectedApp.status === 'Correction Required'
                              ? 'bg-orange-500 text-white ring-4 ring-orange-100'
                              : isCompleted
                              ? 'bg-blue-600 text-white shadow-md'
                              : 'bg-white border-2 border-slate-300 text-slate-400'
                          }`}
                        >
                          {isRejectedAtFinal ? (
                            <XCircle className="w-5 h-5" />
                          ) : isCompleted ? (
                            <CheckCircle2 className="w-5 h-5" />
                          ) : (
                            idx + 1
                          )}
                        </div>
                        <h4 className={`text-xs font-bold mt-2 ${isCompleted ? 'text-slate-900' : 'text-slate-400'}`}>
                          {step.label}
                        </h4>
                        <p className="text-[10px] text-slate-500 mt-0.5 leading-tight">{step.desc}</p>
                      </div>
                    );
                  })}
                </div>

                {/* Vertical timeline for mobile screens */}
                <div className="md:hidden space-y-4">
                  {timelineSteps.map((step, idx) => {
                    const isCompleted = idx <= currentStepIdx;
                    return (
                      <div key={idx} className="flex items-start gap-3">
                        <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                          isCompleted ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-500'
                        }`}>
                          {isCompleted ? '✓' : idx + 1}
                        </div>
                        <div>
                          <p className={`text-xs font-bold ${isCompleted ? 'text-slate-900' : 'text-slate-400'}`}>{step.label}</p>
                          <p className="text-[11px] text-slate-500">{step.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Staff Remarks Box */}
            {selectedApp.staffRemarks && (
              <div className={`p-4 rounded-2xl border text-xs space-y-1 ${
                selectedApp.status === 'Approved'
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : selectedApp.status === 'Correction Required'
                  ? 'bg-orange-50 border-orange-200 text-orange-950'
                  : selectedApp.status === 'Rejected'
                  ? 'bg-rose-50 border-rose-200 text-rose-950'
                  : 'bg-blue-50 border-blue-200 text-blue-900'
              }`}>
                <div className="flex items-center gap-2 font-bold">
                  {selectedApp.status === 'Approved' && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                  {selectedApp.status === 'Correction Required' && <AlertTriangle className="w-4 h-4 text-orange-600" />}
                  {selectedApp.status === 'Rejected' && <XCircle className="w-4 h-4 text-rose-600" />}
                  <span>Official Registration Cell Remarks:</span>
                </div>
                <p className="pl-6 leading-relaxed">{selectedApp.staffRemarks}</p>
                {selectedApp.rejectionReason && (
                  <p className="pl-6 font-semibold text-rose-800">
                    Rejection Cause: {selectedApp.rejectionReason}
                  </p>
                )}
              </div>
            )}

            {/* Resubmit Success Banner */}
            {resubmitSuccess && (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Application successfully resubmitted! Status updated to 'Resubmitted' for staff review.</span>
              </div>
            )}

            {/* Inline Resubmit Form when Correction Required */}
            {isResubmitting && (
              <div className="p-5 bg-amber-50/60 border border-amber-200 rounded-2xl space-y-4 animate-fadeIn">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-amber-950 uppercase tracking-wider flex items-center gap-1.5">
                    <RotateCcw className="w-4 h-4 text-orange-600" />
                    Correction & Resubmission Interface
                  </h4>
                  <button
                    onClick={() => setIsResubmitting(false)}
                    className="text-xs text-slate-500 hover:text-slate-800"
                  >
                    Cancel
                  </button>
                </div>

                <form onSubmit={handlePerformResubmit} className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Applicant Correction Notes / Explanation *
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={resubmitRemarks}
                      onChange={e => setResubmitRemarks(e.target.value)}
                      placeholder="e.g. Uploaded high-resolution color scan of Class 12th marksheet as requested by reviewer."
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                    />
                  </div>

                  <div className="p-3 bg-white rounded-xl border border-dashed border-slate-300 text-center text-xs space-y-1">
                    <UploadCloud className="w-6 h-6 text-blue-600 mx-auto" />
                    <p className="font-semibold text-slate-700">Attach Corrected / Replaced File</p>
                    <p className="text-[11px] text-slate-400">Class_12_Marksheet_Clear_Scan.pdf (Simulated auto-attached)</p>
                  </div>

                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setIsResubmitting(false)}
                      className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-semibold rounded-xl"
                    >
                      Dismiss
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-xs transition-colors flex items-center gap-1.5"
                    >
                      <Send className="w-3.5 h-3.5" />
                      Resubmit to Registration Cell
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Application Data Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-xs space-y-2">
                <h4 className="font-bold text-slate-800 pb-1 border-b border-slate-200">Personal & Contact</h4>
                <div>Full Name: <strong>{selectedApp.personalDetails.fullName}</strong></div>
                <div>Category: <strong>{selectedApp.personalDetails.category}</strong></div>
                <div>Email: <strong>{selectedApp.personalDetails.email}</strong></div>
                <div>Mobile: <strong>{selectedApp.personalDetails.mobile}</strong></div>
                <div>City & State: <strong>{selectedApp.personalDetails.city}, {selectedApp.personalDetails.state}</strong></div>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-xs space-y-2">
                <h4 className="font-bold text-slate-800 pb-1 border-b border-slate-200">Academic & Admission</h4>
                <div>Qualifying Exam: <strong>{selectedApp.academicDetails.previousQualification}</strong></div>
                <div>Institution: <strong>{selectedApp.academicDetails.previousInstitution}</strong></div>
                <div>Percentage: <strong className="text-blue-600">{selectedApp.academicDetails.percentage}%</strong></div>
                <div>Hall Ticket: <strong>{selectedApp.academicDetails.hallTicketNumber}</strong></div>
                <div>Department: <strong>{selectedApp.programmeSelection.departmentName}</strong></div>
              </div>
            </div>

            {/* Audit Trail Timeline */}
            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Application Audit Trail & History ({selectedApp.auditTrail.length})
              </h4>
              <div className="divide-y divide-slate-100 border border-slate-100 rounded-xl overflow-hidden">
                {selectedApp.auditTrail.map(trail => (
                  <div key={trail.id} className="p-3 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs">
                    <div>
                      <span className="font-bold text-slate-800">{trail.action}</span>
                      <span className="text-slate-500 text-[11px] ml-2">by {trail.actor} ({trail.role})</span>
                      {trail.remarks && (
                        <p className="text-[11px] text-slate-600 mt-0.5 italic">"{trail.remarks}"</p>
                      )}
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono shrink-0">{trail.timestamp}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-12 bg-white rounded-2xl border border-slate-200 text-center text-slate-400 text-xs">
          Select or search for an application to view live tracking.
        </div>
      )}
    </div>
  );
};

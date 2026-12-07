import React from 'react';
import { 
  GraduationCap, 
  Printer, 
  ArrowLeft, 
  CheckCircle2, 
  ShieldCheck, 
  QrCode, 
  Download 
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface ConfirmationSlipProps {
  setActiveView: (view: string) => void;
  applicationNumber?: string;
}

export const ConfirmationSlip: React.FC<ConfirmationSlipProps> = ({ 
  setActiveView, 
  applicationNumber 
}) => {
  const { applications, currentUser } = useApp();

  const app = (applicationNumber 
    ? applications.find(a => a.applicationNumber === applicationNumber)
    : applications.find(a => a.studentId === currentUser.id && a.status === 'Approved')) 
    || applications.find(a => a.status === 'Approved') 
    || applications[0];

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      {/* Top Action Bar (hidden when printed) */}
      <div className="flex items-center justify-between print:hidden">
        <button
          onClick={() => setActiveView('student-dashboard')}
          className="text-xs font-semibold text-slate-500 hover:text-slate-900 flex items-center gap-1.5 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Dashboard
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={handlePrint}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-xs transition-colors flex items-center gap-2"
          >
            <Printer className="w-4 h-4" />
            Print Admission Confirmation
          </button>
        </div>
      </div>

      {/* Official Printable Admission Certificate */}
      <div className="bg-white rounded-3xl border-2 border-slate-300 p-8 sm:p-12 shadow-xl print:shadow-none print:border-none print:p-0 relative overflow-hidden">
        {/* Watermark in background */}
        <div className="absolute inset-0 flex items-center justify-center opacity-3 pointer-events-none select-none">
          <GraduationCap className="w-96 h-96 text-slate-900" />
        </div>

        {/* Header Institution Crest */}
        <div className="text-center pb-6 border-b-2 border-slate-800 space-y-2">
          <div className="flex items-center justify-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-bold">
              <GraduationCap className="w-7 h-7 text-blue-400" />
            </div>
            <div className="text-left">
              <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight leading-none">
                APEX INSTITUTE OF TECHNOLOGY
              </h1>
              <p className="text-[11px] font-bold text-slate-600 uppercase tracking-widest mt-0.5">
                Accredited NAAC 'A++' Grade • AICTE Approved • ISO 9001:2015
              </p>
            </div>
          </div>
          <p className="text-xs text-slate-500">
            Tech City Ring Road, Knowledge Campus, Bengaluru - 560100, Karnataka, India
          </p>
        </div>

        {/* Certificate Title */}
        <div className="text-center py-6 space-y-1">
          <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-800 text-[11px] font-bold uppercase tracking-wider">
            Official Admission Letter • Provisional Confirmation
          </span>
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 uppercase tracking-tight">
            PROVISIONAL REGISTRATION CONFIRMATION SLIP
          </h2>
          <p className="text-xs text-slate-500">
            Academic Session 2026–2027
          </p>
        </div>

        {/* Student Profile & Metadata */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-4 border-y border-slate-200">
          <div className="sm:col-span-2 space-y-2 text-xs">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <span className="text-slate-500 block text-[11px]">Application Reference No:</span>
                <span className="font-mono font-bold text-base text-blue-700">{app.applicationNumber}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[11px]">Admission Status:</span>
                <span className="font-bold text-emerald-700 uppercase">PROVISIONALLY ADMITTED</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2">
              <div>
                <span className="text-slate-500 block text-[11px]">Candidate Full Name:</span>
                <span className="font-bold text-slate-900 text-sm">{app.personalDetails.fullName}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[11px]">Category / Quota:</span>
                <span className="font-bold text-slate-800">{app.personalDetails.category} (Merit Quota)</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <span className="text-slate-500 block text-[11px]">Date of Birth:</span>
                <span className="font-semibold text-slate-800">{app.personalDetails.dob}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[11px]">Gender:</span>
                <span className="font-semibold text-slate-800">{app.personalDetails.gender}</span>
              </div>
            </div>
          </div>

          {/* Right: Candidate Photo & QR Code */}
          <div className="flex flex-row sm:flex-col items-center justify-center gap-4 sm:border-l border-slate-200 sm:pl-6">
            <div className="w-24 h-28 border-2 border-slate-300 rounded-xl bg-slate-100 overflow-hidden flex items-center justify-center shadow-xs">
              <img
                src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=200&auto=format&fit=crop&q=80"
                alt="Candidate Photograph"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-center">
              <div className="w-14 h-14 bg-slate-100 border border-slate-300 rounded-lg mx-auto flex items-center justify-center">
                <QrCode className="w-10 h-10 text-slate-700" />
              </div>
              <span className="text-[9px] font-mono text-slate-400 mt-0.5 block">VERIFIED-TOKEN</span>
            </div>
          </div>
        </div>

        {/* Allotted Programme & Academic Specifics */}
        <div className="py-6 space-y-4">
          <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-2">
            Allotted Programme & Academic Department
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs bg-slate-50 p-4 rounded-2xl border border-slate-200">
            <div>
              <span className="text-slate-500 text-[11px] block">Degree Programme:</span>
              <strong className="text-slate-900">{app.programmeSelection.programmeName}</strong>
            </div>
            <div>
              <span className="text-slate-500 text-[11px] block">Department:</span>
              <strong className="text-slate-900">{app.programmeSelection.departmentName}</strong>
            </div>
            <div>
              <span className="text-slate-500 text-[11px] block">Specialization Track:</span>
              <strong className="text-blue-700">{app.programmeSelection.courseName}</strong>
            </div>
            <div>
              <span className="text-slate-500 text-[11px] block">Semester & Academic Year:</span>
              <strong className="text-slate-900">{app.programmeSelection.semester} • {app.programmeSelection.academicYear}</strong>
            </div>
          </div>
        </div>

        {/* Verification Signatures & Seal */}
        <div className="pt-8 mt-6 border-t border-slate-200 flex flex-col sm:flex-row items-end justify-between gap-6 text-xs">
          <div className="space-y-1 text-slate-500 text-[11px]">
            <p><strong>Issued on:</strong> {new Date().toLocaleDateString('en-IN', { dateStyle: 'long' })}</p>
            <p><strong>System Transaction ID:</strong> SEC-APX-{app.id.toUpperCase()}-2026</p>
            <p className="italic text-slate-400">This is a system-generated document and valid without physical signature under IT Act 2000.</p>
          </div>

          <div className="text-center sm:text-right space-y-2">
            <div className="inline-block px-3 py-1 bg-emerald-50 border border-emerald-300 rounded-lg text-emerald-800 text-[10px] font-bold">
              DIGITALLY VERIFIED BY REGISTRATION CELL
            </div>
            <div className="pt-4">
              <p className="font-serif font-bold text-sm text-slate-900">Dr. S. Radhakrishnan</p>
              <p className="text-[11px] text-slate-500">Dean of Academic Admissions & Registrations</p>
              <p className="text-[10px] text-slate-400">Apex Institute of Technology</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { 
  Building2, 
  Users, 
  Clock, 
  CheckCircle, 
  XCircle, 
  GraduationCap, 
  BarChart3, 
  Eye, 
  Download,
  AlertTriangle
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { StatusBadge } from '../../components/common/StatusBadge';
import { StatsCard } from '../../components/common/StatsCard';
import { ApplicationReviewModal } from '../staff/ApplicationReviewModal';
import { StudentApplication } from '../../types';

interface CoordinatorDashboardProps {
  setActiveView: (view: string) => void;
}

export const CoordinatorDashboard: React.FC<CoordinatorDashboardProps> = () => {
  const { applications, departments, programmes, currentUser } = useApp();

  // Coordinator department (defaults to CSE)
  const myDept = departments.find(d => d.code === 'CSE') || departments[0];

  // Filter applications belonging only to this department
  const deptApps = applications.filter(a => a.programmeSelection.departmentId === myDept.id);

  const [reviewApp, setReviewApp] = useState<StudentApplication | null>(null);

  // Statistics
  const total = deptApps.length;
  const pending = deptApps.filter(a => a.status === 'Submitted' || a.status === 'Under Verification' || a.status === 'Resubmitted').length;
  const approved = deptApps.filter(a => a.status === 'Approved').length;
  const rejected = deptApps.filter(a => a.status === 'Rejected').length;
  const corrections = deptApps.filter(a => a.status === 'Correction Required').length;

  // Department programmes
  const deptProgrammes = programmes.filter(p => p.departmentId === myDept.id);

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-xs font-semibold">
              <Building2 className="w-3.5 h-3.5" />
              <span>Department Coordinator Desk: {myDept.code}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {myDept.name}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300">
              Department HOD: {myDept.hodName} • Sanctioned Intake: {myDept.totalSeats} Seats • Coordinator: {currentUser.name}
            </p>
          </div>

          <div className="p-3 bg-white/10 rounded-2xl border border-white/20 backdrop-blur-sm text-right shrink-0">
            <span className="text-[11px] text-purple-200 block">Department Seat Utilization</span>
            <span className="text-2xl font-black text-white">{approved} / {myDept.totalSeats}</span>
            <span className="text-[10px] text-purple-300 block">Seats Confirmed</span>
          </div>
        </div>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        <StatsCard
          title="Dept Applications"
          value={total}
          subtitle="CSE Applicants"
          icon={<Users className="w-5 h-5" />}
          color="purple"
        />
        <StatsCard
          title="Under Review"
          value={pending}
          subtitle="Pending staff review"
          icon={<Clock className="w-5 h-5" />}
          color="amber"
        />
        <StatsCard
          title="Confirmed Admitted"
          value={approved}
          subtitle="Enrolled in CSE"
          icon={<CheckCircle className="w-5 h-5" />}
          color="emerald"
        />
        <StatsCard
          title="Correction Queue"
          value={corrections}
          subtitle="Awaiting Student Action"
          icon={<AlertTriangle className="w-5 h-5" />}
          color="indigo"
        />
        <StatsCard
          title="Rejected / Void"
          value={rejected}
          subtitle="Ineligible Score"
          icon={<XCircle className="w-5 h-5" />}
          color="rose"
        />
      </div>

      {/* Programme-Wise Intake Breakdown */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
          <GraduationCap className="w-4 h-4 text-purple-600" />
          Programme-Wise Seat Allotment Status
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {deptProgrammes.map(prog => {
            const progApps = deptApps.filter(a => a.programmeSelection.programmeId === prog.id);
            const progApproved = progApps.filter(a => a.status === 'Approved').length;
            const percentFilled = Math.min(100, Math.round((progApproved / prog.totalSeats) * 100));

            return (
              <div key={prog.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-bold text-xs text-slate-900">{prog.name}</h4>
                    <p className="text-[10px] text-slate-500">{prog.durationYears} Years • {prog.degreeType}</p>
                  </div>
                  <span className="font-mono text-xs font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded border border-purple-200">
                    {prog.code}
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold text-slate-600">
                    <span>Admitted: {progApproved} / {prog.totalSeats} seats</span>
                    <span className="text-purple-600 font-bold">{percentFilled}% Filled</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div 
                      className="bg-purple-600 h-2 rounded-full transition-all duration-500" 
                      style={{ width: `${percentFilled}%` }} 
                    />
                  </div>
                </div>

                <div className="flex justify-between text-[11px] text-slate-500 pt-1 border-t border-slate-200">
                  <span>Total Applicants: <strong>{progApps.length}</strong></span>
                  <span>Vacant Seats: <strong>{Math.max(0, prog.totalSeats - progApproved)}</strong></span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Filtered Application List for this Department */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden space-y-3 p-4">
        <div className="flex items-center justify-between pb-2 border-b border-slate-100">
          <div>
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              {myDept.name} Applicant Roster ({deptApps.length})
            </h3>
            <p className="text-[11px] text-slate-400">Restricted view: Only applications belonging to {myDept.code}</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
              <tr>
                <th className="py-2.5 px-3">App Number</th>
                <th className="py-2.5 px-3">Candidate</th>
                <th className="py-2.5 px-3">Programme</th>
                <th className="py-2.5 px-3">Score</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3 text-right">Review</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {deptApps.map(app => (
                <tr key={app.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-2.5 px-3 font-mono font-bold text-purple-700">{app.applicationNumber}</td>
                  <td className="py-2.5 px-3">
                    <p className="font-bold text-slate-900">{app.personalDetails.fullName}</p>
                    <p className="text-[10px] text-slate-400">{app.personalDetails.email}</p>
                  </td>
                  <td className="py-2.5 px-3 font-medium text-slate-700">{app.programmeSelection.programmeName}</td>
                  <td className="py-2.5 px-3 font-bold text-slate-900">{app.academicDetails.percentage}%</td>
                  <td className="py-2.5 px-3">
                    <StatusBadge status={app.status} size="sm" />
                  </td>
                  <td className="py-2.5 px-3 text-right">
                    <button
                      onClick={() => setReviewApp(app)}
                      className="px-2.5 py-1 text-xs font-semibold text-purple-700 bg-purple-50 hover:bg-purple-100 border border-purple-200 rounded-lg transition-colors inline-flex items-center gap-1"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {reviewApp && (
        <ApplicationReviewModal
          isOpen={!!reviewApp}
          onClose={() => setReviewApp(null)}
          application={reviewApp}
        />
      )}
    </div>
  );
};

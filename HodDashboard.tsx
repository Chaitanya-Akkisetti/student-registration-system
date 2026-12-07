import React from 'react';
import { 
  Building2, 
  Users, 
  Clock, 
  CheckCircle, 
  XCircle, 
  TrendingUp, 
  Award, 
  Calendar, 
  BarChart3, 
  FileText,
  ShieldCheck,
  Download
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { StatsCard } from '../../components/common/StatsCard';
import { StatusBadge } from '../../components/common/StatusBadge';

interface HodDashboardProps {
  setActiveView: (view: string) => void;
}

export const HodDashboard: React.FC<HodDashboardProps> = ({ setActiveView }) => {
  const { applications, departments, programmes, currentUser } = useApp();

  const myDept = departments.find(d => d.code === 'CSE') || departments[0];
  const deptApps = applications.filter(a => a.programmeSelection.departmentId === myDept.id);

  const totalRegistered = deptApps.length;
  const approved = deptApps.filter(a => a.status === 'Approved').length;
  const pending = deptApps.filter(a => a.status === 'Submitted' || a.status === 'Under Verification' || a.status === 'Resubmitted').length;
  const rejected = deptApps.filter(a => a.status === 'Rejected').length;
  const correction = deptApps.filter(a => a.status === 'Correction Required').length;

  const approvalRate = totalRegistered > 0 ? ((approved / totalRegistered) * 100).toFixed(1) : '0';

  // Programme counts
  const deptProgrammes = programmes.filter(p => p.departmentId === myDept.id);

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-amber-950 via-slate-900 to-blue-950 text-white rounded-3xl p-6 sm:p-8 shadow-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-semibold">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
              <span>Head of Department Executive Desk</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {myDept.name} ({myDept.code})
            </h1>
            <p className="text-xs sm:text-sm text-slate-300">
              Department Head: <strong>{currentUser.name}</strong> • Institutional Strategic Admission Review
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveView('reports')}
              className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl shadow-md transition-colors flex items-center gap-1.5"
            >
              <BarChart3 className="w-4 h-4" />
              Comprehensive Analytics
            </button>
          </div>
        </div>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        <StatsCard
          title="Total Candidates"
          value={totalRegistered}
          subtitle="All Applications"
          icon={<Users className="w-5 h-5" />}
          color="amber"
          trend="+18.4% YoY"
        />
        <StatsCard
          title="Approved Admissions"
          value={approved}
          subtitle={`${approvalRate}% Quality Conversion`}
          icon={<CheckCircle className="w-5 h-5" />}
          color="emerald"
        />
        <StatsCard
          title="Pending Verification"
          value={pending}
          subtitle="Staff Action Queue"
          icon={<Clock className="w-5 h-5" />}
          color="blue"
        />
        <StatsCard
          title="Under Corrections"
          value={correction}
          subtitle="Candidate Resubmission"
          icon={<Award className="w-5 h-5" />}
          color="purple"
        />
        <StatsCard
          title="Rejected / Disqualified"
          value={rejected}
          subtitle="Eligibility Mismatch"
          icon={<XCircle className="w-5 h-5" />}
          color="rose"
        />
      </div>

      {/* Two Columns: Programme Breakdown & Academic Year Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Programme-Wise Student Counts */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-blue-600" />
            Programme Registration & Seat Matrix
          </h3>

          <div className="space-y-4">
            {deptProgrammes.map(prog => {
              const progApps = deptApps.filter(a => a.programmeSelection.programmeId === prog.id);
              const progApproved = progApps.filter(a => a.status === 'Approved').length;
              const fillPct = Math.min(100, Math.round((progApproved / prog.totalSeats) * 100));

              return (
                <div key={prog.id} className="p-3.5 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-slate-900">{prog.name}</span>
                    <span className="font-mono text-blue-700 font-bold bg-white px-2 py-0.5 rounded border border-slate-200">
                      {progApproved} / {prog.totalSeats} seats
                    </span>
                  </div>

                  {/* Visual Bar */}
                  <div className="w-full bg-slate-200 rounded-full h-2.5 overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-blue-600 to-indigo-600 h-2.5 rounded-full transition-all duration-500" 
                      style={{ width: `${fillPct}%` }}
                    />
                  </div>

                  <div className="flex justify-between text-[11px] text-slate-500">
                    <span>Applications: {progApps.length}</span>
                    <span className="font-semibold text-slate-700">{fillPct}% Target Achieved</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Academic Year Comparison (2025-26 vs 2026-27) */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-emerald-600" />
            Year-Over-Year Intake Growth (2025-26 vs 2026-27)
          </h3>

          <div className="p-4 bg-emerald-50/60 border border-emerald-200 rounded-2xl space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="text-emerald-900 font-bold">Registration Volume Comparison</span>
              <span className="text-emerald-700 font-bold bg-emerald-100 px-2 py-0.5 rounded">+22.5% Growth</span>
            </div>

            <div className="space-y-3 pt-2">
              <div>
                <div className="flex justify-between text-xs text-slate-600 mb-1">
                  <span>Session 2025–2026 (Historical)</span>
                  <span className="font-mono font-bold">196 Registered</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div className="bg-slate-500 h-2 rounded-full" style={{ width: '70%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs text-slate-900 mb-1 font-semibold">
                  <span>Session 2026–2027 (Current Active Session)</span>
                  <span className="font-mono font-bold text-emerald-700">240 Target Capacity</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div className="bg-emerald-600 h-2 rounded-full" style={{ width: '85%' }} />
                </div>
              </div>
            </div>

            <p className="text-[11px] text-slate-500 pt-2 border-t border-emerald-200">
              High applicant demand observed for Artificial Intelligence, Machine Learning, and Cyber Security specializations.
            </p>
          </div>

          {/* Read-Only Notice */}
          <div className="p-3 bg-slate-50 rounded-xl text-slate-500 text-xs border border-slate-200 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-slate-400 shrink-0" />
            <span>HOD Portal provides strategic read-only monitoring and audit oversight.</span>
          </div>
        </div>
      </div>
    </div>
  );
};

import React, { useState, useMemo } from 'react';
import { 
  BarChart3, 
  Download, 
  Printer, 
  Filter, 
  Calendar, 
  PieChart, 
  TrendingUp, 
  Award, 
  FileText, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Building2,
  Users
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { StatsCard } from '../../components/common/StatsCard';
import { StatusBadge } from '../../components/common/StatusBadge';

export const ReportsAnalytics: React.FC = () => {
  const { applications, departments, programmes, academicYears } = useApp();

  const [deptFilter, setDeptFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedYear, setSelectedYear] = useState('2026-2027');

  const filteredApps = useMemo(() => {
    return applications.filter(a => {
      const matchDept = deptFilter === 'ALL' || a.programmeSelection.departmentId === deptFilter;
      const matchStatus = statusFilter === 'ALL' || a.status === statusFilter;
      const matchYear = !selectedYear || a.programmeSelection.academicYear === selectedYear;
      return matchDept && matchStatus && matchYear;
    });
  }, [applications, deptFilter, statusFilter, selectedYear]);

  // Global counts
  const total = filteredApps.length;
  const approved = filteredApps.filter(a => a.status === 'Approved').length;
  const pending = filteredApps.filter(a => a.status === 'Submitted' || a.status === 'Under Verification' || a.status === 'Resubmitted').length;
  const rejected = filteredApps.filter(a => a.status === 'Rejected').length;
  const correction = filteredApps.filter(a => a.status === 'Correction Required').length;

  const approvalRate = total > 0 ? ((approved / total) * 100).toFixed(1) : '0';

  // Department-wise distribution
  const deptBreakdown = departments.map(d => {
    const count = filteredApps.filter(a => a.programmeSelection.departmentId === d.id).length;
    const apprv = filteredApps.filter(a => a.programmeSelection.departmentId === d.id && a.status === 'Approved').length;
    return {
      dept: d,
      count,
      approved: apprv,
      pct: total > 0 ? Math.round((count / total) * 100) : 0
    };
  });

  // Export CSV
  const handleExportCSV = () => {
    const headers = ['Application Number', 'Candidate Name', 'Department', 'Programme', 'Qualification', 'Aggregate %', 'Status', 'Date'];
    const rows = filteredApps.map(a => [
      a.applicationNumber,
      `"${a.personalDetails.fullName}"`,
      `"${a.programmeSelection.departmentName}"`,
      `"${a.programmeSelection.programmeName}"`,
      `"${a.academicDetails.previousQualification}"`,
      `${a.academicDetails.percentage}%`,
      a.status,
      `"${a.submissionDate}"`
    ]);

    const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `SRS_Admissions_Report_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Institutional Reports & Analytics</h1>
          <p className="text-xs text-slate-500">
            Admissions Intelligence, Demographic Distribution, and Department Intake Metrics
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => window.print()}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl transition-colors flex items-center gap-1.5"
          >
            <Printer className="w-4 h-4" />
            Print Report
          </button>
          <button
            onClick={handleExportCSV}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            Export Full CSV
          </button>
        </div>
      </div>

      {/* Filter Controls Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <div className="flex items-center gap-1.5 font-bold text-slate-700">
            <Filter className="w-4 h-4 text-blue-600" />
            <span>Filter Report:</span>
          </div>

          <select
            value={deptFilter}
            onChange={e => setDeptFilter(e.target.value)}
            className="px-3 py-1.5 border border-slate-300 rounded-xl focus:outline-hidden"
          >
            <option value="ALL">All Departments</option>
            {departments.map(d => (
              <option key={d.id} value={d.id}>{d.name} ({d.code})</option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="px-3 py-1.5 border border-slate-300 rounded-xl focus:outline-hidden"
          >
            <option value="ALL">All Statuses</option>
            <option value="Approved">Approved Only</option>
            <option value="Submitted">Submitted / Pending</option>
            <option value="Correction Required">Correction Required</option>
            <option value="Rejected">Rejected Only</option>
          </select>

          <select
            value={selectedYear}
            onChange={e => setSelectedYear(e.target.value)}
            className="px-3 py-1.5 border border-slate-300 rounded-xl focus:outline-hidden"
          >
            <option value="2026-2027">Session 2026–2027</option>
            <option value="2025-2026">Session 2025–2026</option>
          </select>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Filtered Registrations"
          value={total}
          subtitle={`Session ${selectedYear}`}
          icon={<FileText className="w-5 h-5" />}
          color="blue"
        />
        <StatsCard
          title="Admitted & Approved"
          value={approved}
          subtitle={`${approvalRate}% Quality Conversion`}
          icon={<CheckCircle2 className="w-5 h-5" />}
          color="emerald"
        />
        <StatsCard
          title="Pending Verification"
          value={pending}
          subtitle="Awaiting Staff Action"
          icon={<Clock className="w-5 h-5" />}
          color="amber"
        />
        <StatsCard
          title="Corrections & Resubmissions"
          value={correction}
          subtitle="Document Corrections"
          icon={<TrendingUp className="w-5 h-5" />}
          color="purple"
        />
      </div>

      {/* Visual Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Department Distribution Chart */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <Building2 className="w-4 h-4 text-blue-600" />
              Department-Wise Registrations
            </h3>
            <span className="text-[11px] text-slate-400">Intake Volume</span>
          </div>

          <div className="space-y-3 pt-2">
            {deptBreakdown.map(item => (
              <div key={item.dept.id} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-slate-800">{item.dept.name} ({item.dept.code})</span>
                  <span className="font-mono text-slate-600 font-bold">{item.count} Apps ({item.pct}%)</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                  <div
                    className="bg-blue-600 h-2.5 rounded-full transition-all duration-500"
                    style={{ width: `${Math.max(5, item.pct)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Application Status Breakdown Donut/Bar */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <PieChart className="w-4 h-4 text-emerald-600" />
              Status Conversion Breakdown
            </h3>
            <span className="text-[11px] text-slate-400">Total: {total}</span>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100 text-center">
              <span className="text-2xl font-black text-emerald-700">{approved}</span>
              <p className="text-xs font-bold text-emerald-950 mt-1">Approved Seats</p>
              <p className="text-[10px] text-emerald-600">{approvalRate}% of total intake</p>
            </div>

            <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100 text-center">
              <span className="text-2xl font-black text-amber-700">{pending}</span>
              <p className="text-xs font-bold text-amber-950 mt-1">Pending Review</p>
              <p className="text-[10px] text-amber-600">Verification in progress</p>
            </div>

            <div className="p-4 bg-purple-50 rounded-2xl border border-purple-100 text-center">
              <span className="text-2xl font-black text-purple-700">{correction}</span>
              <p className="text-xs font-bold text-purple-950 mt-1">Corrections</p>
              <p className="text-[10px] text-purple-600">Pending candidate upload</p>
            </div>

            <div className="p-4 bg-rose-50 rounded-2xl border border-rose-100 text-center">
              <span className="text-2xl font-black text-rose-700">{rejected}</span>
              <p className="text-xs font-bold text-rose-950 mt-1">Rejected</p>
              <p className="text-[10px] text-rose-600">Eligibility disqualified</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filtered Data Report Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
            Applicant Audit Records ({filteredApps.length})
          </h3>
          <span className="text-[11px] text-slate-400">Exportable Table</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
              <tr>
                <th className="py-2.5 px-3">Reference</th>
                <th className="py-2.5 px-3">Candidate</th>
                <th className="py-2.5 px-3">Department</th>
                <th className="py-2.5 px-3">Programme</th>
                <th className="py-2.5 px-3">Aggregate %</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filteredApps.map(a => (
                <tr key={a.id} className="hover:bg-slate-50">
                  <td className="py-2.5 px-3 font-mono font-bold text-blue-700">{a.applicationNumber}</td>
                  <td className="py-2.5 px-3 font-bold text-slate-900">{a.personalDetails.fullName}</td>
                  <td className="py-2.5 px-3">{a.programmeSelection.departmentName}</td>
                  <td className="py-2.5 px-3">{a.programmeSelection.programmeName}</td>
                  <td className="py-2.5 px-3 font-bold text-slate-900">{a.academicDetails.percentage}%</td>
                  <td className="py-2.5 px-3">
                    <StatusBadge status={a.status} size="sm" />
                  </td>
                  <td className="py-2.5 px-3 text-slate-500">{a.submissionDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

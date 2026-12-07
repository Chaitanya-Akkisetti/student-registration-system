import React, { useState, useMemo } from 'react';
import { 
  FileText, 
  Clock, 
  CheckCircle, 
  XCircle, 
  AlertTriangle, 
  Search, 
  Filter, 
  Eye, 
  ArrowUpDown, 
  Download,
  Building2,
  Calendar,
  Sparkles
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { StatusBadge } from '../../components/common/StatusBadge';
import { StatsCard } from '../../components/common/StatsCard';
import { ApplicationReviewModal } from './ApplicationReviewModal';
import { StudentApplication, ApplicationStatus } from '../../types';

interface StaffDashboardProps {
  initialStatusFilter?: string;
  setActiveView: (view: string) => void;
}

export const StaffDashboard: React.FC<StaffDashboardProps> = ({ 
  initialStatusFilter = 'ALL',
  setActiveView 
}) => {
  const { applications, departments, programmes, academicYears } = useApp();

  // Filters and search states
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>(initialStatusFilter);
  const [deptFilter, setDeptFilter] = useState<string>('ALL');
  const [programmeFilter, setProgrammeFilter] = useState<string>('ALL');
  const [yearFilter, setYearFilter] = useState<string>('ALL');
  const [sortBy, setSortBy] = useState<'date' | 'name' | 'score' | 'appNum'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 8;

  // Selected for review modal
  const [reviewApp, setReviewApp] = useState<StudentApplication | null>(null);

  // Statistics
  const totalCount = applications.length;
  const pendingCount = applications.filter(a => a.status === 'Submitted' || a.status === 'Under Verification' || a.status === 'Resubmitted').length;
  const approvedCount = applications.filter(a => a.status === 'Approved').length;
  const rejectedCount = applications.filter(a => a.status === 'Rejected').length;
  const correctionCount = applications.filter(a => a.status === 'Correction Required').length;

  // Filter & Sort Logic
  const filteredApplications = useMemo(() => {
    return applications
      .filter(app => {
        // Search term
        const term = searchTerm.toLowerCase();
        const matchesSearch = !term || 
          app.applicationNumber.toLowerCase().includes(term) ||
          app.personalDetails.fullName.toLowerCase().includes(term) ||
          app.personalDetails.email.toLowerCase().includes(term);

        // Status
        const matchesStatus = statusFilter === 'ALL' || app.status === statusFilter;

        // Department
        const matchesDept = deptFilter === 'ALL' || app.programmeSelection.departmentId === deptFilter;

        // Programme
        const matchesProg = programmeFilter === 'ALL' || app.programmeSelection.programmeId === programmeFilter;

        // Academic Year
        const matchesYear = yearFilter === 'ALL' || app.programmeSelection.academicYear === yearFilter;

        return matchesSearch && matchesStatus && matchesDept && matchesProg && matchesYear;
      })
      .sort((a, b) => {
        if (sortBy === 'name') {
          return sortOrder === 'asc' 
            ? a.personalDetails.fullName.localeCompare(b.personalDetails.fullName)
            : b.personalDetails.fullName.localeCompare(a.personalDetails.fullName);
        } else if (sortBy === 'score') {
          return sortOrder === 'asc'
            ? a.academicDetails.percentage - b.academicDetails.percentage
            : b.academicDetails.percentage - a.academicDetails.percentage;
        } else if (sortBy === 'appNum') {
          return sortOrder === 'asc'
            ? a.applicationNumber.localeCompare(b.applicationNumber)
            : b.applicationNumber.localeCompare(a.applicationNumber);
        } else {
          // date default
          return sortOrder === 'asc'
            ? a.submissionDate.localeCompare(b.submissionDate)
            : b.submissionDate.localeCompare(a.submissionDate);
        }
      });
  }, [applications, searchTerm, statusFilter, deptFilter, programmeFilter, yearFilter, sortBy, sortOrder]);

  // Pagination slice
  const totalPages = Math.ceil(filteredApplications.length / pageSize) || 1;
  const paginatedApplications = filteredApplications.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const handleExportCSV = () => {
    const headers = ['Application Number', 'Candidate Name', 'Department', 'Programme', 'Percentage', 'Status', 'Submission Date'];
    const rows = filteredApplications.map(a => [
      a.applicationNumber,
      `"${a.personalDetails.fullName}"`,
      `"${a.programmeSelection.departmentName}"`,
      `"${a.programmeSelection.programmeName}"`,
      `${a.academicDetails.percentage}%`,
      a.status,
      `"${a.submissionDate}"`
    ]);

    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `SRS_Applications_Export_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Registration Staff Portal</h1>
          <p className="text-xs text-slate-500">
            Admissions Verification, Document Review & Decision Dashboard
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportCSV}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition-colors flex items-center gap-2"
          >
            <Download className="w-4 h-4 text-slate-500" />
            Export CSV ({filteredApplications.length})
          </button>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        <div 
          onClick={() => setStatusFilter('ALL')}
          className="cursor-pointer"
        >
          <StatsCard
            title="Total Intake"
            value={totalCount}
            subtitle="All Registrations"
            icon={<FileText className="w-5 h-5" />}
            color="blue"
          />
        </div>
        <div 
          onClick={() => setStatusFilter('Submitted')}
          className="cursor-pointer"
        >
          <StatsCard
            title="Pending Review"
            value={pendingCount}
            subtitle="Needs verification"
            icon={<Clock className="w-5 h-5" />}
            color="amber"
          />
        </div>
        <div 
          onClick={() => setStatusFilter('Approved')}
          className="cursor-pointer"
        >
          <StatsCard
            title="Approved"
            value={approvedCount}
            subtitle="Seat Confirmed"
            icon={<CheckCircle className="w-5 h-5" />}
            color="emerald"
          />
        </div>
        <div 
          onClick={() => setStatusFilter('Correction Required')}
          className="cursor-pointer"
        >
          <StatsCard
            title="Corrections"
            value={correctionCount}
            subtitle="Awaiting candidate"
            icon={<AlertTriangle className="w-5 h-5" />}
            color="purple"
          />
        </div>
        <div 
          onClick={() => setStatusFilter('Rejected')}
          className="cursor-pointer"
        >
          <StatsCard
            title="Rejected"
            value={rejectedCount}
            subtitle="Disqualified"
            icon={<XCircle className="w-5 h-5" />}
            color="rose"
          />
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          {/* Search box */}
          <div className="relative sm:col-span-2">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              placeholder="Search by student name, app number, email..."
              className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
            />
          </div>

          {/* Status Filter */}
          <div>
            <select
              value={statusFilter}
              onChange={e => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
            >
              <option value="ALL">All Statuses</option>
              <option value="Submitted">Submitted / Pending</option>
              <option value="Under Verification">Under Verification</option>
              <option value="Correction Required">Correction Required</option>
              <option value="Resubmitted">Resubmitted</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
              <option value="Draft">Draft</option>
            </select>
          </div>

          {/* Department Filter */}
          <div>
            <select
              value={deptFilter}
              onChange={e => {
                setDeptFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
            >
              <option value="ALL">All Departments</option>
              {departments.map(d => (
                <option key={d.id} value={d.id}>{d.name} ({d.code})</option>
              ))}
            </select>
          </div>

          {/* Academic Year */}
          <div>
            <select
              value={yearFilter}
              onChange={e => {
                setYearFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
            >
              <option value="ALL">All Academic Years</option>
              {academicYears.map(ay => (
                <option key={ay.id} value={ay.year}>{ay.year}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Sort & Counter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 text-xs text-slate-500">
          <div>
            Showing <strong>{filteredApplications.length}</strong> applications matching criteria
          </div>

          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-600">Sort by:</span>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value as any)}
              className="px-2 py-1 text-xs border border-slate-300 rounded-lg focus:outline-hidden"
            >
              <option value="date">Submission Date</option>
              <option value="name">Candidate Name (A-Z)</option>
              <option value="score">Merit Score / Percentage</option>
              <option value="appNum">Application Reference</option>
            </select>
            <button
              onClick={() => setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc')}
              className="p-1 hover:bg-slate-100 rounded text-slate-700"
              title="Toggle sort direction"
            >
              <ArrowUpDown className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Applications Data Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50/80 text-slate-600 font-semibold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Application No</th>
                <th className="py-3 px-4">Student Name</th>
                <th className="py-3 px-4">Programme & Dept</th>
                <th className="py-3 px-4">Score (%)</th>
                <th className="py-3 px-4">Submission Date</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {paginatedApplications.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400">
                    No student applications match the specified filters. Try adjusting search or filter options.
                  </td>
                </tr>
              ) : (
                paginatedApplications.map(app => (
                  <tr key={app.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-blue-700">
                      {app.applicationNumber}
                    </td>
                    <td className="py-3 px-4">
                      <div>
                        <p className="font-bold text-slate-900">{app.personalDetails.fullName}</p>
                        <p className="text-[11px] text-slate-400">{app.personalDetails.email}</p>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <p className="font-semibold text-slate-800">{app.programmeSelection.programmeName}</p>
                      <p className="text-[11px] text-slate-500">{app.programmeSelection.departmentName}</p>
                    </td>
                    <td className="py-3 px-4 font-bold text-slate-900">
                      <span className={app.academicDetails.percentage >= 85 ? 'text-emerald-700' : 'text-slate-700'}>
                        {app.academicDetails.percentage}%
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-500">
                      {app.submissionDate}
                    </td>
                    <td className="py-3 px-4">
                      <StatusBadge status={app.status} size="sm" />
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => setReviewApp(app)}
                        className="px-3 py-1.5 bg-blue-50 text-blue-700 hover:bg-blue-600 hover:text-white font-bold rounded-lg border border-blue-200 hover:border-blue-600 transition-all inline-flex items-center gap-1.5 shadow-2xs"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        Inspect & Review
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Bar */}
        <div className="p-4 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
          <span>
            Page <strong>{currentPage}</strong> of <strong>{totalPages}</strong>
          </span>
          <div className="flex gap-1">
            <button
              disabled={currentPage <= 1}
              onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}
              className="px-3 py-1 bg-white border border-slate-200 rounded-lg hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            <button
              disabled={currentPage >= totalPages}
              onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))}
              className="px-3 py-1 bg-white border border-slate-200 rounded-lg hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Review & Decision Modal */}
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

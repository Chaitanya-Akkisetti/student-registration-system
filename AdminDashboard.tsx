import React, { useState } from 'react';
import { 
  Users, 
  Building2, 
  BookOpen, 
  Calendar, 
  Settings, 
  Plus, 
  Edit, 
  Trash2, 
  ShieldCheck, 
  FileText, 
  CheckCircle2, 
  Clock, 
  Save, 
  GraduationCap,
  Layers,
  Sparkles
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../../components/common/Modal';
import { Department, Programme, Course, RegistrationSettings, AcademicYearConfig } from '../../types';

interface AdminDashboardProps {
  initialTab?: string;
  setActiveView: (view: string) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ 
  initialTab = 'departments',
  setActiveView 
}) => {
  const { 
    departments, 
    programmes, 
    courses, 
    settings, 
    academicYears, 
    applications,
    addDepartment, 
    updateDepartment, 
    deleteDepartment,
    addProgramme, 
    updateProgramme, 
    deleteProgramme,
    addCourse, 
    updateCourse, 
    deleteCourse,
    updateSettings,
    addAcademicYear
  } = useApp();

  const [activeTab, setActiveTab] = useState<string>(initialTab);

  // Department Modal
  const [isDeptModalOpen, setIsDeptModalOpen] = useState(false);
  const [editingDept, setEditingDept] = useState<Department | null>(null);
  const [deptForm, setDeptForm] = useState({
    code: '',
    name: '',
    hodName: '',
    hodEmail: '',
    totalSeats: 120,
    activeProgrammesCount: 2
  });

  // Programme Modal
  const [isProgModalOpen, setIsProgModalOpen] = useState(false);
  const [editingProg, setEditingProg] = useState<Programme | null>(null);
  const [progForm, setProgForm] = useState({
    departmentId: departments[0]?.id || '',
    code: '',
    name: '',
    degreeType: 'Undergraduate' as const,
    durationYears: 4,
    totalSemesters: 8,
    totalSeats: 60
  });

  // Settings state
  const [localSettings, setLocalSettings] = useState<RegistrationSettings>(settings);
  const [settingsSavedMessage, setSettingsSavedMessage] = useState(false);

  // New Academic Year Modal
  const [isAyModalOpen, setIsAyModalOpen] = useState(false);
  const [ayForm, setAyForm] = useState({
    year: '2027-2028',
    startDate: '2027-06-01',
    endDate: '2028-05-31',
    registrationOpen: false,
    lateFeeDeadline: '2027-08-15',
    isCurrent: false
  });

  // Department Handlers
  const handleOpenDeptModal = (dept?: Department) => {
    if (dept) {
      setEditingDept(dept);
      setDeptForm({
        code: dept.code,
        name: dept.name,
        hodName: dept.hodName,
        hodEmail: dept.hodEmail,
        totalSeats: dept.totalSeats,
        activeProgrammesCount: dept.activeProgrammesCount
      });
    } else {
      setEditingDept(null);
      setDeptForm({
        code: '',
        name: '',
        hodName: '',
        hodEmail: '',
        totalSeats: 120,
        activeProgrammesCount: 1
      });
    }
    setIsDeptModalOpen(true);
  };

  const handleSaveDept = (e: React.FormEvent) => {
    e.preventDefault();
    if (!deptForm.name || !deptForm.code) return;

    if (editingDept) {
      updateDepartment({
        ...editingDept,
        ...deptForm
      });
    } else {
      addDepartment(deptForm);
    }
    setIsDeptModalOpen(false);
  };

  // Programme Handlers
  const handleOpenProgModal = (prog?: Programme) => {
    if (prog) {
      setEditingProg(prog);
      setProgForm({
        departmentId: prog.departmentId,
        code: prog.code,
        name: prog.name,
        degreeType: prog.degreeType,
        durationYears: prog.durationYears,
        totalSemesters: prog.totalSemesters,
        totalSeats: prog.totalSeats
      });
    } else {
      setEditingProg(null);
      setProgForm({
        departmentId: departments[0]?.id || '',
        code: '',
        name: '',
        degreeType: 'Undergraduate',
        durationYears: 4,
        totalSemesters: 8,
        totalSeats: 60
      });
    }
    setIsProgModalOpen(true);
  };

  const handleSaveProg = (e: React.FormEvent) => {
    e.preventDefault();
    if (!progForm.name || !progForm.code) return;

    if (editingProg) {
      updateProgramme({
        ...editingProg,
        ...progForm
      });
    } else {
      addProgramme(progForm);
    }
    setIsProgModalOpen(false);
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(localSettings);
    setSettingsSavedMessage(true);
    setTimeout(() => setSettingsSavedMessage(false), 3000);
  };

  const handleSaveAy = (e: React.FormEvent) => {
    e.preventDefault();
    addAcademicYear(ayForm);
    setIsAyModalOpen(false);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">System Administration Console</h1>
          <p className="text-xs text-slate-500">
            Configure Academic Structure, Departments, Programmes, Dates, and User Permissions
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => handleOpenDeptModal()}
            className="px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            Add Department
          </button>
          <button
            onClick={() => handleOpenProgModal()}
            className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4 text-emerald-400" />
            Add Programme
          </button>
        </div>
      </div>

      {/* Admin Tabs */}
      <div className="flex overflow-x-auto border-b border-slate-200 text-xs font-semibold gap-1">
        {[
          { id: 'departments', label: 'Departments', count: departments.length, icon: <Building2 className="w-4 h-4" /> },
          { id: 'programmes', label: 'Programmes & Degrees', count: programmes.length, icon: <BookOpen className="w-4 h-4" /> },
          { id: 'courses', label: 'Course Catalog', count: courses.length, icon: <GraduationCap className="w-4 h-4" /> },
          { id: 'years', label: 'Academic Years', count: academicYears.length, icon: <Calendar className="w-4 h-4" /> },
          { id: 'settings', label: 'Registration Settings', icon: <Settings className="w-4 h-4" /> },
          { id: 'users', label: 'User Roles & Perms', icon: <Users className="w-4 h-4" /> }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`py-3 px-4 flex items-center gap-2 border-b-2 transition-all whitespace-nowrap ${
              activeTab === tab.id
                ? 'border-blue-600 text-blue-600 font-bold bg-blue-50/50 rounded-t-xl'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
            {tab.count !== undefined && (
              <span className="px-1.5 py-0.2 bg-slate-200 text-slate-700 rounded-full text-[10px]">
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* TAB 1: DEPARTMENTS */}
      {activeTab === 'departments' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center text-xs">
            <span className="font-bold text-slate-700">Configured Academic Departments</span>
            <button
              onClick={() => handleOpenDeptModal()}
              className="text-blue-600 font-bold hover:underline flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />
              Add New Department
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4">Code</th>
                  <th className="py-3 px-4">Department Name</th>
                  <th className="py-3 px-4">Head of Department (HOD)</th>
                  <th className="py-3 px-4">Sanctioned Seats</th>
                  <th className="py-3 px-4">Active Programmes</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {departments.map(dept => (
                  <tr key={dept.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-blue-700">{dept.code}</td>
                    <td className="py-3 px-4 font-bold text-slate-900">{dept.name}</td>
                    <td className="py-3 px-4">
                      <p className="font-semibold text-slate-800">{dept.hodName}</p>
                      <p className="text-[10px] text-slate-400">{dept.hodEmail}</p>
                    </td>
                    <td className="py-3 px-4 font-mono font-bold text-slate-800">{dept.totalSeats}</td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 bg-blue-50 text-blue-700 rounded-md font-semibold text-[11px]">
                        {dept.activeProgrammesCount} Programmes
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex justify-end gap-1">
                        <button
                          onClick={() => handleOpenDeptModal(dept)}
                          className="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Edit Department"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`Delete department ${dept.name}?`)) {
                              deleteDepartment(dept.id);
                            }
                          }}
                          className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                          title="Remove Department"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: PROGRAMMES */}
      {activeTab === 'programmes' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center text-xs">
            <span className="font-bold text-slate-700">Accredited Degree Programmes</span>
            <button
              onClick={() => handleOpenProgModal()}
              className="text-blue-600 font-bold hover:underline flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />
              Add New Programme
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4">Code</th>
                  <th className="py-3 px-4">Programme Name</th>
                  <th className="py-3 px-4">Department</th>
                  <th className="py-3 px-4">Degree Type</th>
                  <th className="py-3 px-4">Duration</th>
                  <th className="py-3 px-4">Seats</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {programmes.map(prog => {
                  const dept = departments.find(d => d.id === prog.departmentId);
                  return (
                    <tr key={prog.id} className="hover:bg-slate-50 transition-colors">
                      <td className="py-3 px-4 font-mono font-bold text-indigo-700">{prog.code}</td>
                      <td className="py-3 px-4 font-bold text-slate-900">{prog.name}</td>
                      <td className="py-3 px-4 text-slate-600">{dept?.name || 'All'}</td>
                      <td className="py-3 px-4">
                        <span className="px-2 py-0.5 bg-slate-100 text-slate-700 rounded text-[11px] font-medium">
                          {prog.degreeType}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-slate-600">{prog.durationYears} Years ({prog.totalSemesters} Sem)</td>
                      <td className="py-3 px-4 font-mono font-bold">{prog.totalSeats}</td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex justify-end gap-1">
                          <button
                            onClick={() => handleOpenProgModal(prog)}
                            className="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => {
                              if (confirm(`Delete programme ${prog.name}?`)) {
                                deleteProgramme(prog.id);
                              }
                            }}
                            className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: COURSES */}
      {activeTab === 'courses' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="p-4 border-b border-slate-100">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Specialized Course & Elective Catalog ({courses.length})
            </h3>
          </div>
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Course Code</th>
                <th className="py-3 px-4">Course Specialization Title</th>
                <th className="py-3 px-4">Associated Programme</th>
                <th className="py-3 px-4">Credits</th>
                <th className="py-3 px-4">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {courses.map(c => {
                const prog = programmes.find(p => p.id === c.programmeId);
                return (
                  <tr key={c.id} className="hover:bg-slate-50">
                    <td className="py-3 px-4 font-mono font-bold text-blue-700">{c.code}</td>
                    <td className="py-3 px-4 font-bold text-slate-900">{c.name}</td>
                    <td className="py-3 px-4 text-slate-600">{prog?.name}</td>
                    <td className="py-3 px-4 font-mono font-bold">{c.credits}</td>
                    <td className="py-3 px-4 text-slate-500 max-w-xs truncate">{c.description}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* TAB 4: ACADEMIC YEARS */}
      {activeTab === 'years' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center text-xs">
            <span className="font-bold text-slate-700">Academic Years & Sessions</span>
            <button
              onClick={() => setIsAyModalOpen(true)}
              className="text-blue-600 font-bold hover:underline flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Academic Year
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4">Academic Year</th>
                  <th className="py-3 px-4">Session Period</th>
                  <th className="py-3 px-4">Registration Portal</th>
                  <th className="py-3 px-4">Late Fee Deadline</th>
                  <th className="py-3 px-4">Current Active</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {academicYears.map(ay => (
                  <tr key={ay.id} className="hover:bg-slate-50">
                    <td className="py-3 px-4 font-bold text-base text-slate-900">{ay.year}</td>
                    <td className="py-3 px-4 text-slate-600">{ay.startDate} to {ay.endDate}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                        ay.registrationOpen ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'
                      }`}>
                        {ay.registrationOpen ? 'OPEN' : 'CLOSED'}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-600">{ay.lateFeeDeadline}</td>
                    <td className="py-3 px-4">
                      {ay.isCurrent && (
                        <span className="px-2 py-0.5 bg-blue-100 text-blue-800 rounded font-bold text-[10px]">
                          CURRENT
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 5: REGISTRATION SETTINGS */}
      {activeTab === 'settings' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs max-w-3xl space-y-4">
          <div className="pb-3 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Institutional Registration Parameters</h3>
              <p className="text-xs text-slate-500">Configure cutoff dates, limits, and verification toggles.</p>
            </div>
            {settingsSavedMessage && (
              <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" />
                Settings Saved!
              </span>
            )}
          </div>

          <form onSubmit={handleSaveSettings} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Active Academic Year</label>
                <input
                  type="text"
                  value={localSettings.academicYear}
                  onChange={e => setLocalSettings({ ...localSettings, academicYear: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Application Normal Deadline</label>
                <input
                  type="date"
                  value={localSettings.applicationDeadline}
                  onChange={e => setLocalSettings({ ...localSettings, applicationDeadline: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Late Fee Deadline</label>
                <input
                  type="date"
                  value={localSettings.lateFeeDeadline}
                  onChange={e => setLocalSettings({ ...localSettings, lateFeeDeadline: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Max Applications Per Student</label>
                <input
                  type="number"
                  value={localSettings.maxApplicationsPerStudent}
                  onChange={e => setLocalSettings({ ...localSettings, maxApplicationsPerStudent: Number(e.target.value) })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                />
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-100">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={localSettings.portalOpen}
                  onChange={e => setLocalSettings({ ...localSettings, portalOpen: e.target.checked })}
                  className="w-4 h-4 text-blue-600 rounded-sm"
                />
                <span className="font-semibold text-slate-800">Registration Portal Open (Accepting New Student Applications)</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={localSettings.requireAadhaarVerification}
                  onChange={e => setLocalSettings({ ...localSettings, requireAadhaarVerification: e.target.checked })}
                  className="w-4 h-4 text-blue-600 rounded-sm"
                />
                <span className="font-semibold text-slate-800">Mandate Aadhaar Card / National ID Proof for all applicants</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={localSettings.autoAcknowledgeEmail}
                  onChange={e => setLocalSettings({ ...localSettings, autoAcknowledgeEmail: e.target.checked })}
                  className="w-4 h-4 text-blue-600 rounded-sm"
                />
                <span className="font-semibold text-slate-800">Send automated email acknowledgement on registration submission</span>
              </label>
            </div>

            <div className="pt-3 flex justify-end">
              <button
                type="submit"
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                Save Registration Settings
              </button>
            </div>
          </form>
        </div>
      )}

      {/* TAB 6: USERS & PERMISSIONS */}
      {activeTab === 'users' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
            Role Permission Matrix & Demo Accounts
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border border-slate-200 rounded-xl">
              <thead className="bg-slate-50 text-slate-700 font-bold">
                <tr>
                  <th className="py-2.5 px-3">Role</th>
                  <th className="py-2.5 px-3">Demo User</th>
                  <th className="py-2.5 px-3">Apply / Submit</th>
                  <th className="py-2.5 px-3">Verify Docs</th>
                  <th className="py-2.5 px-3">Approve / Reject</th>
                  <th className="py-2.5 px-3">Dept Scoped</th>
                  <th className="py-2.5 px-3">Admin Config</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                <tr>
                  <td className="py-2.5 px-3 font-bold text-blue-600">Student</td>
                  <td className="py-2.5 px-3">Aarav Sharma</td>
                  <td className="py-2.5 px-3 text-emerald-600 font-bold">✓ Full</td>
                  <td className="py-2.5 px-3 text-slate-300">✗</td>
                  <td className="py-2.5 px-3 text-slate-300">✗</td>
                  <td className="py-2.5 px-3 text-slate-400">Self Only</td>
                  <td className="py-2.5 px-3 text-slate-300">✗</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-bold text-emerald-600">Registration Staff</td>
                  <td className="py-2.5 px-3">Dr. Meenakshi</td>
                  <td className="py-2.5 px-3 text-slate-300">✗</td>
                  <td className="py-2.5 px-3 text-emerald-600 font-bold">✓ Full</td>
                  <td className="py-2.5 px-3 text-emerald-600 font-bold">✓ Full</td>
                  <td className="py-2.5 px-3 text-slate-700 font-semibold">All Depts</td>
                  <td className="py-2.5 px-3 text-slate-300">✗</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-bold text-purple-600">Dept Coordinator</td>
                  <td className="py-2.5 px-3">Prof. Kulkarni</td>
                  <td className="py-2.5 px-3 text-slate-300">✗</td>
                  <td className="py-2.5 px-3 text-emerald-600 font-bold">✓ Full</td>
                  <td className="py-2.5 px-3 text-emerald-600 font-bold">✓ Full</td>
                  <td className="py-2.5 px-3 text-purple-700 font-bold">CSE Dept Only</td>
                  <td className="py-2.5 px-3 text-slate-300">✗</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-bold text-amber-600">Head of Dept (HOD)</td>
                  <td className="py-2.5 px-3">Dr. Radhakrishnan</td>
                  <td className="py-2.5 px-3 text-slate-300">✗</td>
                  <td className="py-2.5 px-3 text-blue-600 font-semibold">Read Only</td>
                  <td className="py-2.5 px-3 text-blue-600 font-semibold">Read Only</td>
                  <td className="py-2.5 px-3 text-amber-700 font-bold">CSE Dept Only</td>
                  <td className="py-2.5 px-3 text-slate-300">✗</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-bold text-rose-600">Administrator</td>
                  <td className="py-2.5 px-3">Er. Vikramaditya</td>
                  <td className="py-2.5 px-3 text-emerald-600 font-bold">✓ Full</td>
                  <td className="py-2.5 px-3 text-emerald-600 font-bold">✓ Full</td>
                  <td className="py-2.5 px-3 text-emerald-600 font-bold">✓ Full</td>
                  <td className="py-2.5 px-3 text-slate-700 font-bold">Universal</td>
                  <td className="py-2.5 px-3 text-rose-600 font-bold">✓ SuperAdmin</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Department Add/Edit Modal */}
      <Modal
        isOpen={isDeptModalOpen}
        onClose={() => setIsDeptModalOpen(false)}
        title={editingDept ? 'Edit Academic Department' : 'Add New Department'}
        subtitle="Manage college department codes, HOD designations, and capacity"
      >
        <form onSubmit={handleSaveDept} className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Department Code *</label>
            <input
              type="text"
              required
              placeholder="e.g. AI-DS"
              value={deptForm.code}
              onChange={e => setDeptForm({ ...deptForm, code: e.target.value.toUpperCase() })}
              className="w-full px-3 py-2 border border-slate-300 rounded-xl font-mono focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Department Full Name *</label>
            <input
              type="text"
              required
              placeholder="e.g. Artificial Intelligence & Data Science"
              value={deptForm.name}
              onChange={e => setDeptForm({ ...deptForm, name: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">HOD Full Name</label>
            <input
              type="text"
              placeholder="e.g. Dr. K. Venugopal"
              value={deptForm.hodName}
              onChange={e => setDeptForm({ ...deptForm, hodName: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">HOD Official Email</label>
            <input
              type="email"
              placeholder="e.g. hod.aids@apextech.edu.in"
              value={deptForm.hodEmail}
              onChange={e => setDeptForm({ ...deptForm, hodEmail: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Total Sanctioned Seats</label>
            <input
              type="number"
              value={deptForm.totalSeats}
              onChange={e => setDeptForm({ ...deptForm, totalSeats: Number(e.target.value) })}
              className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsDeptModalOpen(false)}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-xs"
            >
              Save Department
            </button>
          </div>
        </form>
      </Modal>

      {/* Programme Add/Edit Modal */}
      <Modal
        isOpen={isProgModalOpen}
        onClose={() => setIsProgModalOpen(false)}
        title={editingProg ? 'Edit Degree Programme' : 'Add New Programme'}
      >
        <form onSubmit={handleSaveProg} className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Academic Department</label>
            <select
              value={progForm.departmentId}
              onChange={e => setProgForm({ ...progForm, departmentId: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
            >
              {departments.map(d => (
                <option key={d.id} value={d.id}>{d.name} ({d.code})</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Programme Code *</label>
            <input
              type="text"
              required
              placeholder="e.g. BTECH-AIDS"
              value={progForm.code}
              onChange={e => setProgForm({ ...progForm, code: e.target.value.toUpperCase() })}
              className="w-full px-3 py-2 border border-slate-300 rounded-xl font-mono focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Programme Full Name *</label>
            <input
              type="text"
              required
              placeholder="e.g. B.Tech in Artificial Intelligence & Data Science"
              value={progForm.name}
              onChange={e => setProgForm({ ...progForm, name: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Duration (Years)</label>
              <input
                type="number"
                value={progForm.durationYears}
                onChange={e => setProgForm({ ...progForm, durationYears: Number(e.target.value) })}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Total Seats</label>
              <input
                type="number"
                value={progForm.totalSeats}
                onChange={e => setProgForm({ ...progForm, totalSeats: Number(e.target.value) })}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsProgModalOpen(false)}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-xs"
            >
              Save Programme
            </button>
          </div>
        </form>
      </Modal>

      {/* Academic Year Modal */}
      <Modal
        isOpen={isAyModalOpen}
        onClose={() => setIsAyModalOpen(false)}
        title="Add Academic Year Session"
      >
        <form onSubmit={handleSaveAy} className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Session Year Label *</label>
            <input
              type="text"
              required
              placeholder="e.g. 2027-2028"
              value={ayForm.year}
              onChange={e => setAyForm({ ...ayForm, year: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden font-bold"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsAyModalOpen(false)}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-xs"
            >
              Add Session
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

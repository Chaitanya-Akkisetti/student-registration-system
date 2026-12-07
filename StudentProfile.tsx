import React, { useState } from 'react';
import { User, BookOpen, Save, CheckCircle2, AlertCircle, ArrowLeft } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface StudentProfileProps {
  setActiveView: (view: string) => void;
}

export const StudentProfile: React.FC<StudentProfileProps> = ({ setActiveView }) => {
  const { currentUser, applications, updateApplication } = useApp();
  const currentApp = applications.find(a => a.studentId === currentUser.id) || applications[0];

  const [isEditing, setIsEditing] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  // Local state for personal details
  const [personal, setPersonal] = useState(currentApp ? currentApp.personalDetails : {
    fullName: currentUser.name,
    dob: '2008-04-12',
    gender: 'Male' as const,
    email: currentUser.email,
    mobile: '+91 98450 12345',
    parentName: 'Ramesh Sharma',
    parentRelation: 'Father',
    parentContact: '+91 98450 67891',
    address: 'Flat 402, Royal Palms Residency, Bannerghatta Road',
    city: 'Bengaluru',
    state: 'Karnataka',
    pincode: '560076',
    category: 'General' as const,
    bloodGroup: 'O+'
  });

  // Local state for academic details
  const [academic, setAcademic] = useState(currentApp ? currentApp.academicDetails : {
    previousQualification: 'Senior Secondary (12th Standard)',
    previousInstitution: 'Delhi Public School, Bangalore South',
    boardOrUniversity: 'CBSE Board',
    passingYear: '2026',
    totalMarks: 500,
    obtainedMarks: 468,
    percentage: 93.6,
    hallTicketNumber: 'CBSE-2026-1184920'
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentApp) {
      updateApplication(currentApp.id, {
        personalDetails: personal,
        academicDetails: academic
      });
    }
    setIsEditing(false);
    setSuccessMessage('Student Profile information updated and saved successfully!');
    setTimeout(() => setSuccessMessage(''), 4000);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <button
            onClick={() => setActiveView('student-dashboard')}
            className="text-xs font-semibold text-slate-500 hover:text-slate-900 flex items-center gap-1.5 mb-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Dashboard
          </button>
          <h1 className="text-2xl font-bold text-slate-900">Student Profile Management</h1>
          <p className="text-xs text-slate-500">
            View and manage your personal demographics and previous academic records.
          </p>
        </div>

        <div>
          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-xs transition-colors"
            >
              Edit Profile Details
            </button>
          ) : (
            <button
              onClick={() => setIsEditing(false)}
              className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-bold rounded-xl transition-colors"
            >
              Cancel Editing
            </button>
          )}
        </div>
      </div>

      {successMessage && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
          <span>{successMessage}</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        {/* Personal Details Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <User className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900">1. Personal Information</h2>
              <p className="text-[11px] text-slate-500">Official student identity details</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Full Legal Name *</label>
              <input
                type="text"
                disabled={!isEditing}
                value={personal.fullName}
                onChange={e => setPersonal({ ...personal, fullName: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl disabled:bg-slate-50 disabled:text-slate-600 focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Date of Birth *</label>
              <input
                type="date"
                disabled={!isEditing}
                value={personal.dob}
                onChange={e => setPersonal({ ...personal, dob: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl disabled:bg-slate-50 disabled:text-slate-600 focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Gender *</label>
              <select
                disabled={!isEditing}
                value={personal.gender}
                onChange={e => setPersonal({ ...personal, gender: e.target.value as any })}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl disabled:bg-slate-50 disabled:text-slate-600 focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address *</label>
              <input
                type="email"
                disabled={!isEditing}
                value={personal.email}
                onChange={e => setPersonal({ ...personal, email: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl disabled:bg-slate-50 disabled:text-slate-600 focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Mobile Number *</label>
              <input
                type="text"
                disabled={!isEditing}
                value={personal.mobile}
                onChange={e => setPersonal({ ...personal, mobile: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl disabled:bg-slate-50 disabled:text-slate-600 focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Blood Group</label>
              <input
                type="text"
                disabled={!isEditing}
                value={personal.bloodGroup || 'O+'}
                onChange={e => setPersonal({ ...personal, bloodGroup: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl disabled:bg-slate-50 disabled:text-slate-600 focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Parent / Guardian Name *</label>
              <input
                type="text"
                disabled={!isEditing}
                value={personal.parentName}
                onChange={e => setPersonal({ ...personal, parentName: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl disabled:bg-slate-50 disabled:text-slate-600 focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Parent Contact Number *</label>
              <input
                type="text"
                disabled={!isEditing}
                value={personal.parentContact}
                onChange={e => setPersonal({ ...personal, parentContact: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl disabled:bg-slate-50 disabled:text-slate-600 focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Admission Category *</label>
              <select
                disabled={!isEditing}
                value={personal.category}
                onChange={e => setPersonal({ ...personal, category: e.target.value as any })}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl disabled:bg-slate-50 disabled:text-slate-600 focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
              >
                <option value="General">General (Unreserved)</option>
                <option value="OBC">OBC (Other Backward Classes)</option>
                <option value="SC">SC (Scheduled Caste)</option>
                <option value="ST">ST (Scheduled Tribe)</option>
                <option value="EWS">EWS (Economically Weaker Section)</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">Residential Address *</label>
              <input
                type="text"
                disabled={!isEditing}
                value={personal.address}
                onChange={e => setPersonal({ ...personal, address: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl disabled:bg-slate-50 disabled:text-slate-600 focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">City *</label>
              <input
                type="text"
                disabled={!isEditing}
                value={personal.city}
                onChange={e => setPersonal({ ...personal, city: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl disabled:bg-slate-50 disabled:text-slate-600 focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">State *</label>
              <input
                type="text"
                disabled={!isEditing}
                value={personal.state}
                onChange={e => setPersonal({ ...personal, state: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl disabled:bg-slate-50 disabled:text-slate-600 focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Postal PIN Code *</label>
              <input
                type="text"
                disabled={!isEditing}
                value={personal.pincode}
                onChange={e => setPersonal({ ...personal, pincode: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl disabled:bg-slate-50 disabled:text-slate-600 focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
              />
            </div>
          </div>
        </div>

        {/* Academic Details Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900">2. Academic Information</h2>
              <p className="text-[11px] text-slate-500">Qualifying examination history and score records</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Previous Qualification *</label>
              <input
                type="text"
                disabled={!isEditing}
                value={academic.previousQualification}
                onChange={e => setAcademic({ ...academic, previousQualification: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl disabled:bg-slate-50 disabled:text-slate-600 focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Previous Institution *</label>
              <input
                type="text"
                disabled={!isEditing}
                value={academic.previousInstitution}
                onChange={e => setAcademic({ ...academic, previousInstitution: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl disabled:bg-slate-50 disabled:text-slate-600 focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Board or University *</label>
              <input
                type="text"
                disabled={!isEditing}
                value={academic.boardOrUniversity}
                onChange={e => setAcademic({ ...academic, boardOrUniversity: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl disabled:bg-slate-50 disabled:text-slate-600 focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Passing Year *</label>
              <input
                type="text"
                disabled={!isEditing}
                value={academic.passingYear}
                onChange={e => setAcademic({ ...academic, passingYear: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl disabled:bg-slate-50 disabled:text-slate-600 focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Hall Ticket / Roll Number *</label>
              <input
                type="text"
                disabled={!isEditing}
                value={academic.hallTicketNumber}
                onChange={e => setAcademic({ ...academic, hallTicketNumber: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl disabled:bg-slate-50 disabled:text-slate-600 focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Total Marks *</label>
              <input
                type="number"
                disabled={!isEditing}
                value={academic.totalMarks}
                onChange={e => {
                  const tot = Number(e.target.value);
                  setAcademic({
                    ...academic,
                    totalMarks: tot,
                    percentage: tot > 0 ? Number(((academic.obtainedMarks / tot) * 100).toFixed(2)) : 0
                  });
                }}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl disabled:bg-slate-50 disabled:text-slate-600 focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Obtained Marks *</label>
              <input
                type="number"
                disabled={!isEditing}
                value={academic.obtainedMarks}
                onChange={e => {
                  const obt = Number(e.target.value);
                  setAcademic({
                    ...academic,
                    obtainedMarks: obt,
                    percentage: academic.totalMarks > 0 ? Number(((obt / academic.totalMarks) * 100).toFixed(2)) : 0
                  });
                }}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl disabled:bg-slate-50 disabled:text-slate-600 focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Percentage (%) *</label>
              <input
                type="number"
                disabled
                value={academic.percentage}
                className="w-full px-3 py-2 text-xs bg-slate-100 font-bold text-slate-900 border border-slate-300 rounded-xl"
              />
            </div>
          </div>
        </div>

        {isEditing && (
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              Save Profile Changes
            </button>
          </div>
        )}
      </form>
    </div>
  );
};

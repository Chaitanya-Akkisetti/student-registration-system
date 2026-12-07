import React, { useState } from 'react';
import { 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  FileText, 
  Eye, 
  User, 
  BookOpen, 
  GraduationCap, 
  ShieldCheck, 
  Clock 
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Modal } from '../../components/common/Modal';
import { StudentApplication, UploadedDocument, DocumentVerificationStatus } from '../../types';

interface ApplicationReviewModalProps {
  application: StudentApplication | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ApplicationReviewModal: React.FC<ApplicationReviewModalProps> = ({
  application,
  isOpen,
  onClose
}) => {
  const { approveApplication, rejectApplication, requestCorrection, verifyDocument } = useApp();

  const [activeTab, setActiveTab] = useState<'details' | 'documents' | 'history'>('details');

  // Action dialog states
  const [showApproveConfirm, setShowApproveConfirm] = useState(false);
  const [approveRemarks, setApproveRemarks] = useState('All credentials verified. Admission approved.');

  const [showRejectDialog, setShowRejectDialog] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');

  const [showCorrectionDialog, setShowCorrectionDialog] = useState(false);
  const [correctionRemarks, setCorrectionRemarks] = useState('');

  const [previewDoc, setPreviewDoc] = useState<UploadedDocument | null>(null);

  if (!application) return null;

  const handleApprove = () => {
    approveApplication(application.id, approveRemarks);
    setShowApproveConfirm(false);
    onClose();
  };

  const handleReject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rejectionReason.trim()) {
      alert('Please specify a rejection reason for institutional compliance.');
      return;
    }
    rejectApplication(application.id, rejectionReason, rejectionReason);
    setShowRejectDialog(false);
    onClose();
  };

  const handleCorrection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!correctionRemarks.trim()) {
      alert('Please enter specific remarks indicating what the student needs to correct.');
      return;
    }
    requestCorrection(application.id, correctionRemarks);
    setShowCorrectionDialog(false);
    onClose();
  };

  return (
    <>
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        title={`Review Application: ${application.applicationNumber}`}
        subtitle={`Candidate: ${application.personalDetails.fullName} • ${application.programmeSelection.programmeName}`}
        maxWidth="4xl"
      >
        <div className="space-y-6 text-xs">
          {/* Top Status & Fast Action Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-200">
            <div className="flex items-center gap-3">
              <span className="font-bold text-slate-700">Current Status:</span>
              <StatusBadge status={application.status} size="lg" />
            </div>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowCorrectionDialog(true)}
                className="px-3 py-1.5 bg-orange-50 hover:bg-orange-100 text-orange-700 font-bold border border-orange-200 rounded-xl transition-colors flex items-center gap-1.5"
              >
                <AlertTriangle className="w-3.5 h-3.5 text-orange-600" />
                Request Correction
              </button>

              <button
                type="button"
                onClick={() => setShowRejectDialog(true)}
                className="px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold border border-rose-200 rounded-xl transition-colors flex items-center gap-1.5"
              >
                <XCircle className="w-3.5 h-3.5 text-rose-600" />
                Reject
              </button>

              <button
                type="button"
                onClick={() => setShowApproveConfirm(true)}
                className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-xs transition-colors flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                Approve Application
              </button>
            </div>
          </div>

          {/* Sub Navigation Tabs */}
          <div className="flex border-b border-slate-200">
            <button
              onClick={() => setActiveTab('details')}
              className={`py-2 px-4 font-bold border-b-2 transition-colors ${
                activeTab === 'details'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              Candidate & Academic Details
            </button>
            <button
              onClick={() => setActiveTab('documents')}
              className={`py-2 px-4 font-bold border-b-2 transition-colors flex items-center gap-1.5 ${
                activeTab === 'documents'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <span>Uploaded Certificates</span>
              <span className="px-1.5 py-0.2 bg-blue-100 text-blue-800 rounded-full text-[10px]">
                {application.documents.length}
              </span>
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`py-2 px-4 font-bold border-b-2 transition-colors ${
                activeTab === 'history'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              Audit Trail ({application.auditTrail.length})
            </button>
          </div>

          {/* TAB 1: DETAILS */}
          {activeTab === 'details' && (
            <div className="space-y-4">
              {/* Personal Details Grid */}
              <div className="p-4 bg-white rounded-2xl border border-slate-200 space-y-3">
                <h4 className="font-bold text-slate-900 flex items-center gap-2">
                  <User className="w-4 h-4 text-blue-600" />
                  Personal Information
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-slate-700">
                  <div>Full Name: <strong>{application.personalDetails.fullName}</strong></div>
                  <div>DOB: <strong>{application.personalDetails.dob}</strong></div>
                  <div>Gender: <strong>{application.personalDetails.gender}</strong></div>
                  <div>Email: <strong>{application.personalDetails.email}</strong></div>
                  <div>Mobile: <strong>{application.personalDetails.mobile}</strong></div>
                  <div>Category: <strong>{application.personalDetails.category}</strong></div>
                  <div>Guardian: <strong>{application.personalDetails.parentName}</strong></div>
                  <div>Guardian Phone: <strong>{application.personalDetails.parentContact}</strong></div>
                  <div className="col-span-2 sm:col-span-3">
                    Address: <strong>{application.personalDetails.address}, {application.personalDetails.city}, {application.personalDetails.state} - {application.personalDetails.pincode}</strong>
                  </div>
                </div>
              </div>

              {/* Academic Details Grid */}
              <div className="p-4 bg-white rounded-2xl border border-slate-200 space-y-3">
                <h4 className="font-bold text-slate-900 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-emerald-600" />
                  Academic Qualifications
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-slate-700">
                  <div>Qualifying Exam: <strong>{application.academicDetails.previousQualification}</strong></div>
                  <div>Previous Institution: <strong>{application.academicDetails.previousInstitution}</strong></div>
                  <div>Board / University: <strong>{application.academicDetails.boardOrUniversity}</strong></div>
                  <div>Passing Year: <strong>{application.academicDetails.passingYear}</strong></div>
                  <div>Hall Ticket No: <strong>{application.academicDetails.hallTicketNumber}</strong></div>
                  <div>Score: <strong>{application.academicDetails.obtainedMarks} / {application.academicDetails.totalMarks}</strong></div>
                  <div className="col-span-2">
                    Aggregate Percentage: <strong className="text-base text-blue-600">{application.academicDetails.percentage}%</strong>
                  </div>
                </div>
              </div>

              {/* Programme Applied */}
              <div className="p-4 bg-white rounded-2xl border border-slate-200 space-y-3">
                <h4 className="font-bold text-slate-900 flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-purple-600" />
                  Requested Course & Department
                </h4>
                <div className="grid grid-cols-2 gap-3 text-slate-700">
                  <div>Department: <strong>{application.programmeSelection.departmentName}</strong></div>
                  <div>Programme: <strong>{application.programmeSelection.programmeName}</strong></div>
                  <div>Specialization: <strong>{application.programmeSelection.courseName}</strong></div>
                  <div>Semester: <strong>{application.programmeSelection.semester}</strong></div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: DOCUMENTS VERIFICATION */}
          {activeTab === 'documents' && (
            <div className="space-y-3">
              <p className="text-slate-500">
                Inspect each uploaded document. Mark individual certificates as Verified or request re-upload.
              </p>

              <div className="space-y-2">
                {application.documents.map(doc => (
                  <div key={doc.id} className="p-3 bg-white border border-slate-200 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="font-bold text-slate-800">{doc.name}</p>
                        <p className="text-[11px] text-slate-500">{doc.type} • {doc.size} • Uploaded {doc.uploadDate}</p>
                        {doc.remarks && <p className="text-[10px] text-orange-600">Note: {doc.remarks}</p>}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-center">
                      <StatusBadge status={doc.status} size="sm" />
                      <button
                        onClick={() => setPreviewDoc(doc)}
                        className="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="View Document"
                      >
                        <Eye className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => verifyDocument(application.id, doc.id, 'Verified')}
                        className="px-2 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-lg text-[11px] font-bold hover:bg-emerald-100 transition-colors"
                      >
                        Verify
                      </button>

                      <button
                        onClick={() => {
                          const rem = prompt('Enter correction note for this document:', 'Blurry scan / re-upload required');
                          if (rem) verifyDocument(application.id, doc.id, 'Re-upload Required', rem);
                        }}
                        className="px-2 py-1 bg-orange-50 text-orange-700 border border-orange-200 rounded-lg text-[11px] font-bold hover:bg-orange-100 transition-colors"
                      >
                        Flag Correction
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: AUDIT HISTORY */}
          {activeTab === 'history' && (
            <div className="space-y-2">
              {application.auditTrail.map(trail => (
                <div key={trail.id} className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex justify-between items-start">
                  <div>
                    <span className="font-bold text-slate-800">{trail.action}</span>
                    <span className="text-slate-500 ml-2">by {trail.actor} ({trail.role})</span>
                    {trail.remarks && (
                      <p className="text-slate-600 mt-1 italic">"{trail.remarks}"</p>
                    )}
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono">{trail.timestamp}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </Modal>

      {/* Approve Confirmation Dialog */}
      {showApproveConfirm && (
        <Modal
          isOpen={showApproveConfirm}
          onClose={() => setShowApproveConfirm(false)}
          title="Confirm Application Approval"
          maxWidth="sm"
        >
          <div className="space-y-4 text-xs">
            <p className="text-slate-600">
              Are you sure you want to approve application <strong>{application.applicationNumber}</strong> for candidate <strong>{application.personalDetails.fullName}</strong>?
            </p>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Approval Remarks</label>
              <input
                type="text"
                value={approveRemarks}
                onChange={e => setApproveRemarks(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setShowApproveConfirm(false)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl"
              >
                Cancel
              </button>
              <button
                onClick={handleApprove}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-xs"
              >
                Confirm Approval
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* Reject Dialog */}
      {showRejectDialog && (
        <Modal
          isOpen={showRejectDialog}
          onClose={() => setShowRejectDialog(false)}
          title="Reject Student Application"
          maxWidth="sm"
        >
          <form onSubmit={handleReject} className="space-y-4 text-xs">
            <p className="text-slate-600">
              Provide formal institutional reasoning for rejecting <strong>{application.applicationNumber}</strong>:
            </p>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Mandatory Rejection Reason *</label>
              <textarea
                rows={3}
                required
                value={rejectionReason}
                onChange={e => setRejectionReason(e.target.value)}
                placeholder="e.g. Does not meet minimum 60% PCM eligibility threshold as prescribed by AICTE."
                className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowRejectDialog(false)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl shadow-xs"
              >
                Reject Application
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* Request Correction Dialog */}
      {showCorrectionDialog && (
        <Modal
          isOpen={showCorrectionDialog}
          onClose={() => setShowCorrectionDialog(false)}
          title="Request Application Correction"
          maxWidth="sm"
        >
          <form onSubmit={handleCorrection} className="space-y-4 text-xs">
            <p className="text-slate-600">
              Specify the exact defects the student must rectify before this application can be reconsidered:
            </p>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Correction Remarks *</label>
              <textarea
                rows={3}
                required
                value={correctionRemarks}
                onChange={e => setCorrectionRemarks(e.target.value)}
                placeholder="e.g. Class 12th marksheet scan is blurry. Please upload high-resolution color copy with visible roll number."
                className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowCorrectionDialog(false)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-xl shadow-xs"
              >
                Send Correction Request
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* Document View Preview */}
      {previewDoc && (
        <Modal
          isOpen={!!previewDoc}
          onClose={() => setPreviewDoc(null)}
          title={`Document: ${previewDoc.name}`}
          maxWidth="md"
        >
          <div className="space-y-4 text-xs text-center">
            <div className="p-8 bg-slate-900 text-white rounded-2xl space-y-2">
              <FileText className="w-12 h-12 text-blue-400 mx-auto" />
              <p className="font-bold">{previewDoc.name}</p>
              <p className="text-slate-400">{previewDoc.type} • {previewDoc.size}</p>
            </div>
            <div className="flex justify-end">
              <button
                onClick={() => setPreviewDoc(null)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl"
              >
                Close
              </button>
            </div>
          </div>
        </Modal>
      )}
    </>
  );
};

import React, { useState } from 'react';
import { 
  UploadCloud, 
  FileText, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  Trash2, 
  RefreshCw, 
  Eye, 
  Download, 
  Plus,
  ShieldCheck
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Modal } from '../../components/common/Modal';
import { UploadedDocument } from '../../types';

interface DocumentManagementProps {
  setActiveView: (view: string) => void;
}

export const DocumentManagement: React.FC<DocumentManagementProps> = () => {
  const { currentUser, applications, uploadDocumentForApp, deleteDocumentForApp } = useApp();
  const currentApp = applications.find(a => a.studentId === currentUser.id) || applications[0];

  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [previewDoc, setPreviewDoc] = useState<UploadedDocument | null>(null);
  const [deleteDocTarget, setDeleteDocTarget] = useState<UploadedDocument | null>(null);

  // New doc form
  const [docType, setDocType] = useState('Marksheet');
  const [customName, setCustomName] = useState('');

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentApp) return;

    const randomSize = (Math.random() * 2 + 0.6).toFixed(1);
    const newDoc: UploadedDocument = {
      id: `doc_${Date.now()}`,
      name: customName.trim() ? `${customName.replace(/\s+/g, '_')}.pdf` : `${docType}_Scan.pdf`,
      type: docType,
      size: `${randomSize} MB`,
      uploadDate: new Date().toISOString().split('T')[0],
      status: 'Pending Verification'
    };

    uploadDocumentForApp(currentApp.id, newDoc);
    setIsUploadModalOpen(false);
    setCustomName('');
  };

  const handleConfirmDelete = () => {
    if (currentApp && deleteDocTarget) {
      deleteDocumentForApp(currentApp.id, deleteDocTarget.id);
      setDeleteDocTarget(null);
    }
  };

  const documents = currentApp?.documents || [];

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Document Management Portal</h1>
          <p className="text-xs text-slate-500">
            Upload, verify, replace, and audit required certificates for Application{' '}
            <strong className="text-blue-600 font-mono">{currentApp?.applicationNumber}</strong>
          </p>
        </div>

        <button
          onClick={() => setIsUploadModalOpen(true)}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-xs transition-colors flex items-center gap-1.5 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          Upload New Document
        </button>
      </div>

      {/* Guidelines Banner */}
      <div className="p-4 bg-blue-50 border border-blue-200 rounded-2xl flex items-start gap-3 text-xs text-blue-900">
        <ShieldCheck className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
        <div className="space-y-0.5">
          <p className="font-bold">Institutional Document Guidelines</p>
          <p className="text-blue-800 text-[11px] leading-relaxed">
            Please ensure all documents are scanned in color, properly oriented, and readable. Allowed formats: PDF, JPG, PNG (Max size: 5MB per document).
          </p>
        </div>
      </div>

      {/* Documents Table / Grid */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
            Uploaded Certificates ({documents.length})
          </h3>
          <span className="text-[11px] text-slate-400">Application: {currentApp?.applicationNumber}</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50/80 text-slate-600 font-semibold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Document Details</th>
                <th className="py-3 px-4">Type</th>
                <th className="py-3 px-4">Size</th>
                <th className="py-3 px-4">Upload Date</th>
                <th className="py-3 px-4">Verification Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {documents.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-400">
                    No documents uploaded yet. Click "Upload New Document" to add files.
                  </td>
                </tr>
              ) : (
                documents.map(doc => (
                  <tr key={doc.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                          <FileText className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">{doc.name}</p>
                          {doc.remarks && (
                            <p className="text-[10px] text-orange-600 italic mt-0.5">Note: {doc.remarks}</p>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 font-medium text-slate-600">{doc.type}</td>
                    <td className="py-3 px-4 font-mono text-slate-500">{doc.size}</td>
                    <td className="py-3 px-4 text-slate-500">{doc.uploadDate}</td>
                    <td className="py-3 px-4">
                      <StatusBadge status={doc.status} size="sm" />
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => setPreviewDoc(doc)}
                          title="Preview Document"
                          className="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => {
                            alert(`Simulating redownload of ${doc.name}`);
                          }}
                          title="Download Copy"
                          className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setDeleteDocTarget(doc)}
                          title="Delete Document"
                          className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Upload Document Modal */}
      <Modal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        title="Upload Student Document"
        subtitle="Attach mandatory academic marksheets or identification certificate"
      >
        <form onSubmit={handleUploadSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Document Category *</label>
            <select
              value={docType}
              onChange={e => setDocType(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
            >
              <option value="Marksheet">Class 12th / Qualifying Marksheet</option>
              <option value="ID Proof">Aadhaar Card / National ID Proof</option>
              <option value="Photograph">Passport-Size Photograph</option>
              <option value="Transfer Certificate">Transfer Certificate (TC) / Migration</option>
              <option value="Category Certificate">Caste / EWS / OBC Category Certificate</option>
              <option value="Entrance Exam Scorecard">State CET / JEE Rank Card</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Document Display Name (Optional)</label>
            <input
              type="text"
              placeholder="e.g. CBSE_12th_Original_Memo"
              value={customName}
              onChange={e => setCustomName(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
            />
          </div>

          <div className="p-6 bg-slate-50 border border-dashed border-slate-300 rounded-2xl text-center space-y-2">
            <UploadCloud className="w-8 h-8 text-blue-600 mx-auto" />
            <p className="font-semibold text-slate-800">Simulated File Attachment</p>
            <p className="text-[11px] text-slate-400">Files are simulated in demo mode with instant verification queue.</p>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsUploadModalOpen(false)}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-xs"
            >
              Upload Document
            </button>
          </div>
        </form>
      </Modal>

      {/* Document Preview Modal */}
      {previewDoc && (
        <Modal
          isOpen={!!previewDoc}
          onClose={() => setPreviewDoc(null)}
          title={`Document Preview: ${previewDoc.name}`}
          subtitle={`${previewDoc.type} • Status: ${previewDoc.status}`}
          maxWidth="2xl"
        >
          <div className="space-y-4 text-xs">
            <div className="bg-slate-900 text-white p-8 rounded-2xl border border-slate-800 text-center space-y-3">
              <FileText className="w-16 h-16 text-blue-400 mx-auto" />
              <div>
                <p className="font-bold text-base">{previewDoc.name}</p>
                <p className="text-slate-400 text-xs mt-0.5">{previewDoc.type} • File Size: {previewDoc.size}</p>
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full text-xs text-emerald-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Verified High-Resolution Digital Scan</span>
              </div>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl space-y-1">
              <p><strong>Uploaded On:</strong> {previewDoc.uploadDate}</p>
              <p><strong>Verification Status:</strong> {previewDoc.status}</p>
              {previewDoc.remarks && (
                <p className="text-orange-700"><strong>Staff Verification Remarks:</strong> {previewDoc.remarks}</p>
              )}
            </div>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setPreviewDoc(null)}
                className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold rounded-xl"
              >
                Close Preview
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* Delete Confirmation Modal */}
      {deleteDocTarget && (
        <Modal
          isOpen={!!deleteDocTarget}
          onClose={() => setDeleteDocTarget(null)}
          title="Confirm Document Deletion"
          maxWidth="sm"
        >
          <div className="space-y-4 text-xs text-slate-600">
            <p>
              Are you sure you want to delete <strong>{deleteDocTarget.name}</strong> from your application record?
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setDeleteDocTarget(null)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl shadow-xs"
              >
                Delete File
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

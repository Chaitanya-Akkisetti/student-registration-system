import React, { useState } from 'react';
import { 
  User, 
  BookOpen, 
  GraduationCap, 
  UploadCloud, 
  CheckSquare, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  FileText, 
  Trash2, 
  AlertCircle,
  Save,
  Printer,
  Sparkles
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { StudentApplication, UploadedDocument } from '../../types';

interface RegistrationFormProps {
  setActiveView: (view: string) => void;
  onApplicationCreated?: (appNum: string) => void;
}

export const RegistrationForm: React.FC<RegistrationFormProps> = ({ 
  setActiveView, 
  onApplicationCreated 
}) => {
  const { currentUser, departments, programmes, courses, settings, submitApplication } = useApp();

  const [currentStep, setCurrentStep] = useState<number>(1);
  const [declarationChecked, setDeclarationChecked] = useState(false);
  const [formErrors, setFormErrors] = useState<string[]>([]);
  const [submittedApp, setSubmittedApp] = useState<StudentApplication | null>(null);

  // Step 1: Personal Details
  const [personal, setPersonal] = useState({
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

  // Step 2: Academic Details
  const [academic, setAcademic] = useState({
    previousQualification: 'Senior Secondary (12th Standard)',
    previousInstitution: 'Delhi Public School, Bangalore South',
    boardOrUniversity: 'CBSE Board',
    passingYear: '2026',
    totalMarks: 500,
    obtainedMarks: 468,
    percentage: 93.6,
    hallTicketNumber: 'CBSE-2026-1184920'
  });

  // Step 3: Programme Selection (Cascading)
  const defaultDeptId = departments[0]?.id || 'dept_cse';
  const defaultProg = programmes.find(p => p.departmentId === defaultDeptId) || programmes[0];
  const defaultCourse = courses.find(c => c.programmeId === defaultProg?.id) || courses[0];

  const [programme, setProgramme] = useState({
    departmentId: defaultDeptId,
    departmentName: departments[0]?.name || '',
    programmeId: defaultProg?.id || '',
    programmeName: defaultProg?.name || '',
    courseId: defaultCourse?.id || '',
    courseName: defaultCourse?.name || '',
    semester: '1st Semester',
    academicYear: settings.academicYear
  });

  // Step 4: Documents List
  const [documents, setDocuments] = useState<UploadedDocument[]>([
    {
      id: 'doc_init_1',
      name: 'Class_12_Marksheet_Scanned.pdf',
      type: 'Previous Academic Certificate',
      size: '1.4 MB',
      uploadDate: new Date().toISOString().split('T')[0],
      status: 'Pending Verification'
    },
    {
      id: 'doc_init_2',
      name: 'Aadhaar_National_Identity.pdf',
      type: 'Identity Proof',
      size: '780 KB',
      uploadDate: new Date().toISOString().split('T')[0],
      status: 'Pending Verification'
    },
    {
      id: 'doc_init_3',
      name: 'Passport_Size_Photo.jpg',
      type: 'Passport-size Photograph',
      size: '320 KB',
      uploadDate: new Date().toISOString().split('T')[0],
      status: 'Pending Verification'
    }
  ]);

  // Handle cascading programme dropdowns
  const handleDepartmentChange = (deptId: string) => {
    const dept = departments.find(d => d.id === deptId);
    const availableProgs = programmes.filter(p => p.departmentId === deptId);
    const firstProg = availableProgs[0] || programmes[0];
    const availableCourses = courses.filter(c => c.programmeId === firstProg?.id);
    const firstCourse = availableCourses[0] || courses[0];

    setProgramme({
      ...programme,
      departmentId: deptId,
      departmentName: dept?.name || '',
      programmeId: firstProg?.id || '',
      programmeName: firstProg?.name || '',
      courseId: firstCourse?.id || '',
      courseName: firstCourse?.name || ''
    });
  };

  const handleProgrammeChange = (progId: string) => {
    const prog = programmes.find(p => p.id === progId);
    const availableCourses = courses.filter(c => c.programmeId === progId);
    const firstCourse = availableCourses[0] || courses[0];

    setProgramme({
      ...programme,
      programmeId: progId,
      programmeName: prog?.name || '',
      courseId: firstCourse?.id || '',
      courseName: firstCourse?.name || ''
    });
  };

  const handleCourseChange = (courseId: string) => {
    const crs = courses.find(c => c.id === courseId);
    setProgramme({
      ...programme,
      courseId,
      courseName: crs?.name || ''
    });
  };

  // Step Validation
  const validateStep = (step: number): boolean => {
    const errors: string[] = [];

    if (step === 1) {
      if (!personal.fullName.trim()) errors.push('Full Name is required.');
      if (!personal.email.trim()) errors.push('Email is required.');
      if (!personal.mobile.trim()) errors.push('Mobile number is required.');
      if (!personal.parentName.trim()) errors.push('Parent/Guardian name is required.');
      if (!personal.address.trim()) errors.push('Address is required.');
    } else if (step === 2) {
      if (!academic.previousQualification.trim()) errors.push('Previous Qualification is required.');
      if (!academic.previousInstitution.trim()) errors.push('Previous Institution is required.');
      if (!academic.boardOrUniversity.trim()) errors.push('Board or University is required.');
      if (!academic.hallTicketNumber.trim()) errors.push('Hall Ticket Number is required.');
      if (academic.totalMarks <= 0) errors.push('Total marks must be greater than 0.');
    } else if (step === 3) {
      if (!programme.departmentId) errors.push('Please select an Academic Department.');
      if (!programme.programmeId) errors.push('Please select a Degree Programme.');
      if (!programme.courseId) errors.push('Please select a Course Specialization.');
    } else if (step === 4) {
      if (documents.length === 0) {
        errors.push('Please attach at least one mandatory certificate.');
      }
    }

    setFormErrors(errors);
    return errors.length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setFormErrors([]);
      setCurrentStep(prev => Math.min(prev + 1, 5));
    }
  };

  const handleBack = () => {
    setFormErrors([]);
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  // Simulated Document Add
  const handleAddSampleDoc = (docType: string) => {
    const randomSize = (Math.random() * 2 + 0.5).toFixed(1);
    const newDoc: UploadedDocument = {
      id: `doc_${Date.now()}`,
      name: `${docType.replace(/\s+/g, '_')}_Document.pdf`,
      type: docType,
      size: `${randomSize} MB`,
      uploadDate: new Date().toISOString().split('T')[0],
      status: 'Pending Verification'
    };
    setDocuments(prev => [...prev, newDoc]);
  };

  const handleDeleteDoc = (id: string) => {
    setDocuments(prev => prev.filter(d => d.id !== id));
  };

  // Final Submit or Draft Save
  const handleFinalSubmit = (isDraft: boolean = false) => {
    if (!isDraft && !declarationChecked) {
      setFormErrors(['You must agree to the applicant declaration before submitting.']);
      return;
    }

    const created = submitApplication({
      personalDetails: personal,
      academicDetails: academic,
      programmeSelection: programme,
      documents
    }, isDraft);

    setSubmittedApp(created);
    if (onApplicationCreated) {
      onApplicationCreated(created.applicationNumber);
    }
  };

  // Acknowledgement Success Screen
  if (submittedApp) {
    return (
      <div className="max-w-3xl mx-auto space-y-6 py-8">
        <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-xl text-center space-y-5">
          <div className="w-16 h-16 bg-emerald-100 rounded-3xl mx-auto flex items-center justify-center text-emerald-600">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div className="space-y-1">
            <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">
              Application Acknowledged
            </span>
            <h1 className="text-2xl font-extrabold text-slate-900">
              Registration Application Submitted Successfully!
            </h1>
            <p className="text-xs text-slate-500 max-w-lg mx-auto">
              Your application has been logged into the Apex Institute admission database and queued for document verification.
            </p>
          </div>

          <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200/90 max-w-md mx-auto space-y-3 text-left">
            <div className="flex justify-between items-center pb-2 border-b border-slate-200">
              <span className="text-xs text-slate-500 font-semibold">Application Reference No:</span>
              <span className="text-sm font-mono font-extrabold text-blue-600">
                {submittedApp.applicationNumber}
              </span>
            </div>
            <div className="flex justify-between items-center text-xs text-slate-700">
              <span>Candidate Name:</span>
              <span className="font-bold">{submittedApp.personalDetails.fullName}</span>
            </div>
            <div className="flex justify-between items-center text-xs text-slate-700">
              <span>Programme:</span>
              <span className="font-bold">{submittedApp.programmeSelection.programmeName}</span>
            </div>
            <div className="flex justify-between items-center text-xs text-slate-700">
              <span>Academic Year:</span>
              <span className="font-bold">{submittedApp.programmeSelection.academicYear}</span>
            </div>
            <div className="flex justify-between items-center text-xs text-slate-700">
              <span>Status:</span>
              <span className="font-bold text-amber-600">Submitted / Pending Review</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
            <button
              onClick={() => setActiveView('tracking')}
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center gap-2"
            >
              Track Application Progress
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => window.print()}
              className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl transition-colors flex items-center gap-2"
            >
              <Printer className="w-4 h-4" />
              Print Receipt
            </button>
            <button
              onClick={() => setActiveView('student-dashboard')}
              className="px-4 py-2.5 text-xs text-slate-500 hover:text-slate-900"
            >
              Return to Student Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  const stepsList = [
    { num: 1, label: 'Personal', icon: <User className="w-4 h-4" /> },
    { num: 2, label: 'Academic', icon: <BookOpen className="w-4 h-4" /> },
    { num: 3, label: 'Programme', icon: <GraduationCap className="w-4 h-4" /> },
    { num: 4, label: 'Documents', icon: <UploadCloud className="w-4 h-4" /> },
    { num: 5, label: 'Review & Submit', icon: <CheckSquare className="w-4 h-4" /> }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      {/* Title */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Student Course Registration Form</h1>
        <p className="text-xs text-slate-500">
          Academic Session {settings.academicYear} • Complete all 5 sections to register.
        </p>
      </div>

      {/* Multi-Step Stepper Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
        <div className="grid grid-cols-5 gap-2">
          {stepsList.map(st => {
            const isCompleted = currentStep > st.num;
            const isCurrent = currentStep === st.num;

            return (
              <button
                key={st.num}
                type="button"
                onClick={() => {
                  if (st.num < currentStep) setCurrentStep(st.num);
                }}
                className={`flex flex-col sm:flex-row items-center gap-2 p-2 rounded-xl text-left transition-all ${
                  isCurrent
                    ? 'bg-blue-50 border border-blue-200 text-blue-700'
                    : isCompleted
                    ? 'bg-slate-50 text-emerald-700 cursor-pointer'
                    : 'text-slate-400 opacity-70 cursor-not-allowed'
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 text-xs font-bold ${
                    isCurrent
                      ? 'bg-blue-600 text-white'
                      : isCompleted
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : st.num}
                </div>
                <div className="hidden sm:block">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Step {st.num}</p>
                  <p className="text-xs font-semibold truncate text-slate-900">{st.label}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Error banner */}
      {formErrors.length > 0 && (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs space-y-1">
          <div className="font-bold flex items-center gap-1.5">
            <AlertCircle className="w-4 h-4 text-rose-600" />
            Please fix the following validation items:
          </div>
          <ul className="list-disc list-inside space-y-0.5 text-[11px] pl-2">
            {formErrors.map((err, i) => (
              <li key={i}>{err}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Step Contents */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        {/* STEP 1: Personal Details */}
        {currentStep === 1 && (
          <div className="space-y-4">
            <div className="pb-3 border-b border-slate-100">
              <h2 className="text-base font-bold text-slate-900">Step 1: Personal Details</h2>
              <p className="text-xs text-slate-500">Provide personal identity and residential information.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Full Legal Name *</label>
                <input
                  type="text"
                  required
                  value={personal.fullName}
                  onChange={e => setPersonal({ ...personal, fullName: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Date of Birth *</label>
                <input
                  type="date"
                  required
                  value={personal.dob}
                  onChange={e => setPersonal({ ...personal, dob: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Gender *</label>
                <select
                  value={personal.gender}
                  onChange={e => setPersonal({ ...personal, gender: e.target.value as any })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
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
                  required
                  value={personal.email}
                  onChange={e => setPersonal({ ...personal, email: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Mobile Number *</label>
                <input
                  type="tel"
                  required
                  value={personal.mobile}
                  onChange={e => setPersonal({ ...personal, mobile: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Admission Category *</label>
                <select
                  value={personal.category}
                  onChange={e => setPersonal({ ...personal, category: e.target.value as any })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                >
                  <option value="General">General (Unreserved)</option>
                  <option value="OBC">OBC (Other Backward Classes)</option>
                  <option value="SC">SC (Scheduled Caste)</option>
                  <option value="ST">ST (Scheduled Tribe)</option>
                  <option value="EWS">EWS</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Parent/Guardian Name *</label>
                <input
                  type="text"
                  required
                  value={personal.parentName}
                  onChange={e => setPersonal({ ...personal, parentName: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Parent Relationship *</label>
                <input
                  type="text"
                  required
                  value={personal.parentRelation}
                  onChange={e => setPersonal({ ...personal, parentRelation: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Parent Mobile Contact *</label>
                <input
                  type="tel"
                  required
                  value={personal.parentContact}
                  onChange={e => setPersonal({ ...personal, parentContact: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">Residential Address *</label>
                <input
                  type="text"
                  required
                  value={personal.address}
                  onChange={e => setPersonal({ ...personal, address: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">City *</label>
                <input
                  type="text"
                  required
                  value={personal.city}
                  onChange={e => setPersonal({ ...personal, city: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">State *</label>
                <input
                  type="text"
                  required
                  value={personal.state}
                  onChange={e => setPersonal({ ...personal, state: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Postal PIN Code *</label>
                <input
                  type="text"
                  required
                  value={personal.pincode}
                  onChange={e => setPersonal({ ...personal, pincode: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: Academic Details */}
        {currentStep === 2 && (
          <div className="space-y-4">
            <div className="pb-3 border-b border-slate-100">
              <h2 className="text-base font-bold text-slate-900">Step 2: Academic Details</h2>
              <p className="text-xs text-slate-500">Enter previous qualifying school or college scores.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Previous Qualification *</label>
                <input
                  type="text"
                  required
                  value={academic.previousQualification}
                  onChange={e => setAcademic({ ...academic, previousQualification: e.target.value })}
                  placeholder="e.g. Senior Secondary (12th)"
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Previous Institution *</label>
                <input
                  type="text"
                  required
                  value={academic.previousInstitution}
                  onChange={e => setAcademic({ ...academic, previousInstitution: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Board / University *</label>
                <input
                  type="text"
                  required
                  value={academic.boardOrUniversity}
                  onChange={e => setAcademic({ ...academic, boardOrUniversity: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Passing Year *</label>
                <input
                  type="text"
                  required
                  value={academic.passingYear}
                  onChange={e => setAcademic({ ...academic, passingYear: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Hall Ticket Number *</label>
                <input
                  type="text"
                  required
                  value={academic.hallTicketNumber}
                  onChange={e => setAcademic({ ...academic, hallTicketNumber: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Total Marks *</label>
                <input
                  type="number"
                  required
                  value={academic.totalMarks}
                  onChange={e => {
                    const tot = Number(e.target.value);
                    setAcademic({
                      ...academic,
                      totalMarks: tot,
                      percentage: tot > 0 ? Number(((academic.obtainedMarks / tot) * 100).toFixed(2)) : 0
                    });
                  }}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Obtained Marks *</label>
                <input
                  type="number"
                  required
                  value={academic.obtainedMarks}
                  onChange={e => {
                    const obt = Number(e.target.value);
                    setAcademic({
                      ...academic,
                      obtainedMarks: obt,
                      percentage: academic.totalMarks > 0 ? Number(((obt / academic.totalMarks) * 100).toFixed(2)) : 0
                    });
                  }}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Percentage Calculated (%)</label>
                <input
                  type="number"
                  disabled
                  value={academic.percentage}
                  className="w-full px-3 py-2 text-xs bg-slate-100 font-bold text-slate-900 border border-slate-300 rounded-xl"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: Programme Selection (Cascading) */}
        {currentStep === 3 && (
          <div className="space-y-4">
            <div className="pb-3 border-b border-slate-100">
              <h2 className="text-base font-bold text-slate-900">Step 3: Programme & Course Selection</h2>
              <p className="text-xs text-slate-500">Choose the academic department and degree programme you wish to apply for.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Academic Department *</label>
                <select
                  value={programme.departmentId}
                  onChange={e => handleDepartmentChange(e.target.value)}
                  className="w-full px-3 py-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                >
                  {departments.map(d => (
                    <option key={d.id} value={d.id}>
                      {d.name} ({d.code}) - {d.totalSeats} Total Seats
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Degree Programme *</label>
                <select
                  value={programme.programmeId}
                  onChange={e => handleProgrammeChange(e.target.value)}
                  className="w-full px-3 py-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                >
                  {programmes
                    .filter(p => p.departmentId === programme.departmentId)
                    .map(p => (
                      <option key={p.id} value={p.id}>
                        {p.name} ({p.durationYears} Years, {p.totalSeats} Seats)
                      </option>
                    ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Course / Specialization Track *</label>
                <select
                  value={programme.courseId}
                  onChange={e => handleCourseChange(e.target.value)}
                  className="w-full px-3 py-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                >
                  {courses
                    .filter(c => c.programmeId === programme.programmeId)
                    .map(c => (
                      <option key={c.id} value={c.id}>
                        {c.code}: {c.name} ({c.credits} Credits)
                      </option>
                    ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Entry Semester *</label>
                <select
                  value={programme.semester}
                  onChange={e => setProgramme({ ...programme, semester: e.target.value })}
                  className="w-full px-3 py-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                >
                  <option value="1st Semester">1st Semester (Regular Entry)</option>
                  <option value="3rd Semester (Lateral Entry)">3rd Semester (Diploma Lateral Entry)</option>
                </select>
              </div>

              <div className="sm:col-span-2 p-3 bg-blue-50 rounded-xl border border-blue-100 text-xs text-blue-900 flex items-center justify-between">
                <span>Selected Academic Year: <strong>{programme.academicYear}</strong></span>
                <span className="font-semibold text-blue-700">Registration Status: OPEN</span>
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: Document Upload */}
        {currentStep === 4 && (
          <div className="space-y-4">
            <div className="pb-3 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-slate-900">Step 4: Document Upload</h2>
                <p className="text-xs text-slate-500">Provide clear scanned PDF or JPG copies of your credentials.</p>
              </div>
            </div>

            {/* Quick Upload Buttons for Sample Documents */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-dashed border-slate-300 text-center space-y-3">
              <UploadCloud className="w-8 h-8 text-blue-600 mx-auto" />
              <div>
                <p className="text-xs font-bold text-slate-800">Add Mandatory Documents (Demo Simulator)</p>
                <p className="text-[11px] text-slate-500">Click any document type below to simulate instant file attachment:</p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => handleAddSampleDoc('Transfer Certificate (TC)')}
                  className="px-3 py-1.5 bg-white border border-slate-300 hover:border-blue-500 text-slate-700 text-xs font-medium rounded-lg transition-colors"
                >
                  + Add Transfer Certificate
                </button>
                <button
                  type="button"
                  onClick={() => handleAddSampleDoc('Caste / Category Proof')}
                  className="px-3 py-1.5 bg-white border border-slate-300 hover:border-blue-500 text-slate-700 text-xs font-medium rounded-lg transition-colors"
                >
                  + Add Category Certificate
                </button>
                <button
                  type="button"
                  onClick={() => handleAddSampleDoc('Income Certificate')}
                  className="px-3 py-1.5 bg-white border border-slate-300 hover:border-blue-500 text-slate-700 text-xs font-medium rounded-lg transition-colors"
                >
                  + Add Income Certificate
                </button>
              </div>
            </div>

            {/* Uploaded Documents List */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-900">Uploaded Documents ({documents.length})</h4>
              {documents.map(doc => (
                <div key={doc.id} className="p-3 bg-white border border-slate-200 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-blue-600 shrink-0" />
                    <div>
                      <p className="text-xs font-bold text-slate-800">{doc.name}</p>
                      <p className="text-[11px] text-slate-500">{doc.type} • {doc.size}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteDoc(doc.id)}
                    className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STEP 5: Review & Submit */}
        {currentStep === 5 && (
          <div className="space-y-6">
            <div className="pb-3 border-b border-slate-100">
              <h2 className="text-base font-bold text-slate-900">Step 5: Review and Submit Application</h2>
              <p className="text-xs text-slate-500">
                Please verify all entered information carefully before submitting.
              </p>
            </div>

            {/* Summary Block 1: Personal */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
              <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                <span className="text-xs font-bold text-slate-800">1. Personal Information</span>
                <button
                  type="button"
                  onClick={() => setCurrentStep(1)}
                  className="text-xs font-semibold text-blue-600 hover:underline"
                >
                  Edit Step 1
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs text-slate-700">
                <div>Candidate: <strong>{personal.fullName}</strong></div>
                <div>DOB: <strong>{personal.dob}</strong></div>
                <div>Gender: <strong>{personal.gender}</strong></div>
                <div>Email: <strong>{personal.email}</strong></div>
                <div>Mobile: <strong>{personal.mobile}</strong></div>
                <div>Category: <strong>{personal.category}</strong></div>
                <div>Parent: <strong>{personal.parentName} ({personal.parentContact})</strong></div>
                <div className="col-span-2">Address: <strong>{personal.address}, {personal.city}, {personal.state} - {personal.pincode}</strong></div>
              </div>
            </div>

            {/* Summary Block 2: Academic */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
              <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                <span className="text-xs font-bold text-slate-800">2. Academic Information</span>
                <button
                  type="button"
                  onClick={() => setCurrentStep(2)}
                  className="text-xs font-semibold text-blue-600 hover:underline"
                >
                  Edit Step 2
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs text-slate-700">
                <div>Qualification: <strong>{academic.previousQualification}</strong></div>
                <div>Institution: <strong>{academic.previousInstitution}</strong></div>
                <div>Board: <strong>{academic.boardOrUniversity}</strong></div>
                <div>Hall Ticket: <strong>{academic.hallTicketNumber}</strong></div>
                <div>Score: <strong>{academic.obtainedMarks} / {academic.totalMarks}</strong></div>
                <div>Percentage: <strong className="text-blue-600">{academic.percentage}%</strong></div>
              </div>
            </div>

            {/* Summary Block 3: Programme */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
              <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                <span className="text-xs font-bold text-slate-800">3. Selected Programme & Course</span>
                <button
                  type="button"
                  onClick={() => setCurrentStep(3)}
                  className="text-xs font-semibold text-blue-600 hover:underline"
                >
                  Edit Step 3
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                <div>Department: <strong>{programme.departmentName}</strong></div>
                <div>Programme: <strong>{programme.programmeName}</strong></div>
                <div>Specialization: <strong>{programme.courseName}</strong></div>
                <div>Entry Semester: <strong>{programme.semester}</strong></div>
              </div>
            </div>

            {/* Summary Block 4: Documents Attached */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
              <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                <span className="text-xs font-bold text-slate-800">4. Uploaded Documents ({documents.length})</span>
                <button
                  type="button"
                  onClick={() => setCurrentStep(4)}
                  className="text-xs font-semibold text-blue-600 hover:underline"
                >
                  Edit Step 4
                </button>
              </div>
              <div className="space-y-1">
                {documents.map(d => (
                  <div key={d.id} className="text-xs text-slate-600 flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{d.name} ({d.type})</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Declaration Checkbox */}
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-2xl">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={declarationChecked}
                  onChange={e => setDeclarationChecked(e.target.checked)}
                  className="w-4 h-4 mt-0.5 text-blue-600 rounded-sm focus:ring-blue-500"
                />
                <span className="text-xs text-blue-950 leading-relaxed font-medium">
                  <strong>Applicant Declaration:</strong> I hereby declare that all the information provided above and in the uploaded certificates is true, complete, and authentic to the best of my knowledge. I understand that any false statements will lead to immediate cancellation of admission and disciplinary action.
                </span>
              </label>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between">
          <div>
            {currentStep > 1 && (
              <button
                type="button"
                onClick={handleBack}
                className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl transition-colors flex items-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" />
                Previous Step
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleFinalSubmit(true)}
              className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl transition-colors flex items-center gap-1.5"
            >
              <Save className="w-4 h-4 text-slate-500" />
              Save as Draft
            </button>

            {currentStep < 5 ? (
              <button
                type="button"
                onClick={handleNext}
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center gap-1.5"
              >
                Proceed to Step {currentStep + 1}
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => handleFinalSubmit(false)}
                className="px-7 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl shadow-md transition-colors flex items-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                Submit Application
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

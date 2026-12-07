# Student Registration System (SRS) - Apex Institute of Technology

A modern, responsive, and fully interactive **Student Registration and Course Admission Web Application** designed for higher education institutions. This system digitizes the complete student enrollment lifecycle—from initial account creation and multi-step registration to staff certificate verification, correction workflows, HOD oversight, and confirmed admission letters.

---

## 🌟 Key Highlights

- **Pure Frontend Demonstration:** Built with React 18, TypeScript, Tailwind CSS, Lucide icons, and browser `localStorage` persistence.
- **No Database Dependencies:** Zero SQL, MongoDB, or Firebase configuration required. Everything runs locally with high-fidelity sample data.
- **5 Distinct Role Portals:**
  1. **Student / Applicant:** Multi-step course registration, document management, 5-stage live status tracking, and printable admission slips.
  2. **Registration Staff:** Application review queue, inline certificate verification, approval, rejection, and correction request dialogs.
  3. **Department Coordinator:** Department-specific intake (CSE), programme seat fulfillment indicators, and applicant rosters.
  4. **Head of Department (HOD):** Executive registration overview, year-over-year intake comparisons (2025–26 vs 2026–27), and read-only audits.
  5. **System Administrator:** Department management, programme management, course catalog, academic sessions, cutoff dates, and user role permission matrices.
- **1-Click Demo Role Switcher:** A persistent top bar enables instant role switching between any of the 5 roles with 1 click.
- **16 Realistic Sample Indian College Records:** Realistic Indian student names (Aarav Sharma, Priya Patel, Rohan Verma, Sneha Reddy, etc.), departments (CSE, IT, ECE, EEE, ME, CE), marks, boards (CBSE, ICSE, State Boards), and varied statuses (Submitted, Under Verification, Correction Required, Resubmitted, Approved, Rejected).

---

## 🚀 How to Run the Application

### Option 1: Instant Direct Browser Launch (Fastest - Zero Setup)
Double-click `index.html` located in:
```
C:\Users\chait\.gemini\antigravity\scratch\student-registration-system\index.html
```
The application opens immediately in Google Chrome, Microsoft Edge, or Mozilla Firefox with full local state persistence!

### Option 2: Local Web Server via Python
Run the included python launcher script:
```bash
python run_server.py
```
This automatically starts a local HTTP server at `http://localhost:3000/index.html` and opens your browser.

### Option 3: Modern Vite / React / TypeScript Workflow
If Node.js is installed on your machine:
```bash
npm install
npm run dev
```

---

## 🔑 Predefined Demo Login Credentials

You can use the **1-Click Role Switcher Pills** in the top navigation bar, or manually sign in with these credentials:

| Role | Name | Email / Staff ID | Password | Access Scope |
| :--- | :--- | :--- | :--- | :--- |
| **Student** | Aarav Sharma | `aarav.sharma@example.edu.in` | `Student@2026` | Candidate Portal, Multi-step form, Document Uploads |
| **Staff** | Dr. Meenakshi Sundaram | `meenakshi.s@apextech.edu.in` | `Staff@2026` | Verification Desk, Approve, Reject, Request Correction |
| **Coordinator** | Prof. Rajesh Kulkarni | `coordinator.cse@apextech.edu.in` | `Coord@2026` | CSE Department Intake & Seat Matrix |
| **HOD** | Dr. S. Radhakrishnan | `hod.cse@apextech.edu.in` | `Hod@2026` | Executive Department Strategic Analytics & Audits |
| **Administrator** | Er. Vikramaditya Sen | `admin@apextech.edu.in` | `Admin@2026` | Universal Setup (Departments, Programmes, Dates) |

---

## 📂 Project Architecture

```
student-registration-system/
├── index.html                    # Complete, self-contained, browser-executable web app
├── run_server.py                 # One-click local web server script using Python
├── README.md                     # Comprehensive documentation & user guide
├── package.json                  # React 18, TypeScript, Tailwind, Lucide dependencies
├── tsconfig.json                 # TypeScript compiler configuration
├── vite.config.ts                # Vite build and dev server config
├── tailwind.config.js            # Tailwind CSS custom themes & palettes
├── postcss.config.js             # PostCSS configuration
└── src/
    ├── types/
    │   └── index.ts              # TypeScript definitions for Student, Application, Department, etc.
    ├── data/
    │   └── mockData.ts           # 16 realistic Indian student records & academic fixtures
    ├── context/
    │   └── AppContext.tsx        # Central React context with localStorage synchronization
    ├── components/
    │   ├── common/
    │   │   ├── StatusBadge.tsx   # Color-coded badges for all 7 application statuses
    │   │   ├── StatsCard.tsx     # KPI statistics metric cards
    │   │   └── Modal.tsx         # Accessible overlay dialogs
    │   └── layout/
    │       ├── Navbar.tsx        # Top navbar with quick role switcher & notification drawer
    │       ├── Sidebar.tsx       # Role-specific responsive sidebar navigation
    │       └── Footer.tsx        # Institutional accreditation footer
    ├── pages/
    │   ├── LandingPage.tsx       # Hero, features, 4-step workflow, stats, contact form
    │   ├── auth/
    │   │   ├── StudentLoginPage.tsx
    │   │   ├── StaffLoginPage.tsx
    │   │   └── StudentRegisterPage.tsx
    │   ├── student/
    │   │   ├── StudentDashboard.tsx
    │   │   ├── StudentProfile.tsx
    │   │   ├── RegistrationForm.tsx       # 5-step application wizard with cascading dropdowns
    │   │   ├── ApplicationTracking.tsx     # 5-stage visual timeline & correction resubmission
    │   │   ├── DocumentManagement.tsx      # Upload, inspect, replace, and audit files
    │   │   └── ConfirmationSlip.tsx        # Official printable provisional admission letter
    │   ├── staff/
    │   │   ├── StaffDashboard.tsx          # Filterable table, search, sorting, CSV export
    │   │   └── ApplicationReviewModal.tsx  # Approve, reject, correction dialogs
    │   ├── coordinator/
    │   │   └── CoordinatorDashboard.tsx    # Department-scoped intake & seat fulfillment
    │   ├── hod/
    │   │   └── HodDashboard.tsx            # Executive intake comparisons & trend charts
    │   ├── admin/
    │   │   └── AdminDashboard.tsx          # Departments, programmes, courses & settings
    │   └── reports/
    │       └── ReportsAnalytics.tsx        # Visual distribution bar charts & CSV export
    ├── App.tsx                   # Central router & role-based view orchestration
    └── main.tsx                  # React DOM root entry point
```

---

## 📋 Comprehensive Feature Checklist

- [x] **Landing Page:** Hero with "Smart Student Registration Starts Here", Quick Track input, statistics counter, 6 key feature cards, 4-step workflow, about section, and interactive admission inquiry form.
- [x] **Authentication:** Student Login, Staff Login with role tabs, Student Registration with input validation and demo credentials auto-fill.
- [x] **Student Dashboard:** Application reference number, registration status badge, progress bar, 4 statistics cards, 5 quick action cards, applications list, and recent notifications.
- [x] **Student Profile:** Personal demographics, previous academic marks, and interactive edit/save functionality.
- [x] **5-Step Registration Wizard:**
  - Step 1: Personal Details
  - Step 2: Academic Scores (10th/12th/Diploma percentage calculation)
  - Step 3: Cascading Programme Selection (Department ➔ Degree ➔ Course Specialization ➔ Semester)
  - Step 4: Simulated Document Upload (Marksheet, ID proof, Photo, Transfer certificate)
  - Step 5: Review Summary, applicant declaration, draft save, and submission acknowledgement with generated reference number (e.g. `APP-2026-CSE-8492`).
- [x] **Application Tracking:** Search by application number, 5-stage visual progress timeline, staff remarks box, and inline "Edit & Resubmit" drawer when correction is requested.
- [x] **Document Management:** Table of uploaded certificates, verification status tags, preview modal, and delete confirmation.
- [x] **Provisional Confirmation Slip:** Official printable admission letter with university crest, candidate photo, QR code, and print button.
- [x] **Staff Review & Decisioning:** Filterable application table (status, department, academic year), sorting, search, CSV export, and Application Inspection modal with Approve, Reject, and Request Correction actions.
- [x] **Department Coordinator Dashboard:** Scoped strictly to the CSE department, displaying programme-wise seat filling progress bars and department applicant roster.
- [x] **HOD Dashboard:** Strategic executive view, 2025–26 vs 2026–27 intake growth comparisons, and read-only audit logging.
- [x] **Administrator Console:** Add/edit/remove departments, degree programmes, courses, configure cutoff dates, toggle portal open/close, and view role permissions matrix.
- [x] **Reports & Analytics:** Department distribution bar graphs, status conversion ratios, filters, and real CSV download via browser Blob.

---

## 🏛️ Institution Details

**Apex Institute of Technology (AIT)**  
Approved by AICTE, Affiliated to State Technological University  
Accredited NAAC 'A++' Grade • Certified ISO 9001:2015  
Knowledge Campus, Tech City Ring Road, Bengaluru - 560100, Karnataka, India  
Admissions Helpline: 1800-425-APEX (2739) • admissions@apextech.edu.in

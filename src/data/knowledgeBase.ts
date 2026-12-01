export type RoleId =
  | 'all'
  | 'super-admin'
  | 'registrar'
  | 'department-head'
  | 'class-adviser'
  | 'data-encoder'
  | 'viewer';

export interface Callout {
  type: 'tip' | 'note' | 'careful' | 'important' | 'good-to-know' | 'privacy';
  title?: string;
  content: string;
  bullets?: string[];
}

export interface DocTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface DocSection {
  id: string;
  partId: string;
  partNumber: string;
  partTitle: string;
  title: string;
  page: number;
  pageEnd?: number;
  whoUsesThis: string;
  roles: Exclude<RoleId, 'all'>[];
  summary: string;
  steps?: string[];
  bullets?: { label?: string; text: string }[];
  tables?: DocTable[];
  callouts?: Callout[];
  relatedIds?: string[];
  keywords: string[];
}

export interface QuickTask {
  id: string;
  goal: string;
  destination: string;
  sectionId: string;
  page: number;
}

export interface CommonProblem {
  id: string;
  category: 'access' | 'records' | 'enrollment' | 'schedule';
  problem: string;
  symptom: string;
  cause: string;
  resolutionSteps: string[];
  escalateTo?: string;
  sectionId: string;
  page: number;
}

export interface DiagnosticOption {
  label: string;
  nextStepId?: string;
  outcome?: {
    title: string;
    explanation: string;
    steps: string[];
    callout?: Callout;
    sectionId: string;
    page: number;
    escalateTo?: string;
  };
}

export interface DiagnosticStep {
  id: string;
  question: string;
  helperText?: string;
  options: DiagnosticOption[];
}

export interface RoleProfile {
  id: Exclude<RoleId, 'all'>;
  name: string;
  permissionsSummary: string;
  description: string;
  canDo: string[];
  cannotDo: string[];
  recommendedGuides: { label: string; sectionId: string }[];
}

export interface SchoolYearPhase {
  id: string;
  phaseNumber: number;
  title: string;
  suggestedOwner: string;
  timing: string;
  pages: string;
  summary: string;
  steps: string[];
  prerequisites?: string[];
  callout?: Callout;
  checklist: { id: string; label: string }[];
  relatedSectionId: string;
}

export interface GlossaryTerm {
  term: string;
  meaning: string;
  page: number;
  sectionId?: string;
}

export const SYSTEM_INFO = {
  name: 'Cuenca National High School — School Management System',
  shortName: 'CNHS School Management System',
  version: 'v2.0.2',
  schoolYear: 'S.Y. 2026-2027',
  guideDate: 'November 2026',
  systemUrl: 'https://cnhs-system.vercel.app',
  systemHostLabel: 'cnhs-system.vercel.app',
  pdfPath: '/assets/aistudio/CNHS_School_System_User_Guide_86b81dd9.pdf',
  schoolLogoPath: '/assets/aistudio/Picture1_351b42f7.png',
  campusBgPath: '/assets/aistudio/8f6a4db3-17f8-4cfc-889f-659ae3fbdad4_b8f6059d.jpg',
  schoolAddress: 'Bungahan, Cuenca, Batangas',
  email: '301096@deped.gov.ph',
  phones: '043-349-5143 / 043-349-5240',
  registrarName: 'Jezreel L. Ferolino',
};

export const GOLDEN_RULES: string[] = [
  'Use only your own account and click Log out when you finish, especially on a shared computer.',
  'Check the Viewing School Year switcher at the bottom left before you add or change anything.',
  'Follow the enrollment order: Promotion first, then Admission.',
  'Initialize only the new school year—never click Initialize or Set as Current on an old year.',
  'Never click Delete Record when a student leaves. Use Transferred Out, Dropped, or Withdrawn so history is kept.',
  'When something looks wrong or you are not sure, stop and ask the Registrar or Super Admin first.',
];

export const GUIDE_PARTS = [
  { id: 'part-1', number: 'Part 1', title: 'Getting Started', pages: '6–9' },
  { id: 'part-2', number: 'Part 2', title: 'The Dashboard', pages: '10–12' },
  { id: 'part-3', number: 'Part 3', title: 'Students', pages: '13–18' },
  { id: 'part-4', number: 'Part 4', title: 'Admission Guide', pages: '19–32' },
  { id: 'part-5', number: 'Part 5', title: 'Academics', pages: '33–40' },
  { id: 'part-6', number: 'Part 6', title: 'Staff & Substitutions', pages: '41–49' },
  { id: 'part-7', number: 'Part 7', title: 'System & Admin', pages: '50–58' },
];

export const DOC_SECTIONS: DocSection[] = [
  {
    id: '1.1',
    partId: 'part-1',
    partNumber: 'Part 1',
    partTitle: 'Getting Started',
    title: '1.1 Open the System and Sign In',
    page: 6,
    whoUsesThis: 'Everyone with an active CNHS system account',
    roles: ['super-admin', 'registrar', 'department-head', 'class-adviser', 'data-encoder', 'viewer'],
    summary:
      'Access the web-based system from any computer, tablet, or phone using Chrome, Edge, Brave, or Safari and an internet connection.',
    steps: [
      'Open your web browser and go to cnhs-system.vercel.app (or scan the QR code on Page 1 of the User Guide).',
      'Type your email address using the account provided by your system administrator.',
      'Type your password. Click the eye icon on the right side of the password box if you want to verify what you typed.',
      'Click Sign in.',
    ],
    callouts: [
      {
        type: 'note',
        content:
          'If you forget your password, click Forgot password? under the password box. If you still cannot sign in, contact your administrator.',
      },
      {
        type: 'important',
        content:
          'Use only your own account. Never share your password, and always click Log out when you are done, especially on a shared computer.',
      },
    ],
    keywords: ['login', 'sign in', 'password', 'forgot password', 'browser', 'url', 'cnhs-system.vercel.app', 'qr code'],
  },
  {
    id: '1.2',
    partId: 'part-1',
    partNumber: 'Part 1',
    partTitle: 'Getting Started',
    title: '1.2 The Menu on the Left',
    page: 7,
    pageEnd: 8,
    whoUsesThis: 'Everyone (visible items depend on your assigned role)',
    roles: ['super-admin', 'registrar', 'department-head', 'class-adviser', 'data-encoder', 'viewer'],
    summary:
      'After signing in, a dark navigation menu appears on the left side of every screen. It is organized into four groups: Overview, Students, Academics, Staff, and System. The active page is highlighted in blue.',
    tables: [
      {
        caption: 'Complete Left Navigation Map',
        headers: ['Group', 'Page', 'What It Is For'],
        rows: [
          ['Overview', 'Dashboard', 'Home page with live enrollment, grade, and facility numbers.'],
          ['Students', 'Promotion & Rollover', "Move last year's students into the new school year."],
          ['Students', 'Admission', 'Add new applications and confirm students are fully enrolled.'],
          ['Students', 'Student Records', 'Search and view every learner record across years.'],
          ['Students', 'Transferred Out', 'Track students who left and credentials sent to their new school.'],
          ['Students', 'Master List', 'Official list of students in each section; print PDF or export Excel.'],
          ['Academics', 'Class Schedule', "Build and print each section's weekly timetable."],
          ['Academics', 'Sections', 'Create and manage sections, advisers, rooms, and capacity.'],
          ['Staff', 'Teachers', 'Teacher profiles, departments, and teaching loads.'],
          ['Staff', 'Staff & Admins', 'Non-teaching staff and personnel who can sign in.'],
          ['Staff', 'Substitutions', 'Cover classes of absent teachers and track service credits.'],
          ['System', 'Rooms', 'Classrooms, laboratories, library, and other school spaces.'],
          ['System', 'Previous S.Y.', 'Archive: open any past school year in read-only mode.'],
          ['System', 'School Years', 'Create, switch, and initialize school years.'],
          ['System', 'User Management', 'Create accounts and configure role permissions.'],
          ['System', 'Parent Portal', "Look up a child's enrollment details by LRN or name."],
          ['System', 'About / Settings', 'System version (v2.0.2), theme (Light/Dark/Device), and accent color.'],
        ],
      },
    ],
    callouts: [
      {
        type: 'tip',
        content:
          'You may not see every page listed above. Your role decides which pages you can open and which buttons you can use. If something you need is missing, ask your administrator to check User Management (7.4).',
      },
    ],
    keywords: ['sidebar', 'navigation', 'menu', 'missing page', 'missing button', 'permissions', 'groups'],
  },
  {
    id: '1.3',
    partId: 'part-1',
    partNumber: 'Part 1',
    partTitle: 'Getting Started',
    title: '1.3 The School Year Switcher',
    page: 9,
    whoUsesThis: 'Everyone',
    roles: ['super-admin', 'registrar', 'department-head', 'class-adviser', 'data-encoder', 'viewer'],
    summary:
      'Located at the very bottom left of the menu under Viewing School Year. It displays which school year you are currently viewing, with the active school year labeled (Current).',
    bullets: [
      {
        label: 'Daily work',
        text: 'Make sure the box shows the current year, for example S.Y. 2026-2027 (Current).',
      },
      {
        label: 'Viewing old records',
        text: 'Click the box and select an earlier school year. Saved records remain viewable and an orange bar appears at the top reminding you that you are viewing past data (read only).',
      },
    ],
    callouts: [
      {
        type: 'careful',
        content:
          'Before you add or change anything, check the box at the bottom left. If it shows an old year, switch back to the current year first—otherwise you will not see new students or sections and editing is disabled.',
      },
    ],
    keywords: ['school year switcher', 'viewing school year', 'orange bar', 'read only', 'past data', 'missing students'],
  },
  {
    id: '2.1',
    partId: 'part-2',
    partNumber: 'Part 2',
    partTitle: 'The Dashboard',
    title: '2.1 Dashboard Overview, Grades & Facilities',
    page: 10,
    pageEnd: 12,
    whoUsesThis: 'Everyone who can open the Dashboard, including Registrar and Data Encoder roles',
    roles: ['super-admin', 'registrar', 'department-head', 'class-adviser', 'data-encoder', 'viewer'],
    summary:
      'The Dashboard home page summarizes live numbers for the selected school year across three tabs: Overview, Grades, and Facilities.',
    tables: [
      {
        caption: 'Overview Tab Summary Cards',
        headers: ['Card', 'What It Counts'],
        rows: [
          ['Total Enrolled', 'Students who are active this school year.'],
          ['JHS Students', 'Active students in Grades 7 to 10.'],
          ['SHS Students', 'Active students in Grades 11 and 12.'],
          ['Pending Admission', 'Applications still waiting to be processed through the 4 steps.'],
          ['Active Sections', 'Total sections created for this school year.'],
          ['Teachers', 'Active teaching faculty.'],
          ['Non-Teaching Staff', 'Active staff members who are not teachers.'],
          ['Total Personnel', 'Teachers and non-teaching staff added together.'],
        ],
      },
    ],
    bullets: [
      {
        label: 'Recent Admissions',
        text: 'Scroll down on the Overview tab to see the latest applicants, their grade, date, and status. Click View all to jump to the Admission page.',
      },
      {
        label: 'Grades Tab',
        text: 'Shows counts by grade level, boys vs. girls, Overall Gender Distribution, and Student Status Summary (Active, Transferred Out, Dropped, Graduated, Grade 10 Completers). Click any grade card to open its Section Breakdown with Regular vs. Transferees counts.',
      },
      {
        label: 'Facilities Tab',
        text: 'Displays total buildings, total rooms, classrooms, laboratories, Rooms by Type breakdown, and Personnel Summary with student-to-teacher ratio.',
      },
    ],
    callouts: [
      {
        type: 'note',
        title: 'Understanding the Numbers — Why pages do not always match',
        content:
          'Dashboard Total Enrolled counts students who are Active this school year. Admission (All) counts every application, including Active, Withdrawn, and Dropped. Student Records counts all learner records across all years, including previous years.',
      },
    ],
    keywords: ['dashboard', 'numbers do not match', 'total enrolled', 'grades tab', 'facilities', 'gender distribution', 'section breakdown'],
  },
  {
    id: '3.1',
    partId: 'part-3',
    partNumber: 'Part 3',
    partTitle: 'Students',
    title: '3.1 Promotion & Rollover (and Quick Enroll)',
    page: 13,
    pageEnd: 14,
    whoUsesThis: 'Registrar and Super Admin (requires Promote Students permission; Data Encoders do not have this)',
    roles: ['super-admin', 'registrar'],
    summary:
      'Promotion moves returning students from the previous school year into the new school year. Do Promotion before Admission—Admission then acts as the final check confirming each student is fully enrolled.',
    steps: [
      'Step 1 (Source SY): Click Source School Year and pick last year (e.g., S.Y. 2025-2026).',
      'Step 2 (Section): Choose the Grade Level and the old Section you are promoting from.',
      'Step 3 (Students): Select the students from that section to promote.',
      'Step 4 (Target): Choose the destination Grade Level and Section in the current school year and confirm.',
    ],
    bullets: [
      {
        label: 'Quick Enroll',
        text: 'Use the blue Quick Enroll button at the top of the Promotion page to quickly search by name or LRN and enroll a single late or individual student.',
      },
    ],
    callouts: [
      {
        type: 'careful',
        content:
          'The new school year must already be Current and Initialized (Part 7.3), and the new Sections must already exist (Part 5.2), before you promote students.',
      },
      {
        type: 'note',
        content:
          'Promoting a student does not finish enrollment by itself. The student becomes fully enrolled only after Admission confirms them (Part 4).',
      },
    ],
    keywords: ['promotion', 'rollover', 'quick enroll', 'late student', 'source sy', 'target section'],
  },
  {
    id: '3.2',
    partId: 'part-3',
    partNumber: 'Part 3',
    partTitle: 'Students',
    title: '3.2 Admission List Tour',
    page: 14,
    whoUsesThis: 'Registrar, Data Encoder, and Super Admin',
    roles: ['super-admin', 'registrar', 'data-encoder'],
    summary:
      'Lists every enrollment application for the current school year along with stage filters, search, and progress indicators.',
    bullets: [
      {
        label: 'Top action buttons',
        text: 'Bulk Import (upload CSV of many students), Print SF10 Requests (letters requesting permanent records), and + New Application.',
      },
      {
        label: 'Stage cards',
        text: 'Click All, Pending, Assessment, Documents, or Enrolled to filter the table to students at that step.',
      },
      {
        label: 'Filters & Search',
        text: 'Narrow down by Source School, Grade Level, or search by student name or 12-digit LRN.',
      },
      {
        label: 'Progress & View',
        text: 'Four dots show progress (4/4 filled dots means fully enrolled). Click View on any row to advance the student or review documents. Use Export List to download.',
      },
    ],
    keywords: ['admission list', '4/4', 'pending', 'assessment', 'documents', 'enrolled', 'export list'],
  },
  {
    id: '3.3',
    partId: 'part-3',
    partNumber: 'Part 3',
    partTitle: 'Students',
    title: '3.3 Student Records & Learner Profiles',
    page: 15,
    pageEnd: 17,
    whoUsesThis: 'Registrar and Super Admin (view and edit student records)',
    roles: ['super-admin', 'registrar'],
    summary:
      'Central archive and directory of every learner record, including students from prior school years. Click any row to view or update the full learner profile.',
    bullets: [
      {
        label: 'Search & Filters',
        text: 'Search by name or LRN, filter by Status or Grade, change sort order, or click Export to download.',
      },
      {
        label: 'No Section button',
        text: 'Use the No Section filter button to immediately locate students who are active but have not yet been placed into a section.',
      },
      {
        label: 'Inside a Student Profile',
        text: 'Contains personal & guardian info, Previous School details (for transferees), Academic History, a Credential Checklist (PSA Birth Certificate, SF10 Elementary/JHS, SF9, Good Moral), and action buttons at the bottom.',
      },
    ],
    tables: [
      {
        caption: 'Profile Action Buttons',
        headers: ['Button', 'What It Does'],
        rows: [
          ['Edit Student', "Fix or update the learner's personal, LRN, or source school details."],
          ['Move to Another Section', 'Place or transfer the student to another section in the same grade level.'],
          ['Transferred Out', 'Record that the student moved to another school.'],
          ['Dropped', 'Record that the student stopped attending.'],
          ['Withdrawn', 'Record that the student was withdrawn or pulled out.'],
          ['Print Request Letter', 'Print an individual SF10/document request letter listing only missing credentials.'],
          ['Delete Record', 'Permanently removes the record. Avoid using this.'],
        ],
      },
    ],
    callouts: [
      {
        type: 'careful',
        content:
          'Do not click Delete Record unless your Registrar explicitly instructs you to. If a student leaves, always use Transferred Out, Dropped, or Withdrawn so academic history is preserved.',
      },
    ],
    keywords: ['student records', 'no section', 'profile', 'credential checklist', 'edit student', 'move section', 'delete record', 'dropped', 'withdrawn'],
  },
  {
    id: '3.4',
    partId: 'part-3',
    partNumber: 'Part 3',
    partTitle: 'Students',
    title: '3.4 Transferred Out & Grade 10 Completers',
    page: 17,
    whoUsesThis: 'Registrar and Super Admin',
    roles: ['super-admin', 'registrar'],
    summary:
      'Tracks credentials (SF9, SF10, Good Moral, etc.) handed over to students who transferred out, withdrew, or completed Grade 10.',
    bullets: [
      {
        label: 'Summary cards',
        text: 'Shows Total Transferred, Credentials Pending, Credentials Sent, Grade 10 Completers, and Withdrawn / Pulled Out.',
      },
      {
        label: 'Tabs & Search',
        text: 'Filter using All, Pending Docs, Complete, Grade 10, or Withdrawn, or search by student name, LRN, or new school.',
      },
      {
        label: 'Status tracking',
        text: 'Open a record to mark credentials as sent/returned; Status updates to All Returned once everything is completed.',
      },
    ],
    keywords: ['transferred out', 'grade 10 completers', 'credentials pending', 'all returned', 'withdrawn'],
  },
  {
    id: '3.5',
    partId: 'part-3',
    partNumber: 'Part 3',
    partTitle: 'Students',
    title: '3.5 Master List',
    page: 18,
    whoUsesThis: 'Registrar, Super Admin, and roles with View and Export Master List permission (Data Encoders do not have access)',
    roles: ['super-admin', 'registrar', 'department-head', 'class-adviser', 'viewer'],
    summary:
      'Generates the official section roster for any grade level and section, with PDF and Excel export options.',
    steps: [
      'Choose a grade level from the dropdown bar at the top.',
      'Click a section tab (for example FARMCLASS, GOLD, IRON, or SILVER).',
      'Review the summary header: adviser, room, school year, total students, male count, and female count.',
      'Sort the roster A–Z or by Sex.',
      'Click Save as PDF or Download Excel for the active section, or Print All (PDF) / Export All Sections for the entire grade level.',
    ],
    keywords: ['master list', 'print pdf', 'download excel', 'roster', 'section list'],
  },
  {
    id: '4.1',
    partId: 'part-4',
    partNumber: 'Part 4',
    partTitle: 'Admission Guide',
    title: '4.1 Data Encoder Role & Privacy Rules',
    page: 19,
    whoUsesThis: 'Data Encoders, Student Volunteers (e.g. SSG members), Registrar, and Super Admin',
    roles: ['data-encoder', 'registrar', 'super-admin'],
    summary:
      'Data Encoders confirm that promoted and new students complete the 4-step admission pipeline until they are placed in a section and counted as fully enrolled.',
    callouts: [
      {
        type: 'privacy',
        title: 'Privacy First — Mandatory Rules for Volunteers & Encoders',
        content: 'You will view students’ full names, 12-digit LRNs, and guardians’ phone numbers. This data is strictly confidential.',
        bullets: [
          'Use only your own Data Encoder account. Never share your login.',
          'Do not take photos or screenshots of student information, and do not share it.',
          'Always click Log out when you leave the computer.',
          'Your account will be deactivated by the administrator when enrollment ends.',
        ],
      },
    ],
    bullets: [
      {
        label: 'Allowed actions',
        text: 'Add admissions, edit/process admissions, view admissions, and view the Dashboard and Parent Portal.',
      },
      {
        label: 'Restricted actions',
        text: 'Cannot promote students and cannot view or export the Master List.',
      },
    ],
    keywords: ['data encoder', 'volunteer', 'ssg', 'privacy', 'permissions'],
  },
  {
    id: '4.3',
    partId: 'part-4',
    partNumber: 'Part 4',
    partTitle: 'Admission Guide',
    title: '4.2–4.3 Add a New Application (Three Paths)',
    page: 20,
    pageEnd: 23,
    whoUsesThis: 'Data Encoders, Student Volunteers, Registrar, Super Admin',
    roles: ['data-encoder', 'registrar', 'super-admin'],
    summary:
      'Use + New Application at the top right of the Admission page for learners who are not yet in the system. First verify they are not already listed using the search box.',
    tables: [
      {
        caption: 'Application Paths',
        headers: ['Path', 'Who It Is For', 'Forms to Complete'],
        rows: [
          ['Incoming Grade 7', 'New students coming from elementary school.', 'Step 1 (student details) + Step 2 (select feeder elementary school).'],
          ['Transferee', 'Students coming from another high school.', 'Step 1 + Step 2 (previous school details used to request SF10).'],
          ['Returning Student', 'Learners who stopped schooling and are enrolling again.', 'Step 1 only (there is no Step 2). Check documents carefully in Step 3.'],
        ],
      },
      {
        caption: 'Step 1 Fields (All Paths) & Transferee Step 2 Fields',
        headers: ['Field', 'What to Enter'],
        rows: [
          ['Last name, First name *', 'Required. Type exactly as written on the birth certificate.'],
          ['Date of birth *', 'Required. Format is day/month/year (dd/mm/yyyy).'],
          ['Sex', 'Select Male or Female.'],
          ['LRN', '12-digit Learner Reference Number. Leave blank only if the learner has none yet.'],
          ['Guardian Name, Relationship, Contact', 'Parent/guardian name, relationship (e.g. Mother), and phone number.'],
          ['Barangay, City / Municipality', 'Learner home address. Scroll down inside the form to see all fields.'],
          ['Source School (Grade 7 Step 2)', 'Pick from feeder schools list (e.g., Cuenca Central School, Dalipit ES) or choose Other / Not Listed.'],
          ['Transferee Classification (Step 2)', 'Fresh (from previous SY) for start of new SY; Mid-Year (current SY) for mid-year transfers.'],
          ['Previous School Name * (Transferee)', 'Required full name of previous school, address, previous grade/section, SY attended, and adviser.'],
        ],
      },
    ],
    keywords: ['new application', 'incoming grade 7', 'transferee', 'returning student', 'feeder school', 'lrn', 'fresh', 'mid-year'],
  },
  {
    id: '4.4',
    partId: 'part-4',
    partNumber: 'Part 4',
    partTitle: 'Admission Guide',
    title: '4.4 Move a Student Through the Four Steps',
    page: 19,
    pageEnd: 28,
    whoUsesThis: 'Data Encoders, Student Volunteers, Registrar, Super Admin',
    roles: ['data-encoder', 'registrar', 'super-admin'],
    summary:
      'Find the student on the Admission page and click View. A progress tracker with four circles appears at the top (blue = current step, green checkmark = finished).',
    steps: [
      'Step 1 — Application (Pending): Verify student details are accurate, then click Advance to Assessment.',
      'Step 2 — Assessment: Once the school completes assessment, click Advance to Documents.',
      'Step 3 — Documents: Scroll down to Documents Received and tick only the documents physically handed in (SF9 / Report Card, Good Moral Certificate, Birth Certificate PSA, SF10 / Permanent Record). Click Choose Section & Enroll.',
      'Step 4 — Enrolled: Review each section’s enrolled count, male/female count, and available slots. Click the circle next to an Open section, then click the blue Enroll button to finish.',
    ],
    callouts: [
      {
        type: 'careful',
        content:
          'Tick only the papers you really received. Although the screen says "Check before advancing", it allows advancing even when documents are missing (transferees often bring SF10 later). Ask your Registrar about missing papers.',
      },
      {
        type: 'tip',
        content:
          'Choose a section marked Open and avoid Near Full or Full sections. Use Reject only if an application should not proceed—never click Delete Record without Registrar permission.',
      },
    ],
    keywords: ['four steps', 'assessment', 'documents received', 'choose section', 'enroll', 'open section', 'full section', 'reject'],
  },
  {
    id: '4.5',
    partId: 'part-4',
    partNumber: 'Part 4',
    partTitle: 'Admission Guide',
    title: '4.5 Bulk Import Students (CSV)',
    page: 28,
    pageEnd: 29,
    whoUsesThis: 'Data Encoders, Registrar, Super Admin',
    roles: ['data-encoder', 'registrar', 'super-admin'],
    summary:
      'Add a long list of applicants at once from a CSV spreadsheet instead of typing them one by one. Imported students start at Step 1 (Pending) for the current school year.',
    steps: [
      'Click Bulk Import at the top right of the Admission page.',
      'Click Download Template CSV to save a blank spreadsheet with exact required headers.',
      'Open the CSV and fill in one row per student.',
      'Click Upload CSV File. Review the validation preview carefully, then confirm to import.',
      'Process each imported student through the 4 steps in Section 4.4.',
    ],
    tables: [
      {
        caption: 'CSV Column Format Specification',
        headers: ['Column', 'Required', 'Expected Value / Format'],
        rows: [
          ['last_name, first_name', 'Yes', "Student's legal surname and given name."],
          ['date_of_birth', 'Yes', 'Strict YYYY-MM-DD format (e.g., 2013-05-24).'],
          ['sex', 'Yes', 'Male or Female.'],
          ['grade_level', 'Yes', 'Number only: 0 for Kinder, 1 to 12 for Grades 1 to 12.'],
          ['middle_name, lrn, guardian_name, guardian_contact, guardian_relationship, address_barangay, address_city, nationality', 'No', 'Fill in what you have.'],
          ['shs_track, shs_strand', 'No', 'Only for Grades 11 and 12.'],
        ],
      },
    ],
    callouts: [
      {
        type: 'tip',
        content:
          'Excel and other spreadsheet apps often reformat dates automatically into MM/DD/YYYY. Double-check that every date_of_birth cell remains formatted as YYYY-MM-DD (e.g., 2013-05-24) before uploading.',
      },
    ],
    keywords: ['bulk import', 'csv', 'template', 'date format', 'yyyy-mm-dd', 'spreadsheet', 'grade_level'],
  },
  {
    id: '4.6',
    partId: 'part-4',
    partNumber: 'Part 4',
    partTitle: 'Admission Guide',
    title: '4.6 Request SF10 Records from Other Schools',
    page: 29,
    pageEnd: 32,
    whoUsesThis: 'Data Encoders, Registrar, Super Admin',
    roles: ['data-encoder', 'registrar', 'super-admin'],
    summary:
      'Generate formal DepEd SF10 permanent record request letters either in bulk by source school or individually for a single learner.',
    bullets: [
      {
        label: 'Method A — One letter for many students (Admission page)',
        text: 'Click Print SF10 Requests at the top of Admission → pick a school under Select Source School → check/uncheck students → click + Pick Signatory → click Print Letter.',
      },
      {
        label: 'Method B — One letter for one student (Student Records)',
        text: 'Open Student Records → click the student row → scroll down and click Print Request Letter. This automatically requests only the credentials not yet marked submitted.',
      },
    ],
    callouts: [
      {
        type: 'careful',
        content:
          'At the bottom of the Select Source School dropdown is a group called "Needs Attention: No School Specified". Students in that group cannot be added to a bulk SF10 letter until you open their record, edit their source school, and save.',
      },
    ],
    keywords: ['sf10', 'request letter', 'needs attention', 'no school specified', 'signatory', 'missing student letter'],
  },
  {
    id: '5.1',
    partId: 'part-5',
    partNumber: 'Part 5',
    partTitle: 'Academics',
    title: '5.1 Class Schedule, Subjects & Checkpoints',
    page: 33,
    pageEnd: 39,
    whoUsesThis: 'Department Heads and Super Admin (Add/Edit Schedule Periods); Registrar and others can view/print',
    roles: ['super-admin', 'department-head', 'registrar', 'class-adviser', 'viewer'],
    summary:
      'Build weekly Monday–Friday timetables one section at a time, manage Global Periods (Recess, Lunch, ARAL), customize the DepEd subject list, and save/restore `.json` schedule backups.',
    steps: [
      'Select a Grade Level from the dropdown, then click a section tab (e.g., SILVER, IRON, GOLD).',
      'Click any empty slot (+) to open Add Class Period. Pick DepEd Subject or Special Program, choose Subject, Teacher, and Room.',
      'Click additional time cells if the class meets on multiple days, or enter a Custom time row at the bottom, then click Add Period.',
      'Drag a period tile to move it, or click the small X on a tile to remove it.',
      'Check teacher hours in Staff > Teachers (Part 6.1) to stay within the 30h/week limit.',
    ],
    tables: [
      {
        caption: 'Class Schedule Toolbar & Cell Color Legend',
        headers: ['Control / Cell Color', 'What It Does / Means'],
        rows: [
          ['Global Periods', 'School-wide blocks (Break/Recess, Lunch, ARAL, Intervention) locked across sections. Edit from the top Global Periods panel.'],
          ['Manage Subjects', 'View, rename, remove, or Reset to default DepEd subject lists by level/strand.'],
          ['Save Checkpoint', 'Downloads a .json backup for This section only, All sections in grade, or All grades (full school).'],
          ['Restore / Clear', 'Restores a .json checkpoint (runs conflict scan first) or clears schedules. Always save a checkpoint first!'],
          ['Landscape / Portrait & PDF', 'Print single section timetable (Save as PDF) or All Sections PDF.'],
          ['Teacher busy (cell state)', 'Indicates the chosen teacher is already teaching another class in that slot—pick a different slot or teacher.'],
        ],
      },
    ],
    callouts: [
      {
        type: 'careful',
        content:
          'Renaming a subject in Manage Subjects automatically updates every existing schedule using that subject across the database. And always click Save Checkpoint before clearing schedules or making major timetable edits.',
      },
    ],
    keywords: ['class schedule', 'timetable', 'global periods', 'manage subjects', 'teacher busy', 'checkpoint', 'restore', 'json', 'custom time'],
  },
  {
    id: '5.2',
    partId: 'part-5',
    partNumber: 'Part 5',
    partTitle: 'Academics',
    title: '5.2 Sections & Rooms',
    page: 39,
    pageEnd: 40,
    whoUsesThis: 'Department Heads and Super Admin (Add/Edit Sections permission; Registrar can view only)',
    roles: ['super-admin', 'department-head', 'registrar', 'class-adviser', 'viewer'],
    summary:
      'Create and manage all sections for the current school year, including adviser assignment, room assignment, capacity, and real-time slot status (Open, Near Full, Full).',
    steps: [
      'Click + Add Section at the top right.',
      'Choose Grade Level and enter Section Name (both required).',
      'Optionally select an Adviser and Room (or leave as None / TBA and assign later).',
      'Set Capacity (defaults to 40) and click Save Section.',
    ],
    callouts: [
      {
        type: 'careful',
        content: 'Do not click Remove on a section that already has enrolled students inside it. Ask your administrator first.',
      },
    ],
    keywords: ['sections', 'adviser', 'capacity', 'near full', 'full', 'open', 'add section'],
  },
  {
    id: '6.1',
    partId: 'part-6',
    partNumber: 'Part 6',
    partTitle: 'Staff & Substitutions',
    title: '6.1 Teachers & Teaching Load',
    page: 41,
    pageEnd: 45,
    whoUsesThis: 'Department Heads and Super Admin (Add/Edit Teachers); others with view access',
    roles: ['super-admin', 'department-head', 'registrar', 'class-adviser', 'viewer'],
    summary:
      'Manage faculty profiles, department tags, availability for teaching load, weekly 30-hour teaching limits (DO 005, s. 2024), and Load History across school years.',
    bullets: [
      {
        label: 'Filter & Search',
        text: 'Click department pills at the top, search by name/position/department, toggle Active status, or sort by Name, Employee No., Date Hired, or Age.',
      },
      {
        label: 'No Load tag',
        text: 'Means the teacher currently has zero teaching periods assigned in Class Schedule.',
      },
      {
        label: 'Teacher Profile & Load Bar',
        text: 'Shows Current Schedule (color-coded by grade level), Load History from past years, and a weekly limit bar (e.g., 24/30h, 6h left) plus ancillary hours reserved for other school tasks.',
      },
      {
        label: 'Export Schedules',
        text: 'Click All Schedules PDF on the main Teachers list or Save as PDF inside an individual teacher profile.',
      },
    ],
    keywords: ['teachers', 'teaching load', '30h', 'ancillary', 'no load', 'load history', 'add teacher', 'do 005'],
  },
  {
    id: '6.2',
    partId: 'part-6',
    partNumber: 'Part 6',
    partTitle: 'Staff & Substitutions',
    title: '6.2 Staff & Admins',
    page: 45,
    whoUsesThis: 'Super Admin and authorized staff managers (requires Add/Edit Staff permission)',
    roles: ['super-admin', 'department-head', 'registrar'],
    summary:
      'Directory of non-teaching personnel—including the Registrar, utility workers, canteen staff, and administrative accounts.',
    bullets: [
      {
        label: 'Role filtering',
        text: 'Filter by Admin, Utility, or Other using the summary tags or the All Roles dropdown.',
      },
      {
        label: 'Add or edit',
        text: 'Click + Add Staff to register new personnel, or click any row to open and update their profile.',
      },
    ],
    keywords: ['staff', 'admins', 'non-teaching', 'utility', 'canteen', 'registrar office'],
  },
  {
    id: '6.3',
    partId: 'part-6',
    partNumber: 'Part 6',
    partTitle: 'Staff & Substitutions',
    title: '6.3 Substitutions, Leaves & Service Credits',
    page: 46,
    pageEnd: 49,
    whoUsesThis: 'Roles with Substitution permissions (Assign Substitutes, File & Manage Leaves, View Substitutions; Registrar does not have these)',
    roles: ['super-admin', 'department-head', 'class-adviser'],
    summary:
      'When a teacher is absent, file their leave, assign free teachers to cover affected periods, print cover slips, and track earned service credits and off-set leaves.',
    steps: [
      'Click + File leave at the top right.',
      'Select the Teacher, Type of leave (starts at Sick Leave), First Day, and Last Day.',
      'If absent only part of the day, check Absent for part of the day only so only overlapping classes require cover.',
      'Click File leave. Uncovered periods now appear on the Coverage tab.',
      'Use Suggest for all open to propose available teachers, or assign individually. Click Print slip or Print all slips.',
    ],
    bullets: [
      {
        label: 'Record unfiled cover',
        text: 'Use the Record unfiled cover button at the top when covering a class whose leave was not filed in advance.',
      },
      {
        label: 'Leaves tab',
        text: 'Lists all filed leaves with Covered count, Status, Open day (jumps to Coverage), Edit, and Cancel.',
      },
      {
        label: 'Service credits tab',
        text: 'Tracks Periods Covered, Earned (Hours), Off-set Used (Hours), and Balance (School Year). Credit balances reset to zero at the start of each new school year. Click Details for a teacher’s class-by-class log.',
      },
    ],
    keywords: ['substitutions', 'file leave', 'coverage', 'suggest for all open', 'service credits', 'off-set leave', 'print slip', 'unfiled cover'],
  },
  {
    id: '7.1',
    partId: 'part-7',
    partNumber: 'Part 7',
    partTitle: 'System & Admin',
    title: '7.1 Rooms Management',
    page: 50,
    whoUsesThis: 'Everyone who can view rooms; Super Admin or authorized editors (Add/Edit Rooms)',
    roles: ['super-admin', 'department-head', 'registrar', 'viewer'],
    summary:
      'Manage classrooms, laboratories, library, gymnasium, and other campus rooms along with building, floor, and seating capacity.',
    bullets: [
      {
        label: 'Filter by type',
        text: 'Use the room type tags (Classroom, Laboratory, Library, Gymnasium, Other) or search by room code, name, or building.',
      },
      {
        label: 'Deactivate vs. Edit',
        text: 'Click + Add Room to register a room, Edit to change capacity/notes, or Deactivate to mark a room unavailable without deleting history.',
      },
    ],
    keywords: ['rooms', 'classroom', 'laboratory', 'capacity', 'deactivate room'],
  },
  {
    id: '7.2',
    partId: 'part-7',
    partNumber: 'Part 7',
    partTitle: 'System & Admin',
    title: '7.2 Previous S.Y. and the Archive',
    page: 50,
    pageEnd: 53,
    whoUsesThis: 'Everyone with access to historical records',
    roles: ['super-admin', 'registrar', 'department-head', 'class-adviser', 'viewer'],
    summary:
      'Every closed school year stays preserved in the read-only archive. Review historical enrollment numbers, master lists, schedules, teacher loads, and substitutions without risking accidental edits.',
    steps: [
      'Click Previous S.Y. in the left menu (or use the Viewing School Year switcher at bottom left).',
      'Click the card for the past school year you want to inspect.',
      'An orange bar appears at the top: "Viewing past data ... Read-only historical view". All pages from Dashboard to Substitutions now reflect that past year.',
      'Use the print or export buttons on any page to download historical reports for compliance or analysis.',
      'When finished, click Return to S.Y. 2026-2027 in the orange bar or Back to Current S.Y.',
    ],
    callouts: [
      {
        type: 'important',
        content:
          'Past years are strictly read only. You cannot add, edit, or delete records while the orange bar is visible. Return to the current school year before doing daily work.',
      },
    ],
    keywords: ['previous sy', 'archive', 'orange bar', 'read only', 'past records', 'compliance', 'historical'],
  },
  {
    id: '7.3',
    partId: 'part-7',
    partNumber: 'Part 7',
    partTitle: 'System & Admin',
    title: '7.3 School Years & Initialization',
    page: 53,
    pageEnd: 54,
    whoUsesThis: 'Super Admin only (Registrar does not have Add / Switch School Years permission)',
    roles: ['super-admin'],
    summary:
      'Create a new school year, set it as Current, and Initialize it to archive the previous year and prepare fresh sections and schedules.',
    tables: [
      {
        caption: 'What Happens When You Click Initialize',
        headers: ['System Area', 'Effect of Initialization'],
        rows: [
          ['Admissions', 'Any remaining Pending applications are withdrawn (must re-apply in new SY).'],
          ['Master List', 'All active enrollment records are preserved in the old year archive.'],
          ['Teacher Loads', "Each teacher's subjects, advisory grade level, and sections are archived."],
          ['Transferred-Out Records', 'Kept under the old school year for historical tracking.'],
          ['Class Schedules', 'All old schedules are deactivated; new timetables must be built for the new year.'],
          ['Sections', 'Old sections are archived; new sections must be created for the new year.'],
          ['Student Records', 'Learner profiles carry over; only current enrollment status and section are reset.'],
        ],
      },
    ],
    callouts: [
      {
        type: 'important',
        content:
          'Initialize ONLY the new school year—never click Initialize or Set as Current on an old year. Finish or resolve all Pending admissions before initializing, as pending ones will be withdrawn.',
      },
    ],
    keywords: ['school years', 'initialize', 'set as current', 'new school year', 'pending withdrawn'],
  },
  {
    id: '7.4',
    partId: 'part-7',
    partNumber: 'Part 7',
    partTitle: 'System & Admin',
    title: '7.4 User Management, Roles & Permissions',
    page: 54,
    pageEnd: 57,
    whoUsesThis: 'Super Admin (and roles granted View / Add / Edit User Accounts)',
    roles: ['super-admin'],
    summary:
      'Controls who can sign in, what pages they see, and what actions each role can perform across two tabs: User Accounts and Roles & Permissions.',
    bullets: [
      {
        label: 'Account actions',
        text: '+ Add User, Change Role, Access (per-page access), Change Password, Deactivate/Activate, and Delete.',
      },
      {
        label: 'Roles & Permissions tab',
        text: 'Select a role on the left to inspect or toggle its 32 granular permissions on the right, then click Save Permissions.',
      },
    ],
    callouts: [
      {
        type: 'tip',
        content:
          'When a student volunteer or temporary encoder finishes enrollment duty, click Deactivate instead of Delete. It is safer and allows you to click Activate next school year.',
      },
    ],
    keywords: ['user management', 'roles', 'permissions', 'deactivate', 'change password', 'access', 'missing button'],
  },
  {
    id: '7.5',
    partId: 'part-7',
    partNumber: 'Part 7',
    partTitle: 'System & Admin',
    title: '7.5 Parent Portal, About & Settings',
    page: 57,
    pageEnd: 58,
    whoUsesThis: 'Staff answering parent inquiries (Parent Portal) and all users (About / Settings)',
    roles: ['super-admin', 'registrar', 'department-head', 'class-adviser', 'data-encoder', 'viewer'],
    summary:
      'Use Parent Portal at the office counter to quickly verify a child’s section, adviser, room, and admission progress, or customize your own Light/Dark/Device theme in Settings.',
    steps: [
      'Click Parent Portal in the left menu.',
      'Type the learner’s 12-digit LRN (from Report Card / Form 138) or first/last name.',
      'Click Search and choose the matching learner to display their section, adviser, room assignment, and 4-step admission status.',
    ],
    bullets: [
      {
        label: 'About page',
        text: 'Displays system version (v2.0.2), active school year, platform/hosting details, and feature summary.',
      },
      {
        label: 'Settings page',
        text: 'Choose Light, Dark, or Device appearance mode and pick a personal accent color circle.',
      },
    ],
    keywords: ['parent portal', 'form 138', 'lrn lookup', 'settings', 'dark mode', 'theme', 'about', 'v2.0.2'],
  },
];

export const QUICK_TASKS: QuickTask[] = [
  { id: 'qt-1', goal: 'See how many students are enrolled', destination: 'Dashboard (Overview & Grades tabs)', sectionId: '2.1', page: 10 },
  { id: 'qt-2', goal: 'Find a student record', destination: 'Student Records, or Admission search box', sectionId: '3.3', page: 15 },
  { id: 'qt-3', goal: 'Enroll a brand-new student', destination: 'Admission > + New Application', sectionId: '4.3', page: 20 },
  { id: 'qt-4', goal: 'Confirm a promoted student', destination: 'Admission > View (4 steps)', sectionId: '4.4', page: 23 },
  { id: 'qt-5', goal: 'Enroll one late student quickly', destination: 'Promotion & Rollover > Quick Enroll', sectionId: '3.1', page: 14 },
  { id: 'qt-6', goal: 'Print a list of students in a section', destination: 'Master List > Save as PDF / Excel', sectionId: '3.5', page: 18 },
  { id: 'qt-7', goal: 'Ask another school for an SF10', destination: 'Admission > Print SF10 Requests', sectionId: '4.6', page: 29 },
  { id: 'qt-8', goal: 'Record that a student transferred out', destination: 'Student Records > Open student profile', sectionId: '3.3', page: 17 },
  { id: 'qt-9', goal: 'Print a class timetable', destination: 'Class Schedule > Save as PDF', sectionId: '5.1', page: 38 },
  { id: 'qt-10', goal: 'Find a teacher’s teaching load', destination: 'Staff > Teachers > Click row', sectionId: '6.1', page: 42 },
  { id: 'qt-11', goal: 'Cover for an absent teacher', destination: 'Staff > Substitutions > + File leave', sectionId: '6.3', page: 46 },
  { id: 'qt-12', goal: 'Add a user or change a role', destination: 'System > User Management', sectionId: '7.4', page: 54 },
  { id: 'qt-13', goal: 'Look at last year’s records (archive)', destination: 'Previous S.Y. or bottom-left switcher', sectionId: '7.2', page: 50 },
  { id: 'qt-14', goal: 'Start a new school year', destination: 'System > School Years', sectionId: '7.3', page: 53 },
];

export const COMMON_PROBLEMS: CommonProblem[] = [
  {
    id: 'cp-signin',
    category: 'access',
    problem: 'I cannot sign in to my account',
    symptom: 'Invalid credentials message, password rejected, or login fails at cnhs-system.vercel.app.',
    cause: 'Typo in email/password, Caps Lock enabled, wrong email address, or account was deactivated after enrollment.',
    resolutionSteps: [
      'Confirm you are on cnhs-system.vercel.app and check your email address spelling.',
      'Click the eye icon inside the password box to verify what you typed.',
      'Click Forgot password? directly beneath the password field to reset.',
      'If your account was temporarily deactivated (common for Data Encoders/volunteers), ask your Super Admin to reactivate it in User Management.',
    ],
    escalateTo: 'Super Admin',
    sectionId: '1.1',
    page: 6,
  },
  {
    id: 'cp-missing-ui',
    category: 'access',
    problem: 'A page or button is missing from my screen',
    symptom: 'Menu items (like Master List, School Years, or Add Period) or action buttons do not appear.',
    cause: 'Your assigned Role does not include that permission (e.g., Data Encoders cannot view Master List or Promote Students; Registrars cannot edit Schedules or School Years).',
    resolutionSteps: [
      'Check the Role Permission Matrix to see whether your role includes the feature.',
      'Make sure you are not viewing an archived Past S.Y. (orange read-only bar hides edit actions).',
      'If you genuinely need access for your duties, ask your Super Admin to review your role or per-page Access in User Management.',
    ],
    escalateTo: 'Super Admin',
    sectionId: '7.4',
    page: 55,
  },
  {
    id: 'cp-numbers-differ',
    category: 'records',
    problem: 'The numbers on two pages are different',
    symptom: 'Dashboard Total Enrolled does not match Admission (All) or Student Records total count.',
    cause: 'Each page intentionally counts a different population—they are supposed to differ.',
    resolutionSteps: [
      'Dashboard > Total Enrolled counts only students who are Active in the current school year.',
      'Admission > All counts every application, including Pending, Active, Withdrawn, and Dropped.',
      'Student Records counts all learner profiles in the database across all school years.',
      'Also remember: promoting a student in Promotion & Rollover does not count them as Enrolled until Admission finishes all 4 steps.',
    ],
    sectionId: '2.1',
    page: 12,
  },
  {
    id: 'cp-lost-records',
    category: 'records',
    problem: 'Where did last year’s records go?',
    symptom: 'Old sections, schedules, or enrollments from the previous school year seem gone after opening a new year.',
    cause: 'Nothing was deleted—when a new school year is initialized, old records move cleanly into the read-only Archive.',
    resolutionSteps: [
      'Click Previous S.Y. in the left sidebar (or click Viewing School Year at the bottom left).',
      'Select the earlier school year card (e.g., S.Y. 2025-2026).',
      'Confirm the orange bar appears at the top ("Viewing past data... Read-only view").',
      'Browse Dashboard, Master List, Class Schedule, or Substitutions as they were, and export PDFs/Excel if needed.',
    ],
    sectionId: '7.2',
    page: 50,
  },
  {
    id: 'cp-no-new-data',
    category: 'records',
    problem: 'I do not see the new students or new sections',
    symptom: 'Newly created sections or newly enrolled students are missing, or numbers look empty/outdated.',
    cause: 'The Viewing School Year switcher at the bottom left is still set to an earlier school year.',
    resolutionSteps: [
      'Look at the very bottom left of the dark sidebar under Viewing School Year.',
      'Check if an orange "Viewing past data" bar is visible across the top of the screen.',
      'Click Return to Current S.Y. in the orange bar, or switch the bottom-left dropdown back to S.Y. 2026-2027 (Current).',
    ],
    sectionId: '1.3',
    page: 9,
  },
  {
    id: 'cp-no-section',
    category: 'enrollment',
    problem: 'A student is not in any section',
    symptom: 'A learner appears in Student Records or was promoted, but does not show up on a section Master List.',
    cause: 'The student either stopped before Step 4 (Choose Section & Enroll) in Admission, or was carried over without a section assignment.',
    resolutionSteps: [
      'Open Students > Student Records and click the No Section filter button near the search bar.',
      'Alternatively, check Admission and filter for Pending, Assessment, or Documents.',
      'Complete Step 4 in Admission or open the student profile and click Move to Another Section to place them in an Open section.',
    ],
    sectionId: '3.3',
    page: 15,
  },
  {
    id: 'cp-missing-sf10',
    category: 'enrollment',
    problem: 'Students are missing from a bulk SF10 request letter',
    symptom: 'A transferee or Grade 7 student does not appear when selecting their previous school under Print SF10 Requests.',
    cause: 'Their Previous / Source School field is blank, so the system grouped them under "Needs Attention: No School Specified".',
    resolutionSteps: [
      'In Print SF10 Requests, scroll to the bottom of the Select Source School dropdown to see if the student count appears under No School Specified.',
      'Open Student Records, find the student, and click Edit Student.',
      'Fill in their exact Previous School / Source School name and save.',
      'Return to Admission > Print SF10 Requests and generate the letter again.',
    ],
    sectionId: '4.6',
    page: 30,
  },
  {
    id: 'cp-csv-dates',
    category: 'enrollment',
    problem: 'Bulk CSV import rejects dates or grade levels',
    symptom: 'Preview screen flags invalid date_of_birth or grade_level rows during Bulk Student Import.',
    cause: 'Spreadsheet software (like Excel) automatically reformatted YYYY-MM-DD dates into MM/DD/YYYY, or text like "Grade 7" was entered instead of a plain number.',
    resolutionSteps: [
      'Download a fresh copy via Download Template CSV inside the Bulk Import modal.',
      'Format date_of_birth strictly as YYYY-MM-DD (example: 2013-05-24). Set the column format to Plain Text in your spreadsheet.',
      'Enter grade_level as a single number only: 0 for Kinder, 1 to 12 for Grades 1–12.',
      'Verify sex is strictly Male or Female, then re-upload and inspect the preview.',
    ],
    sectionId: '4.5',
    page: 28,
  },
  {
    id: 'cp-teacher-busy',
    category: 'schedule',
    problem: 'Schedule slot shows "Teacher busy" or timetable needs recovery',
    symptom: 'Cannot assign a teacher to a time cell, or accidental changes were made to a section timetable.',
    cause: 'The teacher is already assigned to another section at that exact day and time, or an unsaved schedule mistake occurred.',
    resolutionSteps: [
      'In Add Class Period, check the color legend: peach/pink "Teacher busy" cells mean that teacher already teaches another section then.',
      'Pick an empty white slot (+) or choose another qualified teacher with available load under Staff > Teachers.',
      'If a timetable was accidentally cleared or scrambled, click Undo immediately or use Restore / Clear > Restore from file... with your latest .json Checkpoint.',
    ],
    sectionId: '5.1',
    page: 37,
  },
  {
    id: 'cp-mistake',
    category: 'access',
    problem: 'I clicked something by mistake (wrong promotion, delete, or initialize)',
    symptom: 'Wrong student promoted, wrong status clicked, or unsure if a destructive action happened.',
    cause: 'Clicking additional buttons to "undo" can overwrite or worsen record states.',
    resolutionSteps: [
      'STOP immediately—do not click more buttons or try to delete records to start over.',
      'Note the student name/LRN, the page you were on, and the exact button you clicked.',
      'Inform the School Registrar or Super Admin right away so they can safely correct the record.',
    ],
    escalateTo: 'School Registrar or Super Admin',
    sectionId: '4.7',
    page: 32,
  },
];

export const DIAGNOSTIC_TREE: Record<string, DiagnosticStep> = {
  start: {
    id: 'start',
    question: 'What kind of issue are you running into right now?',
    helperText: 'Select the symptom closest to what you see on screen.',
    options: [
      { label: 'I cannot sign in, or a page/button is missing', nextStepId: 'access-branch' },
      { label: 'Students, sections, or past records are missing or numbers look wrong', nextStepId: 'records-branch' },
      { label: 'Enrollment, CSV Bulk Import, or SF10 letter trouble', nextStepId: 'enrollment-branch' },
      { label: 'Class schedule conflicts or accidental changes', nextStepId: 'schedule-branch' },
    ],
  },
  'access-branch': {
    id: 'access-branch',
    question: 'Which access problem matches your screen?',
    options: [
      {
        label: 'Login fails or I forgot my password',
        outcome: {
          title: 'Reset password or check account activation',
          explanation: 'Make sure you are visiting cnhs-system.vercel.app with the exact email assigned by your administrator.',
          steps: [
            'Use the eye icon in the password box to check for typos or Caps Lock.',
            'Click Forgot password? directly below the password field.',
            'If you are a volunteer or Data Encoder whose account was deactivated after enrollment, ask your Super Admin to click Activate in User Management.',
          ],
          sectionId: '1.1',
          page: 6,
          escalateTo: 'Super Admin',
        },
      },
      {
        label: 'I signed in, but a sidebar page or Edit/Add button is missing',
        nextStepId: 'missing-ui-check',
      },
      {
        label: 'I clicked something by mistake and want to fix it',
        outcome: {
          title: 'Stop clicking and report to the Registrar',
          explanation: 'Trying to fix mistakes by clicking Delete Record or extra buttons can permanently erase history.',
          steps: [
            'Leave the screen as-is and write down the student LRN/name and what was clicked.',
            'Contact your Registrar or Super Admin immediately.',
          ],
          callout: {
            type: 'careful',
            content: 'Never click Delete Record to fix a mistake. Use Reject (in Admission) or Transferred Out / Dropped / Withdrawn (in Student Records).',
          },
          sectionId: '4.7',
          page: 32,
          escalateTo: 'School Registrar or Super Admin',
        },
      },
    ],
  },
  'missing-ui-check': {
    id: 'missing-ui-check',
    question: 'Do you see an orange bar at the top of the screen saying "Viewing past data"?',
    options: [
      {
        label: 'Yes, there is an orange bar at the top',
        outcome: {
          title: 'Switch back to the Current School Year',
          explanation: 'Past school years are strictly read-only. Edit, Add, and Delete buttons are intentionally hidden while viewing archived data.',
          steps: [
            'Click Return to S.Y. 2026-2027 on the right side of the orange bar.',
            'Or change the Viewing School Year dropdown at the bottom left of the sidebar back to (Current).',
          ],
          sectionId: '1.3',
          page: 9,
        },
      },
      {
        label: 'No orange bar — I am in the current school year',
        outcome: {
          title: 'Restricted by your Role Permissions',
          explanation: 'Each role sees only the pages enabled in User Management (for example, Data Encoders cannot view Master List or Promote Students; Registrars cannot edit Schedules, Sections, or School Years).',
          steps: [
            'Verify what your role covers in the Role & Permission Explorer.',
            'If your duties require that feature, ask your Super Admin to update your role or Access permissions under System > User Management.',
          ],
          sectionId: '7.4',
          page: 55,
          escalateTo: 'Super Admin',
        },
      },
    ],
  },
  'records-branch': {
    id: 'records-branch',
    question: 'What looks missing or mismatched?',
    options: [
      {
        label: 'New students or new sections do not appear at all',
        outcome: {
          title: 'Check the bottom-left School Year Switcher',
          explanation: 'You are likely viewing a previous school year in the sidebar switcher.',
          steps: [
            'Check Viewing School Year at the bottom left of the menu.',
            'Switch it back to S.Y. 2026-2027 (Current).',
            'If the student was only promoted and not yet confirmed in Admission, open Admission and complete Step 4.',
          ],
          sectionId: '1.3',
          page: 9,
        },
      },
      {
        label: 'Dashboard Total Enrolled does not match Admission or Student Records',
        outcome: {
          title: 'Expected behavior — each page counts a different set',
          explanation: 'Total numbers across Dashboard, Admission, and Student Records are designed to count different groups.',
          steps: [
            'Dashboard > Total Enrolled = Active students in the current school year only.',
            'Admission > All = Every application (Pending, Assessment, Documents, Enrolled, Withdrawn, Dropped).',
            'Student Records = All learner profiles across every school year.',
          ],
          sectionId: '2.1',
          page: 12,
        },
      },
      {
        label: 'I need to find records from last school year',
        outcome: {
          title: 'Open the Previous S.Y. Archive',
          explanation: 'Nothing is lost when a new year starts—all past rosters, schedules, and teacher loads remain archived.',
          steps: [
            'Click Previous S.Y. in the left menu.',
            'Select the past school year card (e.g., S.Y. 2025-2026).',
            'Browse any page in read-only mode and use Export / Print buttons as needed.',
          ],
          sectionId: '7.2',
          page: 50,
        },
      },
    ],
  },
  'enrollment-branch': {
    id: 'enrollment-branch',
    question: 'Where in the enrollment workflow are you stuck?',
    options: [
      {
        label: 'A student is missing from a section or Master List',
        outcome: {
          title: 'Locate unplaced learners via "No Section" or Admission',
          explanation: 'A promoted or newly added student will not appear in a Master List until Step 4 (Choose Section & Enroll) is finished.',
          steps: [
            'Go to Student Records and click the No Section button to list everyone without a section.',
            'Or open Admission and check the Pending / Assessment / Documents cards.',
            'Advance them through Step 4 into an Open section (avoid Full sections).',
          ],
          sectionId: '3.3',
          page: 15,
        },
      },
      {
        label: 'Students are missing from the Bulk SF10 Request Letter',
        outcome: {
          title: 'Check "Needs Attention: No School Specified"',
          explanation: 'The bulk letter generator groups learners by Source School. Anyone missing a source school cannot be included.',
          steps: [
            'In Print SF10 Requests, check the bottom of the dropdown for No School Specified.',
            'Open those students in Student Records, click Edit Student, fill in their Previous/Source School, and save.',
            'Re-open Print SF10 Requests to generate the letter.',
          ],
          sectionId: '4.6',
          page: 30,
        },
      },
      {
        label: 'Bulk CSV Import shows validation errors',
        outcome: {
          title: 'Fix CSV date_of_birth and grade_level formatting',
          explanation: 'Excel often converts dates to MM/DD/YYYY, and grade_level must be numeric.',
          steps: [
            'Ensure date_of_birth is strictly YYYY-MM-DD (e.g., 2013-05-24).',
            'Ensure grade_level is a plain number (0 for Kinder, 1–12 for Grades 1–12).',
            'Ensure sex is exactly Male or Female, and required columns (last_name, first_name) are not blank.',
          ],
          sectionId: '4.5',
          page: 28,
        },
      },
    ],
  },
  'schedule-branch': {
    id: 'schedule-branch',
    question: 'What schedule issue are you seeing?',
    options: [
      {
        label: 'A time slot is marked "Teacher busy" or blocked',
        outcome: {
          title: 'Teacher conflict or Global Period lock',
          explanation: 'Cells marked Teacher busy mean that teacher already teaches another section at that time. Global Period cells (Lunch, Recess, ARAL) can only be edited in the top Global Periods box.',
          steps: [
            'Choose a white (+) slot where the teacher is free, or pick another teacher.',
            'Check Staff > Teachers to ensure the teacher has not exceeded the 30h/week teaching limit.',
            'To adjust Recess, Lunch, or ARAL blocks, use Edit in the top Global Periods box.',
          ],
          sectionId: '5.1',
          page: 37,
        },
      },
      {
        label: 'Accidental timetable edit or cleared schedule',
        outcome: {
          title: 'Use Undo or Restore from a .json Checkpoint',
          explanation: 'Class Schedule supports Undo/Redo as well as full `.json` checkpoint restores with automatic conflict scanning.',
          steps: [
            'For a single recent edit, click Undo in the schedule toolbar.',
            'For larger recovery, click Restore / Clear > Restore from file... and pick your saved .json checkpoint.',
          ],
          sectionId: '5.1',
          page: 38,
        },
      },
    ],
  },
};

export const ROLE_PROFILES: RoleProfile[] = [
  {
    id: 'super-admin',
    name: 'Super Admin',
    permissionsSummary: '28 of 28 core permissions (Full access)',
    description: 'School system administrator responsible for school years, user accounts, role permissions, and full oversight.',
    canDo: [
      'Create, switch, and Initialize School Years (Part 7.3)',
      'Create/deactivate User Accounts and configure Roles & Permissions (Part 7.4)',
      'Manage Rooms, Sections, Class Schedules, Teachers, Staff, and Substitutions',
      'Promote students, process Admissions, edit Student Records, and export Master Lists',
    ],
    cannotDo: ['No system restrictions; exercise extra caution when initializing school years or deleting records.'],
    recommendedGuides: [
      { label: 'School Years & Initialization', sectionId: '7.3' },
      { label: 'User Management & Permissions', sectionId: '7.4' },
      { label: 'Rooms Management', sectionId: '7.1' },
    ],
  },
  {
    id: 'registrar',
    name: 'Registrar',
    permissionsSummary: '19 of 32 permissions enabled',
    description: 'Manages student promotion, admissions, learner records, credential checklists, transfers, and official Master Lists.',
    canDo: [
      'Run Promotion & Rollover and Quick Enroll (Part 3.1)',
      'Add, view, and process Admissions & print SF10 Request Letters (Part 3.2, 4.6)',
      'View and edit Student Records, update Credential Checklists, and manage Transferred Out (Part 3.3, 3.4)',
      'View and export official Master Lists to PDF/Excel (Part 3.5)',
      'View Dashboard, Parent Portal, Class Schedule, Sections, Teachers, Staff, Rooms, and School Years',
    ],
    cannotDo: [
      'Cannot add or edit Class Schedules, Sections, Rooms, Teachers, Staff, or Users',
      'Cannot manage Substitutions or Leaves',
      'Cannot add, switch, or Initialize School Years',
    ],
    recommendedGuides: [
      { label: 'Promotion & Rollover', sectionId: '3.1' },
      { label: 'Student Records & Credentials', sectionId: '3.3' },
      { label: 'Transferred Out & Grade 10', sectionId: '3.4' },
      { label: 'Master List Export', sectionId: '3.5' },
    ],
  },
  {
    id: 'department-head',
    name: 'Department Head',
    permissionsSummary: '17 permissions enabled',
    description: 'Builds weekly section timetables, manages DepEd subject lists, sections, teacher profiles, and substitutions.',
    canDo: [
      'Build and edit weekly Class Schedules, Global Periods, and Subject Lists (Part 5.1)',
      'Save and restore .json schedule Checkpoints (Part 5.1)',
      'Create and edit Sections, advisers, rooms, and capacities (Part 5.2)',
      'Add/edit Teachers, monitor 30h/week load limits, and manage Substitutions (Part 6.1, 6.3)',
    ],
    cannotDo: [
      'Does not manage School Year initialization or User Management permissions (unless granted by Super Admin)',
    ],
    recommendedGuides: [
      { label: 'Class Schedule & Checkpoints', sectionId: '5.1' },
      { label: 'Sections & Capacity', sectionId: '5.2' },
      { label: 'Teachers & 30h Load', sectionId: '6.1' },
      { label: 'Substitutions & Service Credits', sectionId: '6.3' },
    ],
  },
  {
    id: 'class-adviser',
    name: 'Class Adviser',
    permissionsSummary: '13 permissions enabled',
    description: 'Views students in their section and manages their assigned section schedule.',
    canDo: [
      'View Dashboard and student information for their section',
      'View Master List and manage their own section timetable (as configured by Super Admin)',
      'Look up enrollment details via Parent Portal and view Past S.Y. archive',
    ],
    cannotDo: [
      'Cannot initialize School Years, manage User Accounts, or perform bulk school-wide administration',
    ],
    recommendedGuides: [
      { label: 'The Dashboard', sectionId: '2.1' },
      { label: 'Master List', sectionId: '3.5' },
      { label: 'Class Schedule', sectionId: '5.1' },
    ],
  },
  {
    id: 'data-encoder',
    name: 'Data Encoder / Student Volunteer',
    permissionsSummary: '7 of 32 permissions enabled',
    description: 'Authorized staff or SSG student volunteers assisting with enrollment intake and the 4-step admission verification.',
    canDo: [
      'Add new admission applications (+ New Application) and run Bulk CSV Import (Part 4.3, 4.5)',
      'Process applicants through Steps 1–4 until Enrolled in an Open section (Part 4.4)',
      'View Dashboard and look up inquiries in Parent Portal (Part 2.1, 7.5)',
    ],
    cannotDo: [
      'Cannot run Promotion & Rollover',
      'Cannot view or export the official Master List',
      'Cannot manage Class Schedules, Sections, Teachers, Staff, Rooms, School Years, or Users',
    ],
    recommendedGuides: [
      { label: 'Privacy First & Encoder Role', sectionId: '4.1' },
      { label: 'Add New Application (3 Paths)', sectionId: '4.3' },
      { label: 'Move Through the 4 Steps', sectionId: '4.4' },
      { label: 'Bulk CSV Import Spec', sectionId: '4.5' },
    ],
  },
  {
    id: 'viewer',
    name: 'Viewer',
    permissionsSummary: '15 permissions enabled (Read-only)',
    description: 'Read-only access across most pages for oversight, auditing, or reference without editing capabilities.',
    canDo: [
      'View Dashboard, Master Lists, Class Schedules, Sections, Teachers, Rooms, and Previous S.Y. archive',
      'Look up enrollment status in Parent Portal',
    ],
    cannotDo: [
      'Cannot add, edit, promote, enroll, or delete records across the system',
    ],
    recommendedGuides: [
      { label: 'The Dashboard', sectionId: '2.1' },
      { label: 'Master List', sectionId: '3.5' },
      { label: 'Previous S.Y. Archive', sectionId: '7.2' },
    ],
  },
];

export const SCHOOL_YEAR_PHASES: SchoolYearPhase[] = [
  {
    id: 'phase-1',
    phaseNumber: 1,
    title: 'Open the New School Year',
    suggestedOwner: 'Super Admin',
    timing: 'Complete all steps on the same day after closing old pending admissions',
    pages: 'Page 59 (see 7.3)',
    summary:
      'Before creating the new year, finish or decide on every Pending application, export old Master Lists/schedules, and record all transfers/drops/withdrawals.',
    steps: [
      'Go to System > School Years and click + New School Year (e.g., 2027-2028).',
      'Find the new year in the table and click Set as Current.',
      'Click Initialize on the NEW year (saves old records to the archive and resets schedules/sections for the new term).',
      'Verify the bottom-left switcher displays the new year with (Current).',
    ],
    callout: {
      type: 'important',
      content: 'Never click Initialize on the old school year. Any Pending applications still left open will be automatically withdrawn upon initialization.',
    },
    checklist: [
      { id: 'p1-1', label: 'Old pending admissions resolved & old Master Lists exported' },
      { id: 'p1-2', label: 'New school year created (+ New School Year)' },
      { id: 'p1-3', label: 'New school year Set as Current & Initialized' },
      { id: 'p1-4', label: 'Left menu switcher shows new S.Y. (Current)' },
    ],
    relatedSectionId: '7.3',
  },
  {
    id: 'phase-2',
    phaseNumber: 2,
    title: 'Set Up the School',
    suggestedOwner: 'Super Admin & Department Heads',
    timing: 'Before building schedules and before student promotion',
    pages: 'Pages 59–60 (see 7.1, 6.1, 6.2, 7.4, 5.2)',
    summary:
      'Prepare rooms, faculty, user accounts, and new class sections—students need sections created before Promotion & Rollover can run.',
    steps: [
      'Rooms (7.1): Add new rooms and deactivate rooms no longer in use.',
      'Teachers & Staff (6.1, 6.2): Add incoming personnel and update/deactivate those who left.',
      'User Management (7.4): Create accounts for new staff and enrollment volunteers; deactivate unused accounts.',
      'Sections (5.2): Click + Add Section for every section (grade, name, adviser, room, capacity).',
    ],
    checklist: [
      { id: 'p2-1', label: 'Rooms updated and inactive rooms deactivated' },
      { id: 'p2-2', label: 'Teachers and Staff & Admins rosters updated' },
      { id: 'p2-3', label: 'User accounts and volunteer encoder roles ready' },
      { id: 'p2-4', label: 'All new sections created with advisers and capacities' },
    ],
    relatedSectionId: '5.2',
  },
  {
    id: 'phase-3',
    phaseNumber: 3,
    title: 'Build the Schedule',
    suggestedOwner: 'Department Heads & Super Admin',
    timing: 'Before classes start',
    pages: 'Page 60 (see 5.1, 6.1)',
    summary:
      'Configure DepEd subject lists, lock school-wide Global Periods, build every section’s timetable, and verify teacher weekly limits.',
    steps: [
      'Open Class Schedule and verify the subject list in Manage Subjects.',
      'Set up Global Periods (Break/Recess, Lunch Break, ARAL, Intervention/Remediation).',
      'Build the Monday–Friday timetable section by section.',
      'Open Staff > Teachers to confirm no teacher exceeds the 30h/week default limit.',
      'Use Save Checkpoint (.json) before major changes, and export PDFs for sections and teachers.',
    ],
    checklist: [
      { id: 'p3-1', label: 'Global periods configured across sections' },
      { id: 'p3-2', label: 'Every section has a complete weekly timetable' },
      { id: 'p3-3', label: 'No teacher exceeds 30h/week teaching load limit' },
      { id: 'p3-4', label: 'Section & teacher schedules exported as PDF and checkpoint saved' },
    ],
    relatedSectionId: '5.1',
  },
  {
    id: 'phase-4',
    phaseNumber: 4,
    title: 'Enroll Students',
    suggestedOwner: 'Registrar (Promotion) & Data Encoders / Volunteers (Admission)',
    timing: 'Enrollment period (Promotion first, then Admission)',
    pages: 'Page 60 (see 3.1, Part 4, 3.5, 4.6)',
    summary:
      'First promote returning learners from last year, then run every promoted and new learner through the 4-step Admission pipeline.',
    steps: [
      'Promotion & Rollover (3.1): Registrar promotes last year’s students by source SY, grade, section, and target section.',
      'Admission (4.4): Data Encoders move each promoted student through Steps 1–4 until Enrolled.',
      'New learners (4.3, 4.5): Add Grade 7, Transferee, and Returning applicants via + New Application or Bulk Import.',
      'Late enrollees (3.1): Use Quick Enroll on the Promotion page.',
      'Verify rosters in Master List and Dashboard, and send SF10 Request Letters (4.6).',
    ],
    checklist: [
      { id: 'p4-1', label: 'Returning students promoted from previous S.Y.' },
      { id: 'p4-2', label: 'All promoted & new students finished 4-step Admission' },
      { id: 'p4-3', label: 'Master Lists & Dashboard numbers verified' },
      { id: 'p4-4', label: 'SF10 request letters printed for feeder/previous schools' },
    ],
    relatedSectionId: '4.4',
  },
  {
    id: 'phase-5',
    phaseNumber: 5,
    title: 'During the School Year',
    suggestedOwner: 'Registrar, Department Heads, Admin',
    timing: 'Ongoing daily operations',
    pages: 'Page 61',
    summary:
      'Handle teacher absences, mid-year transfers or section moves, capacity alerts, parent inquiries, and staff departures cleanly.',
    steps: [
      'Absent teacher → Substitutions (6.3): File leave, assign free cover teachers, print cover slips.',
      'Student leaves → Student Records (3.3): Open profile and click Transferred Out, Dropped, or Withdrawn (never Delete).',
      'Track credentials sent → Transferred Out (3.4): Mark documents as sent until All Returned.',
      'Student changes section → Student Records (3.3): Click Move to Another Section.',
      'Parent asks about child → Parent Portal (7.5): Search by 12-digit LRN or name.',
      'Staff member leaves → User Management (7.4): Click Deactivate on their login account.',
    ],
    checklist: [
      { id: 'p5-1', label: 'Teacher leaves & substitutions logged weekly' },
      { id: 'p5-2', label: 'Transfers, drops, and section moves recorded promptly' },
      { id: 'p5-3', label: 'Exited staff/volunteer accounts deactivated' },
    ],
    relatedSectionId: '6.3',
  },
  {
    id: 'phase-6',
    phaseNumber: 6,
    title: 'Close the School Year',
    suggestedOwner: 'Registrar & Super Admin',
    timing: 'End of school year before starting Phase 1 again',
    pages: 'Page 61 (see 3.5, 3.4, 6.1, 7.2)',
    summary:
      'Complete all student records, export official Master Lists, Schedules, and Service Credits as backups, and process Grade 10 completer credentials.',
    steps: [
      'Finish and export Master Lists (PDF or Excel) for every section (3.5).',
      'Process Grade 10 completers’ credentials in Transferred Out (3.4).',
      'Review Teacher Load History (6.1) and export Service Credits (6.3).',
      'Verify zero students are left in No Section (3.3) and zero forgotten Pending applications remain (3.2).',
      'Back up exported PDFs/Excel files, then proceed back to Phase 1 for the next school year.',
    ],
    checklist: [
      { id: 'p6-1', label: 'Master Lists exported (PDF/Excel) for all sections' },
      { id: 'p6-2', label: 'Grade 10 completers’ credentials processed in Transferred Out' },
      { id: 'p6-3', label: 'No students left with No Section or forgotten Pending status' },
      { id: 'p6-4', label: 'Schedules & Service Credits exported; ready for Phase 1' },
    ],
    relatedSectionId: '3.5',
  },
];

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  { term: 'S.Y.', meaning: 'School Year, for example S.Y. 2026-2027.', page: 3, sectionId: '1.3' },
  { term: 'LRN', meaning: 'Learner Reference Number. The unique 12-digit number identifying each learner, printed on report cards.', page: 3, sectionId: '4.3' },
  { term: 'SF9 (Form 138)', meaning: "The learner's report card.", page: 3, sectionId: '4.4' },
  { term: 'SF10', meaning: "The learner's permanent academic record. It follows the learner from school to school.", page: 3, sectionId: '4.6' },
  { term: 'Section', meaning: 'A class group within a grade level, for example Grade 7 - SILVER.', page: 3, sectionId: '5.2' },
  { term: 'Adviser', meaning: 'The teacher assigned in charge of a section.', page: 3, sectionId: '5.2' },
  { term: 'Promotion', meaning: "Moving last year's students into the next grade level in the new school year (done before Admission).", page: 3, sectionId: '3.1' },
  { term: 'Admission', meaning: 'The 4-step workflow (Application → Assessment → Documents → Enrolled) confirming a student is fully enrolled.', page: 3, sectionId: '4.4' },
  { term: 'Initialize', meaning: 'Starting a new school year in the system: archives previous year records and resets sections/schedules for the new term.', page: 3, sectionId: '7.3' },
  { term: 'Archive', meaning: 'Saving closed school year records in Previous S.Y. so you can inspect them read-only without changing them.', page: 3, sectionId: '7.2' },
  { term: 'Role', meaning: 'Your account type (Super Admin, Registrar, Department Head, Class Adviser, Data Encoder, Viewer), which determines visible pages and allowed actions.', page: 3, sectionId: '7.4' },
  { term: 'Ancillary Time', meaning: 'Hours reserved each week for non-teaching school tasks outside the 30-hour teaching limit (DO 005, s. 2024).', page: 43, sectionId: '6.1' },
  { term: 'Off-Set Leave', meaning: 'Leave paid using earned substitution service credits: 1 hour away uses 1 hour of earned credit.', page: 49, sectionId: '6.3' },
  { term: 'Checkpoint (.json)', meaning: 'A downloadable backup file of one section, one grade, or the full school schedule that can be restored with conflict scanning.', page: 37, sectionId: '5.1' },
];

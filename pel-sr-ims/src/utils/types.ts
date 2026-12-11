// types.ts - Updated with Progress Tracking Types

// Existing Types
export type MovementType = "BackToFront" | "BackToStudent" | "FrontToBack" | "FrontToStudent" | "ShipmentToBack" | "ShipmentToFront" | "ShipmentToStudent";

export type Subject = "Math" | "English" | "Math Assessment" | "English Assessment";

// Shared vocabulary for building/parsing a SubmittedAction (used by Action.tsx's
// dropdowns/checkboxes, and by the voice-command parser so both stay in sync).
export const SUBJECTS: Subject[] = ["Math", "English", "Math Assessment", "English Assessment"];

// Assessment Tests: placement/diagnostic tests with their own level codes, Front-inventory
// only. They're a separate Subject rather than an extra level on Math/English.
export const MATH_ASSESSMENT_LEVELS = ["PK1", "PK2", "G1", "G2", "G3", "G4", "G5", "G6", "MS1"];
export const ENGLISH_ASSESSMENT_LEVELS = ["G1", "G2", "G3", "G4", "G5", "G6", "G7"];

export const MOVEMENTS: MovementType[] = [
  "BackToFront",
  "BackToStudent",
  "FrontToBack",
  "FrontToStudent",
  "ShipmentToBack",
  "ShipmentToFront",
  "ShipmentToStudent",
];

export const SUBSECTIONS = [
  "1-10",
  "11-20",
  "21-30",
  "31-40",
  "41-50",
  "51-60",
  "61-70",
  "71-80",
  "81-90",
  "91-100",
  "101-110",
];

export interface Student {
  id?: string; // Firestore doc id (students/{location}/students/{id}) — set by loadStudentsFromDB.
  location?: string; // Which location's "students" subcollection this came from, e.g. "san-ramon".
  firstName: string;
  lastName: string;
  father: string;
  mother: string;
  dateOfBirth?: string; // ISO date string (YYYY-MM-DD)
  school?: string;
  motherPhone?: string;
  fatherPhone?: string;
  motherEmail?: string;
  fatherEmail?: string;
  startingGrade?: string; // Grade when they first started (K, 1, 2, ..., 12)
  subjects_startDate_Map: Record<string, string>; // [subject]: Date as string
  hwkAssigned?: (string | HomeworkAssignment)[]; // Array of assignments (supports both old string[] and new format with dates)
  hwkHistory?: HomeworkHistoryEntry[]; // New field for detailed homework tracking
  studentCode?: string; // Short code printed/QR-encoded on the student's PEL Dollars ID card
  pelBalance?: number; // Denormalized cached balance; pelTransactions ledger is the source of truth
  pelBalanceUpdatedAt?: Date;
  status?: "active" | "inactive"; // Missing/undefined is treated as active
  inactiveSince?: string | null; // ISO date; set when marked inactive, cleared on reactivation
  [key: string]: any;
}

export interface GradeSkip {
  gradeSkipped: string; // e.g., "6" for 6th grade math
  subject: "Math" | "English";
  effectiveDate: string; // ISO date string when skip takes effect
}

export interface HomeworkAssignment {
  assignment: string; // e.g., "MG7 1-10"
  dateAssigned: Date; // Date when assignment was made (from log timestamp)
}

export interface HomeworkHistoryEntry {
  assignment: string; // e.g., "EG6 41-50"
  dateAssigned: Date;
  isLegacy?: boolean; // true for old string-only entries — dateAssigned is then a placeholder, not a real date
  level: string; // e.g., "EG6"
  range: string; // e.g., "41-50"
  subject: "Math" | "English";
}

export interface StudentProgress {
  studentId: string; // firstName + lastName as unique identifier
  firstName: string;
  lastName: string;
  mathProgress?: SubjectProgress;
  englishProgress?: SubjectProgress;
  lastUpdated: Date;
}

export interface SubjectProgress {
  subject: "Math" | "English";
  levelHistory: LevelProgress[];
  programStartDate: Date;
  currentLevel: string;
  estimatedMM1Date?: Date; // For Math only
  estimatedMH1Date?: Date; // For Math only
  estimatedCompletionDate: Date;
}

export interface LevelProgress {
  level: string; // e.g., "EG6"
  startDate: Date;
  endDate?: Date; // When they moved to next level
  estimatedCompletion: Date; // Calculated based on pace
  customMonthsToComplete?: number; // Manually set pace
  pagesCompleted: number; // Number of pages finished in this level
  isComplete: boolean;
}

export interface LogActionData {
  subject: string;
  level: string;
  range: string;
  movementType: MovementType;
  numOfCopies: number;
  studentFirstName?: string;
  studentLastName?: string;
}

export type LogEntry = {
  timeStamp: Date;
  userID: string;
  eventType: string;
  message: string;
  undoData?: LogActionData;
  isUndone?: boolean;
  undoneAt?: Date;
  undoneBy?: string;
};

export interface SubmittedAction {
  subject?: string | null;
  level: string;
  selectedSubsections: string[];
  movementMap: Record<string, string>;
  movementNumOfCopiesMap: Record<string, number>;
  toStudent: Student;
}

export interface InventoryData {
  [level: string]: Subsection[];
}

export interface Subsection {
  range: string;
  count: number;
}

export interface InsufficientSubsection {
  level: string;
  range: string;
  missingCount: number;
}

export interface Worker {
  firstName: string;
  lastName: string;
  initials: string;
  pin?: string;
  location?: string; // Which workers/{location} doc this came from — tagged by loadWorkersFromDB/loadWorkersForLocation.
  status?: "active" | "inactive"; // Missing/undefined is treated as active
  inactiveSince?: string | null; // ISO date; set when marked inactive, cleared on reactivation
  hourlyRate?: number; // Dollars per hour; undefined/0 means pay can't be calculated yet
}

export interface TimesheetEntry {
  date: string; // mm/dd/yy, recorded at clock-in
  timeEntered: Date;
  timeExited: Date | null; // null until the worker clocks out
  checkSent: boolean | null; // null/blank until Mr. Lee marks it
}

// Firestore doc shape at timesheets/{firstName}_{lastName}
export interface WorkerTimesheet {
  firstName: string;
  lastName: string;
  entries: TimesheetEntry[];
}

// Firestore doc shape at timesheet_monthly_totals/{firstName}_{lastName}_{yyyy-mm}
// Written once, the first time any client notices the month has ended. Never
// auto-overwritten afterward (see finalizePastMonths in timesheetService.ts).
export interface MonthlyTimesheetTotal {
  firstName: string;
  lastName: string;
  year: number;
  month: number; // 0-11
  totalMinutes: number;
  finalizedAt: Date;
}

export interface DataEntryCounts {
  cleanWorksheets: number; // Worksheets graded fresh, no previous markings
  correctionWorksheets: number; // Previously-graded worksheets, re-graded only on the questions marked wrong
  foldersRecorded: number; // Student folders recorded that day
  foldersPulled: number; // Student folders pulled that day
  foldersRecordedAndPulled: number; // Student folders recorded and pulled on the same day
}

// One record per (worker, calendar day) — saving today's entry again overwrites that day's record.
export interface DataEntryRecord extends DataEntryCounts {
  date: string; // mm/dd/yy — unique key within a worker's entries array
  updatedAt: Date; // last save time, for audit
}

// Firestore doc shape at dataEntries/{firstName}_{lastName}
export interface WorkerDataEntries {
  firstName: string;
  lastName: string;
  entries: DataEntryRecord[];
}

//Types for Parent Portal

export interface Parent {
  uid: string; // Firebase Auth UID
  email: string;
  firstName: string;
  lastName: string;
  parentType: "father" | "mother" | "guardian";
  children: string[]; // array of studentIds (firstName-lastName)
  accountClaimed: boolean;
  createdAt: Date;
  lastLogin?: Date;
}

export interface ParentRegistrationData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  parentType: "father" | "mother" | "guardian";
}

export interface ChildSearchResult {
  studentId: string;
  firstName: string;
  lastName: string;
  father?: string;
  mother?: string;
  joinDate?: string;
  matchScore: number; // for sorting relevance
}

// School grades, as stored in Student.startingGrade / HistoricalProgressData.startingGrade
export const GRADE_OPTIONS: { value: string; label: string }[] = [
  { value: "K", label: "Kindergarten" },
  { value: "1", label: "1st Grade" },
  { value: "2", label: "2nd Grade" },
  { value: "3", label: "3rd Grade" },
  { value: "4", label: "4th Grade" },
  { value: "5", label: "5th Grade" },
  { value: "6", label: "6th Grade" },
  { value: "7", label: "7th Grade" },
  { value: "8", label: "8th Grade" },
  { value: "9", label: "9th Grade" },
  { value: "10", label: "10th Grade" },
  { value: "11", label: "11th Grade" },
  { value: "12", label: "12th Grade" },
];

// Level sequences for progression tracking
export const MATH_LEVELS = [
  "MK1", "MK2", "MK3", "MK4",
  "MG1", "MG2", "MG3", "MG4", "MG5", "MG6", "MG7", "MG8", "MG9", "MG10", "MG11",
  "MM1", "MM2", "MM3",
  "MH1", "MH2", "MH3", "MHG", "MH4", "MHT", "MH5", "MH6"
];

export const ENGLISH_LEVELS = [
  "EK1", "EK2", "EK3", "EK4", "EK5",
  "EG1", "EG1B", "EG2", "EG2B", "EG3", "EG4", "EG5", "EG6", "EG7", "EG8", "EG9", "EG10",
  "EM1", "EM2", "EM3", "EM4", "EM5",
  "EH1", "EH2", "EH3", "EH4", "EH5"
];

// Accomplishment Tests: an extra Front-only "slot" available for most existing levels
// (not a separate Subject). Every regular level has one except MK1-4 and EG1B/EG2B.
export const ACCOMPLISHMENT_TEST_RANGE = "Accomplishment Test";
export const MATH_ACCOMPLISHMENT_LEVELS = MATH_LEVELS.filter(
  (l) => !["MK1", "MK2", "MK3", "MK4"].includes(l)
);
export const ENGLISH_ACCOMPLISHMENT_LEVELS = ENGLISH_LEVELS.filter(
  (l) => !["EG1B", "EG2B"].includes(l)
);

export const PAGES_PER_LEVEL = 110;
export const DEFAULT_MONTHS_PER_LEVEL = 3.3;

// Grade level mappings for "average" expected progress
export const MATH_GRADE_LEVELS: Record<string, string[]> = {
  'K': ['MK1', 'MK2', 'MK3', 'MK4'],
  '1': ['MG1', 'MG2', 'MG3', 'MG4'],
  '2': ['MG5', 'MG6'],
  '3': ['MG6', 'MG7'],
  '4': ['MG8', 'MG9'],
  '5': ['MG10', 'MG11'],
  '6': ['MM1', 'MM2'],
  '7': ['MM2', 'MM3'],
  '8': ['MM3', 'MH1'],
  '9': ['MH1', 'MH2'],
  '10': ['MH3', 'MHG'],
  '11': ['MH4', 'MHT'],
  '12': ['MH5', 'MH6'],
};

export const ENGLISH_GRADE_LEVELS: Record<string, string[]> = {
  'K': ['EK1', 'EK2', 'EK3', 'EK4'],
  '1': ['EK5', 'EG1', 'EG1B'],
  '2': ['EG2', 'EG2B'],
  '3': ['EG3', 'EG4', 'EG5'],
  '4': ['EG6', 'EG7', 'EG8'],
  '5': ['EG9', 'EG10'],
  '6': ['EG10', 'EM1'],
  '7': ['EM2', 'EM3'],
  '8': ['EM4', 'EM5'],
  '9': ['EH1', 'EH2'],
  '10': ['EH2', 'EH3'],
  '11': ['EH3', 'EH4'],
  '12': ['EH4', 'EH5'],
};

// School year starts on August 15
export const SCHOOL_YEAR_START_MONTH = 7; // August (0-indexed)
export const SCHOOL_YEAR_START_DAY = 15;

// Planning and Research checklist (admin-only "Mr. Lee" page)

export type PlanningCategory = "Physical Center" | "Inventory" | "Math Website App Development" | "Math Lab";

export const PLANNING_CATEGORIES: PlanningCategory[] = [
  "Physical Center",
  "Inventory",
  "Math Website App Development",
  "Math Lab",
];

export interface PlanningItem {
  id: string; // Firestore doc id (planningItems/{id})
  category: PlanningCategory;
  text: string;
  notes?: string;
  completed: boolean;
  createdAt: Date;
  completedAt?: Date;
}

// PEL Dollars virtual debit card system

export type PelTransactionType = "Earn" | "Purchase" | "AdjustmentCredit" | "AdjustmentDebit" | "Reversal";

export const PEL_TRANSACTION_TYPES: PelTransactionType[] = [
  "Earn",
  "Purchase",
  "AdjustmentCredit",
  "AdjustmentDebit",
  "Reversal",
];

export type PelEarningCategory = "Session" | "Task" | "Attendance" | "Challenge" | "Mastery" | "PeerTutoring" | "Other";

export const PEL_EARNING_CATEGORIES: PelEarningCategory[] = [
  "Session",
  "Task",
  "Attendance",
  "Challenge",
  "Mastery",
  "PeerTutoring",
  "Other",
];

// Firestore doc shape at pelTransactions/{autoId}. Append-only ledger — undoing a
// transaction writes a compensating "Reversal" row (see reverseTransaction in
// pelDollarsService.ts) rather than editing history in place, so balanceAfter on
// every prior row stays a trustworthy snapshot.
export interface PelTransaction {
  id?: string;
  studentId: string;
  studentLocation: string;
  studentName: string;
  type: PelTransactionType;
  amount: number; // signed whole PEL dollars; positive = credit, negative = debit
  reasonCode: string;
  reasonLabel: string; // denormalized label at time of transaction
  balanceAfter: number;
  workerInitials: string;
  timeStamp: Date;
  note?: string;
  isReversed?: boolean;
  reversedAt?: Date;
  reversedBy?: string;
  reversalTransactionId?: string;
}

// Firestore doc shape at pelEarningRules/{autoId}. Admin-configurable incentive
// presets shown as buttons at the Scan Station, so new incentive types don't
// require a code change.
export interface PelEarningRule {
  id?: string;
  code: string;
  label: string;
  amount: number;
  amountIsVariable?: boolean; // if true, staff enters an amount instead of using the flat `amount`
  category?: PelEarningCategory;
  active: boolean;
  sortOrder?: number;
  createdAt: Date;
  createdBy: string;
  updatedAt?: Date;
  updatedBy?: string;
}

// Firestore doc shape at prizeItems/{autoId}. The purchase/price list shown at the
// Scan Station's Spend panel.
export interface PrizeItem {
  id?: string;
  code: string;
  name: string;
  price: number;
  category?: string;
  imageUrl?: string;
  active: boolean;
  sortOrder?: number;
  createdAt: Date;
  createdBy: string;
  updatedAt?: Date;
  updatedBy?: string;
}

export type WishlistStatus = "Requested" | "UnderReview" | "Approved" | "Stocked" | "Declined";

export const WISHLIST_STATUSES: WishlistStatus[] = [
  "Requested",
  "UnderReview",
  "Approved",
  "Stocked",
  "Declined",
];

// Firestore doc shape at wishlistItems/{autoId}.
export interface WishlistItem {
  id?: string;
  studentId: string;
  studentLocation: string;
  studentName: string;
  name: string;
  approxCost?: number;
  link?: string;
  photoUrl?: string; // pasted URL, not an upload
  status: WishlistStatus;
  linkedPrizeItemId?: string; // once staff turns a request into a real prize list entry
  staffNote?: string;
  createdAt: Date;
  updatedAt?: Date;
  reviewedBy?: string;
  reviewedAt?: Date;
}

// Firestore doc shape at assignedAssessmentTests/{autoId}. Tracks an Assessment Test
// handed out of Front inventory before the recipient has an official Student record —
// studentId/studentLocation get filled in later via "link to student" once they enroll.
export interface AssignedAssessmentTest {
  id?: string;
  subject: "Math Assessment" | "English Assessment";
  level: string;
  dateAssigned: Date;
  assignedBy: string; // worker name/initials
  note?: string; // e.g. prospective family/child name before a Student record exists
  studentId?: string;
  studentLocation?: string;
}

// Voice-to-Action (VTA): master switch for the whole feature. Off as of
// 2026-10-23 — too many parsing inconsistencies to leave on in production.
// Flip to true to bring the mic/voice-command bar back; code is otherwise
// untouched. See ActionContainer.tsx for where this gates rendering.
export const VOICE_TO_ACTION_ENABLED = false;

// VTA testing: shows a feedback modal ~12s after any new action is created,
// asking whether voice was used and whether it filled in the right values
// unassisted. Pointless while VOICE_TO_ACTION_ENABLED is false, so it's off
// too — flip both back on together when VTA testing resumes.
export const SHOW_VTA_FEEDBACK_MODAL = false;
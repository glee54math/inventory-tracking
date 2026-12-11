import { doc, getDoc, getDocs, setDoc, collection, addDoc, updateDoc, query, where, orderBy, runTransaction, } from "firebase/firestore";
import { db } from "./firebase";
import type { LogEntry, LogActionData, SubmittedAction, AssignedAssessmentTest } from "./types";
import type { InventoryData, Subsection, InsufficientSubsection, Worker, Student, HomeworkAssignment} from "./types";
import {
  ACCOMPLISHMENT_TEST_RANGE,
  MATH_ACCOMPLISHMENT_LEVELS,
  ENGLISH_ACCOMPLISHMENT_LEVELS,
  MATH_ASSESSMENT_LEVELS,
  ENGLISH_ASSESSMENT_LEVELS,
} from "./types";
import { buildStudentProgress, saveStudentProgress } from "./progressService";

// Maps a Subject to the lowercase, space-free key used in inventory doc ids
// (e.g. "math_front", "mathassessment_front") — plain lowercase isn't enough
// once a Subject has a space in it ("Math Assessment").
export function subjectToKey(subject: string): string {
  return subject.toLowerCase().replace(/\s+/g, "");
}

// subject_Location = math_back, math_front, english_back, english_front
// Upload your local JSON to Firestore
export const saveInventory = async (data: object, subject_Location: string) => {
  const ref = doc(db, "inventory", subject_Location);
  await setDoc(ref, data)
  console.log("Saved!");
}

export async function loadAllInventories() {
  const collectionRef = collection(db, 'inventory');
  const querySnapshot = await getDocs(collectionRef);

  const allData: Record<string, any> = {};

  querySnapshot.forEach((doc) => {
    allData[doc.id] = doc.data(); // doc.id is like "math_back", "english_front", etc.
  });

  return allData;
}

export async function loadInventory(subject_Location: string) {
  // subject_Location: "math_front" | "math_back" | "english_front" | "english_back"
  // returns {(level: string) --> [ map: {count: # , range: string} ] }
  const docRef = doc(db, 'inventory', subject_Location);
  const docSnap = await getDoc(docRef);

  if (!docSnap.exists()) {
    console.log("❌ No such document!");
    return {}; // return empty object
  }

  return docSnap.data();
}

export async function loadLog() {
  const collectionRef = collection(db, "logs");
  const documentSnapshot = await getDocs(collectionRef);

  const documents: Record<string, LogEntry> = {}

  documentSnapshot.forEach((doc) => {
    documents[doc.id] = doc.data() as LogEntry;
  })

  return documents;
};

export const saveLog = async (logEntry: LogEntry) => {
  const logsRef = collection(db, "logs");
  await addDoc(logsRef, logEntry);
  console.log("Log entry saved");
};


export async function updateInventoryFromActions(submittedActions: SubmittedAction[]) {
  // SubmittedAction has subject, level, subsection[], movementType(AtoB), numOfCopies
  // movementType = BackToFront, BackToStudent, FrontToBack, FrontToStudent, ShipmentToBack, ShipmentToFront, ShipmentToStudent
  // Determine the inventories involved
  console.log(submittedActions)
  let inventoryFrom: InventoryData | undefined;
  let inventoryTo: InventoryData | undefined;

  for (const action of submittedActions) {
    let index = 0;  // used for associating [] and map
    for (const section of action.selectedSubsections) {
      const subjectKey = action.subject ? subjectToKey(action.subject) : "";
      switch (action.movementMap[action.selectedSubsections[index]]) {
        case "BackToFront":
          inventoryFrom = await loadInventory(`${subjectKey}_back`);
          inventoryTo = await loadInventory(`${subjectKey}_front`);
          break;
        case "BackToStudent":
          inventoryFrom = await loadInventory(`${subjectKey}_back`);
          break;
        case "FrontToBack":
          inventoryFrom = await loadInventory(`${subjectKey}_front`);
          inventoryTo = await loadInventory(`${subjectKey}_back`);
          break;
        case "FrontToStudent":
          inventoryFrom = await loadInventory(`${subjectKey}_front`);
          break;
        case "ShipmentToBack":
          inventoryTo = await loadInventory(`${subjectKey}_back`);
          break;
        case "ShipmentToFront":
          inventoryTo = await loadInventory(`${subjectKey}_front`);
          break;
        case "ShipmentToStudent":
          // Goes straight from the shipment to the student — never touches
          // Front or Back inventory, so there's nothing to load here.
          inventoryFrom = undefined;
          inventoryTo = undefined;
          break;
      }

      // inventoryFrom[level][subsection] -= numOfCopies
      // inventoryTo[level][subsection] += numOfCopies

      if (inventoryFrom) {
        // This finds the object in JSON data based on the section "range".
        const objFoundBySection: Subsection | undefined = inventoryFrom[action.level]?.find((subsection: Subsection) => subsection.range === section);

        // Once found, the count is subtracted by the number of Copies based on the section "range".
        if (objFoundBySection) {
          objFoundBySection.count -= action.movementNumOfCopiesMap[section];
        }
      }
      if (inventoryTo) {
        // This finds the object in JSON data based on the section "range".
        const objFoundBySection: Subsection | undefined = inventoryTo[action.level]?.find((subsection: Subsection) => subsection.range === section);

        // Once found, the count is subtracted by the number of Copies based on the section "range".
        if (objFoundBySection) {
          objFoundBySection.count += action.movementNumOfCopiesMap[section];
        }
      }


      // Update database of both inventoryFrom and inventoryTo
      // movementType = BackToFront, BackToStudent, FrontToBack, FrontToStudent, ShipmentToBack, ShipmentToFront, ShipmentToStudent
      // inventory names are of the form: (subject)_(location); all lowercase
      const movementType = action.movementMap[action.selectedSubsections[index]];
      const fromFrontBackOrShipment = movementType.substring(0, movementType.indexOf("To"))
      const toFrontBackOrStudent = movementType.substring(movementType.indexOf("To") + 2)
      console.log(movementType, fromFrontBackOrShipment, toFrontBackOrStudent, index);
      if (inventoryFrom && fromFrontBackOrShipment !== 'Shipment') {
        saveInventory(inventoryFrom, `${subjectKey}_${fromFrontBackOrShipment.toLowerCase()}`);
      }
      if (inventoryTo && toFrontBackOrStudent !== 'Student') {
        saveInventory(inventoryTo, `${subjectKey}_${toFrontBackOrStudent.toLowerCase()}`);
      }
      index++;
    }
  }
}

export async function updateLogFromActions(workerName: string, submittedActions: SubmittedAction[]) {
  for (const action of submittedActions) {
    const logTime = new Date();

    for (const range of action.selectedSubsections) {
      const numOfCopies = action.movementNumOfCopiesMap[range];
      const movementAction = action.movementMap[range];
      const studentFirstName = action.toStudent?.firstName;
      const studentLastName = action.toStudent?.lastName;

      const logEntry: LogEntry = {
        timeStamp: logTime,
        userID: workerName,
        eventType: `Adding ${action} To Log by ${workerName}`,
        message: `${numOfCopies} ${numOfCopies === 1 ? "copy" : "copies"} of ${action.level} ${range} from ${movementAction} ${studentFirstName ? "for " + (studentFirstName + " " + studentLastName) : ""} | Done by: ${workerName}`,
        undoData: {
          subject: action.subject ?? "",
          level: action.level,
          range,
          movementType: movementAction as LogActionData["movementType"],
          numOfCopies,
          ...(studentFirstName ? { studentFirstName } : {}),
          ...(studentLastName ? { studentLastName } : {}),
        },
      };

      await saveLog(logEntry);
    }
  }
}

export function isActiveWorker(worker: Worker): boolean {
  return worker.status !== "inactive";
}

export async function loadWorkersFromDB(options?: { includeInactive?: boolean }) {
  const collectionRef = collection(db, "workers");
  const documentSnapshot = await getDocs(collectionRef);

  const workers: Worker[] = [];

  documentSnapshot.forEach((doc) => {
    const data = doc.data();
    const siteWorkers = data.workers as Worker[];
    if (Array.isArray(siteWorkers)) {
      workers.push(...siteWorkers.map((w) => ({ ...w, location: doc.id })));
    }
  });

  if (options?.includeInactive === false) {
    return workers.filter(isActiveWorker);
  }
  return workers;
}

export async function loadWorkersForLocation(
  location: string,
  options?: { includeInactive?: boolean }
) {
  const workersDocRef = doc(db, "workers", location);
  const workersSnap = await getDoc(workersDocRef);

  if (!workersSnap.exists()) {
    return [];
  }

  const data = workersSnap.data();
  const siteWorkers = data.workers as Worker[];
  const workers = Array.isArray(siteWorkers)
    ? siteWorkers.map((w) => ({ ...w, location }))
    : [];

  if (options?.includeInactive) {
    return workers;
  }
  return workers.filter(isActiveWorker);
}

export async function setWorkerStatus(
  location: string,
  initials: string,
  status: "active" | "inactive"
): Promise<boolean> {
  const workersDocRef = doc(db, "workers", location);
  const workersSnap = await getDoc(workersDocRef);

  if (!workersSnap.exists()) return false;

  const data = workersSnap.data();
  const workers = data.workers as Worker[];
  if (!Array.isArray(workers)) return false;

  const workerIndex = workers.findIndex((w) => w.initials === initials);
  if (workerIndex === -1) return false;

  workers[workerIndex] = {
    ...workers[workerIndex],
    status,
    inactiveSince: status === "inactive" ? new Date().toISOString() : null,
  };

  await updateDoc(workersDocRef, { workers });
  return true;
}

export async function updateWorkerInfo(
  location: string,
  initials: string,
  data: { firstName?: string; lastName?: string; hourlyRate?: number }
): Promise<boolean> {
  const workersDocRef = doc(db, "workers", location);
  const workersSnap = await getDoc(workersDocRef);

  if (!workersSnap.exists()) return false;

  const docData = workersSnap.data();
  const workers = docData.workers as Worker[];
  if (!Array.isArray(workers)) return false;

  const workerIndex = workers.findIndex((w) => w.initials === initials);
  if (workerIndex === -1) return false;

  workers[workerIndex] = {
    ...workers[workerIndex],
    ...data,
  };

  await updateDoc(workersDocRef, { workers });
  return true;
}

export async function determinePacketsNeededToBeOrdered() {
  //  Pull data on front and back inventory
  const backMathAndFinal: InventoryData | undefined = await loadInventory("math_back");
  const frontMath: InventoryData | undefined = await loadInventory("math_front");
  const backEnglishAndFinal: InventoryData | undefined = await loadInventory("english_back");
  const frontEnglish: InventoryData | undefined = await loadInventory("english_front");

  // loop through the data
  const insufficient: InsufficientSubsection[] = [];
  const mathLevels = Object.keys(frontMath);
  for (const level of mathLevels) {
    for (const range of frontMath[level]) {
      const backMathCount = backMathAndFinal[level].find((subsection: Subsection) => subsection.range === range.range)?.count || 0;
      const frontMathCount = range.count;
      if (backMathCount + frontMathCount < 8) {
        insufficient.push({
          level,
          range: (range.range),
          missingCount: (8 - (backMathCount + frontMathCount))
        });
      }
      else {
        insufficient.push({
          level,
          range: (range.range),
          missingCount: 0,
        });
      }
    }
  }

  const englishLevels = Object.keys(frontEnglish);
  for (const level of englishLevels) {
    for (const range of frontEnglish[level]) {
      const backEnglishCount = backEnglishAndFinal[level].find((subsection: Subsection) => subsection.range === range.range)?.count || 0;
      const frontEnglishCount = range.count;
      if (backEnglishCount + frontEnglishCount < 8) {
        insufficient.push({
          level,
          range: (range.range),
          missingCount: (8 - (backEnglishCount + frontEnglishCount))
        });
      }
      else {
        insufficient.push({
          level,
          range: (range.range),
          missingCount: 0,
        });
      }
    }
  }

  return insufficient;
}

export function isActiveStudent(student: Student): boolean {
  return student.status !== "inactive";
}

export async function loadStudentsFromDB(
  place: string,
  options?: { includeInactive?: boolean }
) {
  const collectionRef = collection(db, "students", place, "students");  // place = san-ramon
  const q = query(
    collectionRef,
    orderBy("firstName", "asc"),
  )
  const querySnapshot = await getDocs(q);

  const students: Student[] = [];

  querySnapshot.forEach((doc) => {
    const studentData = doc.data();
    students.push({ ...studentData, id: doc.id, location: place } as Student);
  });

  if (options?.includeInactive) {
    return students;
  }
  return students.filter(isActiveStudent);
}

export async function setStudentStatus(
  location: string,
  studentId: string,
  status: "active" | "inactive"
) {
  const studentRef = doc(db, "students", location, "students", studentId);
  await updateDoc(studentRef, {
    status,
    inactiveSince: status === "inactive" ? new Date().toISOString() : null,
  });
}

export async function updateStudentInfo(
  location: string,
  studentId: string,
  data: Partial<Student>
) {
  const studentRef = doc(db, "students", location, "students", studentId);
  await updateDoc(studentRef, { ...data });
}

export async function addNewStudentToDatabase(place: string, student: Student) {
  const studentsCollectionRef = collection(db, "students", place, "students");
  await addDoc(studentsCollectionRef, student); // somehow it's not PROPERLY adding subjects startDate
  console.log(student.firstName + student.lastName + " was added.");
}

// one-time use: 9/2/25
export async function migrateStudentsArrayToSubcollection() {
  const studentsDocRef = doc(db, "students", "san-ramon");
  const studentSnap = await getDoc(studentsDocRef);

  if (!studentSnap.exists()) {
    console.error("❌ san-ramon doc does not exist");
    return;
  }

  const data = studentSnap.data();
  const studentsArray: Student[] = data.students || []; // existing array

  if (!studentsArray.length) {
    console.log("✅ No students array found, nothing to migrate");
    return;
  }

  console.log(`🔄 Migrating ${studentsArray.length} students...`);

  const studentsSubCol = collection(db, "students", "san-ramon", "students");

  for (const student of studentsArray) {
    await addDoc(studentsSubCol, student);
    console.log(`✅ Migrated: ${student.firstName} ${student.lastName}`);
  }

  // OPTIONAL: remove the old array after migration
  // await updateDoc(studentsDocRef, { students: deleteField() });
  // console.log("🧹 Old students array removed from san-ramon doc");
}

export async function assignHWToStudent(student: Student, hwPackets: HomeworkAssignment[]) {
  // find student from within database
  const q = query(
    collection(db, "students", "san-ramon", "students"),
    where('firstName', '==', student.firstName),
    where('lastName', '==', student.lastName)
  );

  // if nothing is found or if more than one is found.
  const qSnapShot = await getDocs(q);
  if (qSnapShot.size !== 1) {
    console.log("The size of your search is NOT 1")
    return;
  }

  for (const docSnap of qSnapShot.docs) {
    // Get current homework assigned (if missing, default to empty array)
    const currentHW = (docSnap.data().hwkAssigned ?? []) as (string | HomeworkAssignment)[];

    // Merge new hw packets with existing ones (avoid duplicates if needed)
    const updatedHW = [...currentHW, ...hwPackets];

    // ✅ Only update hwkAssigned field
    await updateDoc(docSnap.ref, {
      hwkAssigned: updatedHW,
    });

    console.log(`✅ Updated hwkAssigned for ${student.firstName} ${student.lastName}`);

    // Keep the saved progress (dashboard, student + parent portals) in step with the new
    // homework. A failure here shouldn't undo the assignment; Refresh Progress can redo it.
    try {
      const progress = await buildStudentProgress({ ...student, hwkAssigned: updatedHW });
      await saveStudentProgress(progress);
    } catch (err) {
      console.error(`Failed to refresh progress for ${student.firstName} ${student.lastName}:`, err);
    }
  }
}
// Worker Management Functions

// Given a base set of initials (e.g. "JL") and the workers already on file,
// returns the base initials if they're free, otherwise appends the lowest
// available suffix starting at 2 (e.g. "JL2", "JL3", ...).
function resolveUniqueInitials(baseInitials: string, existingWorkers: Worker[]): string {
  const takenInitials = new Set(existingWorkers.map((w) => w.initials));
  if (!takenInitials.has(baseInitials)) {
    return baseInitials;
  }

  let suffix = 2;
  while (takenInitials.has(`${baseInitials}${suffix}`)) {
    suffix++;
  }
  return `${baseInitials}${suffix}`;
}

export async function createNewWorker(firstName: string, lastName: string, location: string = "san-ramon"): Promise<string | null> {
  // Generate base initials from first and last name
  const baseInitials = (firstName.charAt(0) + lastName.charAt(0)).toUpperCase();

  try {
    // Get the workers document for the specified location
    const workersDocRef = doc(db, "workers", location);
    const workersSnap = await getDoc(workersDocRef);

    if (!workersSnap.exists()) {
      // If document doesn't exist, create it with the new worker
      const newWorker: Worker = { firstName, lastName, initials: baseInitials };
      await setDoc(workersDocRef, {
        workers: [{ ...newWorker, pin: "" }]
      });
      console.log(`✅ Created workers document and added ${firstName} ${lastName} (${baseInitials})`);
      return baseInitials;
    }

    // Document exists, get current workers array
    const data = workersSnap.data();
    const currentWorkers = data.workers as Worker[];

    // Resolve a unique set of initials, suffixing with 2, 3, ... on collision
    // (e.g. "JL" is taken, so the next worker with those initials becomes "JL2")
    const initials = resolveUniqueInitials(baseInitials, currentWorkers);
    const newWorker: Worker = { firstName, lastName, initials };

    // Add new worker to the array
    const updatedWorkers = [...currentWorkers, { ...newWorker, pin: "" }];

    // Update the document
    await updateDoc(workersDocRef, {
      workers: updatedWorkers
    });

    console.log(`✅ Added ${firstName} ${lastName} (${initials}) to ${location} workers`);
    return initials;
  } catch (error) {
    console.error("Error creating worker:", error);
    return null;
  }
}

// PIN Authentication Functions
export async function checkWorkerHasPin(workerInitials: string): Promise<boolean> {
  // Check if worker has a PIN set in the database
  const querySnapshot = await getDocs(collection(db, "workers"));

  for (const docSnap of querySnapshot.docs) {
    const data = docSnap.data();
    const workers = data.workers as Worker[];

    if (Array.isArray(workers)) {
      const worker = workers.find((w: Worker) => w.initials === workerInitials);
      if (worker) {
        return !!(worker as any).pin; // Check if pin field exists and is truthy
      }
    }
  }

  return false;
}

export async function createWorkerPin(workerInitials: string, pin: string): Promise<boolean> {
  // Create a PIN for a worker
  const querySnapshot = await getDocs(collection(db, "workers"));

  for (const docSnap of querySnapshot.docs) {
    const data = docSnap.data();
    const workers = data.workers as Worker[];

    if (Array.isArray(workers)) {
      const workerIndex = workers.findIndex((w: Worker) => w.initials === workerInitials);
      if (workerIndex !== -1) {
        // Update the worker object with the PIN
        workers[workerIndex] = {
          ...workers[workerIndex],
          pin: pin
        } as any;

        // Update the document
        await updateDoc(docSnap.ref, {
          workers: workers
        });

        console.log(`✅ PIN created for ${workerInitials}`);
        return true;
      }
    }
  }

  console.log(`❌ Worker ${workerInitials} not found`);
  return false;
}

export async function verifyWorkerPin(workerInitials: string, pin: string): Promise<boolean> {
  // Verify a worker's PIN
  const querySnapshot = await getDocs(collection(db, "workers"));

  for (const docSnap of querySnapshot.docs) {
    const data = docSnap.data();
    const workers = data.workers as Worker[];

    if (Array.isArray(workers)) {
      const worker = workers.find((w: Worker) => w.initials === workerInitials);
      if (worker) {
        return (worker as any).pin === pin;
      }
    }
  }

  return false;
}
// Log Reassignment Functions
export async function canEditLogEntry(logTimestamp: Date): Promise<boolean> {
  // Check if log entry is within 4 hours of creation
  const fourHoursAgo = new Date(Date.now() - 4 * 60 * 60 * 1000);
  return logTimestamp >= fourHoursAgo;
}

export async function reassignLogEntry(
  logId: string,
  newWorkerInitials: string,
  reassignedBy: string
): Promise<boolean> {
  // Reassign a log entry to a different worker
  // Creates an audit trail by adding a new log entry
  try {
    const logDocRef = doc(db, "logs", logId);
    const logSnap = await getDoc(logDocRef);

    if (!logSnap.exists()) {
      console.error("Log entry not found");
      return false;
    }

    const logData = logSnap.data();
    const originalWorker = logData.userID;

    // Check if entry is within 4 hours
    const logTimestamp = logData.timeStamp.toDate();
    const canEdit = await canEditLogEntry(logTimestamp);

    if (!canEdit) {
      console.error("Log entry is older than 4 hours and cannot be edited");
      return false;
    }

    // Update the log entry with new worker
    await updateDoc(logDocRef, {
      userID: newWorkerInitials,
      reassignedFrom: originalWorker,
      reassignedBy: reassignedBy,
      reassignedAt: new Date(),
    });

    // Create audit log entry
    const auditLogEntry: LogEntry = {
      timeStamp: new Date(),
      userID: reassignedBy,
      eventType: "Log Reassignment",
      message: `Reassigned action from ${originalWorker} to ${newWorkerInitials}: "${logData.message}"`,
    };

    await saveLog(auditLogEntry);

    console.log(`✅ Log entry reassigned from ${originalWorker} to ${newWorkerInitials}`);
    return true;
  } catch (error) {
    console.error("Error reassigning log entry:", error);
    return false;
  }
}

export async function getLogEntryById(logId: string): Promise<LogEntry | null> {
  // Helper function to get a specific log entry
  try {
    const logDocRef = doc(db, "logs", logId);
    const logSnap = await getDoc(logDocRef);

    if (!logSnap.exists()) {
      return null;
    }

    const data = logSnap.data();
    return {
      timeStamp: data.timeStamp.toDate(),
      userID: data.userID,
      eventType: data.eventType,
      message: data.message,
    };
  } catch (error) {
    console.error("Error fetching log entry:", error);
    return null;
  }
}

// ─────────────────────────────────────────────
// Inventory Flag Functions
// ─────────────────────────────────────────────

// Firebase document structure:
// Collection: "inventory_flags"
// Document ID: e.g. "math_back" | "math_front" | "english_back" | "english_front"
// Document shape: { [level]: { [range]: true } }
// e.g. { "MG4": { "1-10": true, "41-50": true } }

export interface InventoryFlag {
  subject: string;       // "Math" | "English"
  level: string;         // e.g. "MG4"
  range: string;         // e.g. "1-10"
  side: "Back" | "Front"; // which inventory
}

/**
 * Load all flags for a given subject_location (e.g. "math_back").
 * Returns a nested map: { [level]: { [range]: true } }
 */
export async function loadInventoryFlags(
  subject_location: string
): Promise<Record<string, Record<string, boolean>>> {
  const docRef = doc(db, "inventory_flags", subject_location);
  const docSnap = await getDoc(docRef);

  if (!docSnap.exists()) {
    return {};
  }

  return docSnap.data() as Record<string, Record<string, boolean>>;
}

/**
 * Toggle a flag for a specific level + range in a given subject_location.
 * If currently flagged, it removes it. If not flagged, it sets it.
 */
export async function toggleInventoryFlag(
  subject_location: string,
  level: string,
  range: string
): Promise<boolean> {
  const docRef = doc(db, "inventory_flags", subject_location);
  const docSnap = await getDoc(docRef);

  const currentData: Record<string, Record<string, boolean>> = docSnap.exists()
    ? (docSnap.data() as Record<string, Record<string, boolean>>)
    : {};

  const levelFlags = currentData[level] ?? {};
  const isCurrentlyFlagged = !!levelFlags[range];

  if (isCurrentlyFlagged) {
    // Remove the flag
    const updatedLevelFlags = { ...levelFlags };
    delete updatedLevelFlags[range];
    await setDoc(
      docRef,
      { ...currentData, [level]: updatedLevelFlags },
      { merge: false }
    );
    console.log(`🏳️ Unflagged: ${subject_location} > ${level} > ${range}`);
    return false; // new state: not flagged
  } else {
    // Set the flag
    await setDoc(
      docRef,
      { ...currentData, [level]: { ...levelFlags, [range]: true } },
      { merge: false }
    );
    console.log(`🚩 Flagged: ${subject_location} > ${level} > ${range}`);
    return true; // new state: flagged
  }
}

/**
 * Load ALL flagged inventory items across all four inventories.
 * Returns a flat array of InventoryFlag objects for easy display in a summary table.
 */
export async function loadAllInventoryFlags(): Promise<InventoryFlag[]> {
  const locations = [
    { key: "math_back", subject: "Math", side: "Back" as const },
    { key: "math_front", subject: "Math", side: "Front" as const },
    { key: "english_back", subject: "English", side: "Back" as const },
    { key: "english_front", subject: "English", side: "Front" as const },
  ];

  const allFlags: InventoryFlag[] = [];

  for (const loc of locations) {
    const flagData = await loadInventoryFlags(loc.key);
    for (const level of Object.keys(flagData)) {
      for (const range of Object.keys(flagData[level])) {
        if (flagData[level][range]) {
          allFlags.push({
            subject: loc.subject,
            level,
            range,
            side: loc.side,
          });
        }
      }
    }
  }

  return allFlags;
}

// ─────────────────────────────────────────────
// Undo Functions
// ─────────────────────────────────────────────

async function reverseInventoryAction(undoData: LogActionData): Promise<void> {
  const subjectLower = undoData.subject.toLowerCase();
  const backKey = `${subjectLower}_back`;
  const frontKey = `${subjectLower}_front`;

  const applyDelta = (inventory: InventoryData, delta: number) => {
    const subsection = inventory[undoData.level]?.find(
      (s: Subsection) => s.range === undoData.range
    );
    if (subsection) subsection.count += delta;
  };

  switch (undoData.movementType) {
    case "BackToFront": {
      const back = await loadInventory(backKey);
      const front = await loadInventory(frontKey);
      applyDelta(back, undoData.numOfCopies);
      applyDelta(front, -undoData.numOfCopies);
      await saveInventory(back, backKey);
      await saveInventory(front, frontKey);
      break;
    }
    case "FrontToBack": {
      const front = await loadInventory(frontKey);
      const back = await loadInventory(backKey);
      applyDelta(front, undoData.numOfCopies);
      applyDelta(back, -undoData.numOfCopies);
      await saveInventory(front, frontKey);
      await saveInventory(back, backKey);
      break;
    }
    case "BackToStudent": {
      const back = await loadInventory(backKey);
      applyDelta(back, undoData.numOfCopies);
      await saveInventory(back, backKey);
      break;
    }
    case "FrontToStudent": {
      const front = await loadInventory(frontKey);
      applyDelta(front, undoData.numOfCopies);
      await saveInventory(front, frontKey);
      break;
    }
    case "ShipmentToBack": {
      const back = await loadInventory(backKey);
      applyDelta(back, -undoData.numOfCopies);
      await saveInventory(back, backKey);
      break;
    }
    case "ShipmentToFront": {
      const front = await loadInventory(frontKey);
      applyDelta(front, -undoData.numOfCopies);
      await saveInventory(front, frontKey);
      break;
    }
    case "ShipmentToStudent": {
      // Never touched Front or Back inventory, so there's nothing to reverse.
      break;
    }
  }
}

// Identifies one hwkAssigned entry: its text plus its exact dateAssigned (null for legacy strings)
export interface HomeworkEntryKey {
  assignment: string;
  dateMs: number | null;
}

export function homeworkEntryKey(entry: string | HomeworkAssignment): HomeworkEntryKey {
  if (typeof entry === "string") return { assignment: entry, dateMs: null };
  const date = entry.dateAssigned instanceof Date
    ? entry.dateAssigned
    : (entry.dateAssigned as any)?.toDate?.() ?? new Date(entry.dateAssigned as any);
  return { assignment: entry.assignment, dateMs: date.getTime() };
}

/**
 * Remove mis-assigned homework from a student WITHOUT touching inventory or the log
 * (unlike undoing the log action, which also returns the copies to inventory).
 * Runs in a transaction against the latest hwkAssigned, removing one matching entry per
 * key, and appends what was removed to hwkRemoved so a mistake can be traced/restored.
 * Rebuilds the student's saved progress afterwards. Returns how many entries were removed.
 */
export async function removeHomeworkEntries(
  student: Student,
  keys: HomeworkEntryKey[]
): Promise<number> {
  const location = student.location ?? "san-ramon";
  if (!student.id) throw new Error("Student has no id");
  const studentRef = doc(db, "students", location, "students", student.id);

  const { updatedHW, removed } = await runTransaction(db, async (tx) => {
    const snap = await tx.get(studentRef);
    if (!snap.exists()) throw new Error("Student not found");
    const data = snap.data();
    const remaining = [...((data.hwkAssigned ?? []) as (string | HomeworkAssignment)[])];
    const removed: (string | HomeworkAssignment)[] = [];

    keys.forEach((key) => {
      const index = remaining.findIndex((entry) => {
        const k = homeworkEntryKey(entry);
        return k.assignment === key.assignment && k.dateMs === key.dateMs;
      });
      if (index !== -1) removed.push(...remaining.splice(index, 1));
    });

    if (removed.length > 0) {
      const removedAt = new Date();
      tx.update(studentRef, {
        hwkAssigned: remaining,
        hwkRemoved: [
          ...(data.hwkRemoved ?? []),
          ...removed.map((entry) => ({ entry, removedAt })),
        ],
      });
    }
    return { updatedHW: remaining, removed };
  });

  if (removed.length > 0) {
    try {
      const progress = await buildStudentProgress({ ...student, hwkAssigned: updatedHW }, location);
      await saveStudentProgress(progress, location);
    } catch (err) {
      console.error(`Failed to refresh progress for ${student.firstName} ${student.lastName}:`, err);
    }
  }
  return removed.length;
}

export async function removeHWFromStudent(
  firstName: string,
  lastName: string,
  level: string,
  range: string,
  logTimestamp: Date
): Promise<boolean> {
  const targetAssignment = `${level} ${range}`;
  const windowMs = 60 * 1000; // 60-second window to match dateAssigned to log timestamp

  const q = query(
    collection(db, "students", "san-ramon", "students"),
    where("firstName", "==", firstName),
    where("lastName", "==", lastName)
  );

  const qSnapshot = await getDocs(q);
  if (qSnapshot.size !== 1) {
    console.warn(`removeHWFromStudent: expected 1 student, found ${qSnapshot.size}`);
    return false;
  }

  const docSnap = qSnapshot.docs[0];
  const currentHW = (docSnap.data().hwkAssigned ?? []) as (string | HomeworkAssignment)[];

  const matchIndex = currentHW.findIndex((entry) => {
    if (typeof entry === "string") return false;
    const hw = entry as HomeworkAssignment;
    const assignmentDate = hw.dateAssigned instanceof Date
      ? hw.dateAssigned
      : (hw.dateAssigned as any).toDate?.() ?? new Date(hw.dateAssigned);
    return (
      hw.assignment === targetAssignment &&
      Math.abs(assignmentDate.getTime() - logTimestamp.getTime()) <= windowMs
    );
  });

  if (matchIndex === -1) {
    console.warn(`removeHWFromStudent: no matching hw entry found for ${targetAssignment} near ${logTimestamp}`);
    return false;
  }

  const updatedHW = [...currentHW];
  updatedHW.splice(matchIndex, 1);
  await updateDoc(docSnap.ref, { hwkAssigned: updatedHW });
  console.log(`✅ Removed hw entry ${targetAssignment} from ${firstName} ${lastName}`);
  return true;
}

export async function undoLogAction(logId: string, undoneBy: string): Promise<boolean> {
  try {
    const logDocRef = doc(db, "logs", logId);
    const logSnap = await getDoc(logDocRef);

    if (!logSnap.exists()) {
      console.error("undoLogAction: log entry not found");
      return false;
    }

    const logData = logSnap.data();

    if (!logData.undoData) {
      console.error("undoLogAction: entry has no undoData (created before undo feature)");
      return false;
    }

    if (logData.isUndone) {
      console.error("undoLogAction: entry has already been undone");
      return false;
    }

    const undoData = logData.undoData as LogActionData;
    const logTimestamp: Date = logData.timeStamp.toDate();

    await reverseInventoryAction(undoData);

    if (
      (undoData.movementType === "BackToStudent" ||
        undoData.movementType === "FrontToStudent" ||
        undoData.movementType === "ShipmentToStudent") &&
      undoData.studentFirstName &&
      undoData.studentLastName
    ) {
      await removeHWFromStudent(
        undoData.studentFirstName,
        undoData.studentLastName,
        undoData.level,
        undoData.range,
        logTimestamp
      );
    }

    await updateDoc(logDocRef, {
      isUndone: true,
      undoneAt: new Date(),
      undoneBy,
    });

    const auditEntry: LogEntry = {
      timeStamp: new Date(),
      userID: undoneBy,
      eventType: "Undo Action",
      message: `Undone by ${undoneBy}: "${logData.message}"`,
    };
    await saveLog(auditEntry);

    console.log(`✅ Undone log entry ${logId} by ${undoneBy}`);
    return true;
  } catch (error) {
    console.error("Error undoing log action:", error);
    return false;
  }
}

export async function undoMultipleLogActions(
  entries: { id: string; message: string }[],
  undoneBy: string
): Promise<{ succeeded: string[]; failed: { id: string; message: string }[] }> {
  const succeeded: string[] = [];
  const failed: { id: string; message: string }[] = [];

  for (const entry of entries) {
    const result = await undoLogAction(entry.id, undoneBy);
    if (result) {
      succeeded.push(entry.id);
    } else {
      failed.push(entry);
    }
  }

  return { succeeded, failed };
}

// ─── Assigned Assessment Tests docket ──────────────────────────────────────
// Tracks an Assessment Test handed out before the recipient has an official
// Student record. "Assign" decrements the matching Front inventory count;
// "link to student" is a later, separate step once they officially enroll.

export const createAssignedAssessmentTest = async (
  entry: Omit<AssignedAssessmentTest, "id">
) => {
  const ref = collection(db, "assignedAssessmentTests");
  const docRef = await addDoc(ref, entry);
  return docRef.id;
};

export async function loadAssignedAssessmentTests(): Promise<AssignedAssessmentTest[]> {
  const collectionRef = collection(db, "assignedAssessmentTests");
  const querySnapshot = await getDocs(collectionRef);

  const entries: AssignedAssessmentTest[] = [];
  querySnapshot.forEach((doc) => {
    entries.push({ id: doc.id, ...(doc.data() as Omit<AssignedAssessmentTest, "id">) });
  });
  return entries;
}

export const linkStudentToAssignedTest = async (
  id: string,
  studentId: string,
  studentLocation: string
) => {
  const docRef = doc(db, "assignedAssessmentTests", id);
  await updateDoc(docRef, { studentId, studentLocation });
};

// Decrements the single Front-inventory count for an Assessment Test level,
// matching how FrontToStudent movements already reduce Front stock elsewhere.
export async function decrementAssessmentFrontInventory(
  subject: "Math Assessment" | "English Assessment",
  level: string
) {
  const frontKey = `${subjectToKey(subject)}_front`;
  const front = (await loadInventory(frontKey)) as InventoryData;
  const subsection = front[level]?.[0];
  if (subsection) {
    subsection.count -= 1;
    await saveInventory(front, frontKey);
  }
}

export async function assignAssessmentTest(
  entry: Omit<AssignedAssessmentTest, "id">
): Promise<string> {
  const id = await createAssignedAssessmentTest(entry);
  await decrementAssessmentFrontInventory(entry.subject, entry.level);
  return id;
}

// ─── One-time seeding for Assessment/Accomplishment inventory ─────────────
// Run once (from the admin "Seed New Inventories" button) to create the two
// new Front-only Assessment docs and add the "Accomplishment Test" slot to
// existing Math/English Front levels that should have one. Safe to re-run:
// never overwrites an existing doc/level/count that's already there.

export async function seedAssessmentAndAccomplishmentInventory() {
  // 1. Math/English Assessment Tests — Front only, single count per level.
  const assessmentSeeds: { key: string; levels: string[] }[] = [
    { key: "mathassessment_front", levels: MATH_ASSESSMENT_LEVELS },
    { key: "englishassessment_front", levels: ENGLISH_ASSESSMENT_LEVELS },
  ];

  for (const { key, levels } of assessmentSeeds) {
    const existing = await loadInventory(key);
    if (existing && Object.keys(existing).length > 0) continue; // already seeded
    const seeded: InventoryData = {};
    for (const level of levels) {
      seeded[level] = [{ range: "count", count: 0 }];
    }
    await saveInventory(seeded, key);
  }

  // 2. Accomplishment Test slot — Front only, appended to applicable existing levels.
  const accomplishmentSeeds: { key: string; levels: string[] }[] = [
    { key: "math_front", levels: MATH_ACCOMPLISHMENT_LEVELS },
    { key: "english_front", levels: ENGLISH_ACCOMPLISHMENT_LEVELS },
  ];

  for (const { key, levels } of accomplishmentSeeds) {
    const front = (await loadInventory(key)) as InventoryData;
    if (!front || Object.keys(front).length === 0) continue; // doc doesn't exist yet
    let changed = false;
    for (const level of levels) {
      if (!front[level]) continue; // level not present in this doc; skip
      const hasAccTest = front[level].some((s) => s.range === ACCOMPLISHMENT_TEST_RANGE);
      if (!hasAccTest) {
        front[level] = [...front[level], { range: ACCOMPLISHMENT_TEST_RANGE, count: 0 }];
        changed = true;
      }
    }
    if (changed) {
      await saveInventory(front, key);
    }
  }
}
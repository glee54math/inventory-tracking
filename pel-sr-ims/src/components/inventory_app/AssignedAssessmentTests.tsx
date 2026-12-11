import { useEffect, useState } from "react";
import type { AssignedAssessmentTest, Student } from "../../utils/types";
import { MATH_ASSESSMENT_LEVELS, ENGLISH_ASSESSMENT_LEVELS } from "../../utils/types";
import {
  assignAssessmentTest,
  linkStudentToAssignedTest,
  loadAssignedAssessmentTests,
  loadStudentsFromDB,
} from "../../utils/inventoryService";

interface AssignedAssessmentTestsProps {
  workerName: string;
}

type AssessmentSubject = "Math Assessment" | "English Assessment";

function AssignedAssessmentTests({ workerName }: AssignedAssessmentTestsProps) {
  const [entries, setEntries] = useState<AssignedAssessmentTest[]>([]);
  const [allStudents, setAllStudents] = useState<Student[]>([]);
  const [subject, setSubject] = useState<AssessmentSubject | "">("");
  const [level, setLevel] = useState("");
  const [note, setNote] = useState("");
  const [linkingId, setLinkingId] = useState<string | null>(null);

  const refresh = async () => {
    const loaded = await loadAssignedAssessmentTests();
    // Most recently assigned first.
    loaded.sort((a, b) => new Date(b.dateAssigned).getTime() - new Date(a.dateAssigned).getTime());
    setEntries(loaded);
  };

  useEffect(() => {
    refresh();
    loadStudentsFromDB("san-ramon").then(setAllStudents);
  }, []);

  const levelsForSubject = subject === "Math Assessment" ? MATH_ASSESSMENT_LEVELS : subject === "English Assessment" ? ENGLISH_ASSESSMENT_LEVELS : [];

  const handleAssign = async () => {
    if (!subject || !level) return;
    await assignAssessmentTest({
      subject,
      level,
      dateAssigned: new Date(),
      assignedBy: workerName,
      note: note.trim() || undefined,
    });
    setLevel("");
    setNote("");
    await refresh();
  };

  const handleLinkStudent = async (id: string, studentName: string) => {
    const student = allStudents.find((s) => `${s.firstName} ${s.lastName}` === studentName);
    if (!student?.id || !student.location) return;
    await linkStudentToAssignedTest(id, student.id, student.location);
    setLinkingId(null);
    await refresh();
  };

  return (
    <div className="flex flex-col gap-4">
      <h2 className="font-bold text-center">Assigned Assessment Tests</h2>

      {/* Assign a test */}
      <div className="flex flex-wrap items-end gap-2 border p-2 rounded">
        <select
          value={subject}
          onChange={(e) => {
            setSubject(e.target.value as AssessmentSubject | "");
            setLevel("");
          }}
          className="border px-1 py-1 rounded"
        >
          <option value="">Select Subject</option>
          <option value="Math Assessment">Math Assessment</option>
          <option value="English Assessment">English Assessment</option>
        </select>

        <select
          value={level}
          onChange={(e) => setLevel(e.target.value)}
          disabled={!subject}
          className="border px-1 py-1 rounded"
        >
          <option value="">Select Level</option>
          {levelsForSubject.map((lvl) => (
            <option key={lvl} value={lvl}>
              {lvl}
            </option>
          ))}
        </select>

        <input
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Note (e.g. prospective family name)"
          className="border px-1 py-1 rounded flex-1 min-w-48"
        />

        <button
          type="button"
          disabled={!subject || !level}
          onClick={handleAssign}
          className="border rounded px-3 py-1 bg-primary-50 hover:bg-primary-100 disabled:opacity-40"
        >
          Assign Test
        </button>
      </div>

      {/* Docket table */}
      <table className="border">
        <thead>
          <tr>
            <th className="border px-2 py-1">Subject</th>
            <th className="border px-2 py-1">Level</th>
            <th className="border px-2 py-1">Date</th>
            <th className="border px-2 py-1">Assigned By</th>
            <th className="border px-2 py-1">Note</th>
            <th className="border px-2 py-1">Student</th>
          </tr>
        </thead>
        <tbody>
          {entries.map((entry) => (
            <tr key={entry.id}>
              <td className="border px-2 py-1">{entry.subject}</td>
              <td className="border px-2 py-1">{entry.level}</td>
              <td className="border px-2 py-1">
                {new Date(entry.dateAssigned).toLocaleDateString()}
              </td>
              <td className="border px-2 py-1">{entry.assignedBy}</td>
              <td className="border px-2 py-1">{entry.note ?? ""}</td>
              <td className="border px-2 py-1">
                {entry.studentId ? (
                  allStudents.find((s) => s.id === entry.studentId)
                    ? `${allStudents.find((s) => s.id === entry.studentId)!.firstName} ${
                        allStudents.find((s) => s.id === entry.studentId)!.lastName
                      }`
                    : entry.studentId
                ) : linkingId === entry.id ? (
                  <select
                    autoFocus
                    onChange={(e) => e.target.value && handleLinkStudent(entry.id!, e.target.value)}
                    onBlur={() => setLinkingId(null)}
                    className="border rounded"
                  >
                    <option value="">Select Student</option>
                    {allStudents.map((student) => (
                      <option
                        key={`${student.firstName} ${student.lastName}`}
                        value={`${student.firstName} ${student.lastName}`}
                      >
                        {student.firstName} {student.lastName}
                      </option>
                    ))}
                  </select>
                ) : (
                  <button
                    type="button"
                    onClick={() => setLinkingId(entry.id!)}
                    className="text-xs text-primary-600 hover:underline"
                  >
                    Link to Student
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AssignedAssessmentTests;

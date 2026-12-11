import { useEffect, useState } from "react";
import { useRef } from "react";
import "./App.css";
import WorkerLogin from "./components/inventory_app/WorkerLogin";
import Sidebar from "./components/inventory_app/Sidebar";
import Inventory from "./components/inventory_app/Inventory";
import {
  determinePacketsNeededToBeOrdered,
  seedAssessmentAndAccomplishmentInventory,
} from "./utils/inventoryService";
import Log from "./components/inventory_app/Log";
import type { InventoryData, InsufficientSubsection } from "./utils/types";
import ActionContainer from "./components/inventory_app/ActionContainer";
import type { CellEdit } from "./components/inventory_app/Inventory";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "./utils/firebase";
import { useNameContext } from "./components/inventory_app/NameContext";
import Database from "./components/inventory_app/Database";
import WorkerTimeSheet from "./components/inventory_app/WorkerTimeSheet";
import DataEntryPanel from "./components/inventory_app/DataEntryPanel";
import { useIdleDetection } from "./components/inventory_app/useIdleDetection";
import IdleWarningModal from "./components/inventory_app/idleWarningModal";
import FlaggedInventorySummary from "./components/inventory_app/FlaggedInventorySummary";
import ScanStation from "./components/inventory_app/ScanStation";
import AssignedAssessmentTests from "./components/inventory_app/AssignedAssessmentTests";

type InventoryType = string;

// The sidebar's left-hand panels are mutually exclusive tabs, not independent
// toggles — only one (or none) can be showing at a time.
type LeftPanel = "inventory" | "studentDatabase" | "timesheet" | "scanStation" | "dataEntry" | "assessmentTests" | null;

function restructure(lowStock: InsufficientSubsection[]): InventoryData {
  const result: InventoryData = {};

  for (const { level, range, missingCount } of lowStock) {
    if (!result[level]) {
      result[level] = [];
    }
    result[level].push({ range, count: missingCount });
  }

  return result;
}

function App() {
  const [inventories, setInventories] = useState<
    Record<InventoryType, InventoryData>
  >({} as Record<InventoryType, InventoryData>);
  const [activeLeftPanel, setActiveLeftPanel] = useState<LeftPanel>("inventory");
  const [showActionPanel, setShowActionPanel] = useState(true);
  // Time Card and Data Entry have long scrollable history tables, so they get
  // the full window width (Actions auto-collapses); every other panel keeps
  // today's split layout.
  const toggleLeftPanel = (panel: LeftPanel) =>
    setActiveLeftPanel((prev) => {
      const next = prev === panel ? null : panel;
      setShowActionPanel(next !== "timesheet" && next !== "dataEntry");
      return next;
    });
  const [inventoriesVisibility, setInventoriesVisibility] = useState<
    Record<string, boolean>
  >({});
  const { nameOfWorker, setNameOfWorker } = useNameContext();
  const [insufficientPackets, setInsufficientPackets] = useState<
    InsufficientSubsection[]
  >([]);
  const [showInsufficient, setShowInsufficient] = useState<boolean>(false);
  const [showFlaggedSections, setShowFlaggedSections] = useState<boolean>(false);
  const [flagRefreshKey, setFlagRefreshKey] = useState<number>(0);
  // Incremented after each successful submission to reset Inventory cell edit state
  const [inventoryResetKey, setInventoryResetKey] = useState<number>(0);

  // ── Cell edit queue ───────────────────────────────────────────────────────
  // When the user edits a cell in any Inventory, we accumulate CellEdits here
  // and pass them down to ActionContainer, which merges them into its action list.
  const [pendingCellEdits, setPendingCellEdits] = useState<CellEdit[]>([]);

  const handleCellEdit = (edit: CellEdit) => {
    setPendingCellEdits((prev) => {
      // Replace any existing queued edit for the same inventory+level+range
      const filtered = prev.filter(
        (e) =>
          !(
            e.inventoryName === edit.inventoryName &&
            e.level === edit.level &&
            e.range === edit.range
          )
      );
      return [...filtered, edit];
    });
  };

  const handleCellEditsConsumed = () => {
    setPendingCellEdits([]);
  };
  // ─────────────────────────────────────────────────────────────────────────

  const handleIdle = () => {
    setNameOfWorker("");
  };

  const { isWarning, resetTimer, remainingSeconds } = useIdleDetection({
    onIdle: handleIdle,
    idleTime: 150000,
    warningTime: 30000,
    enabled: nameOfWorker !== "",
  });

  const handleStayLoggedIn = () => {
    resetTimer();
  };

  const handleLogout = () => {
    setNameOfWorker("");
  };

  // One-time (per login), idempotent: creates the Math/English Assessment Front docs and
  // adds the "Accomplishment Test" slot to existing Math/English Front levels if either is
  // missing. Safe to run every login — it checks before writing, so it's a no-op once seeded.
  useEffect(() => {
    if (!nameOfWorker) return;
    seedAssessmentAndAccomplishmentInventory().catch((err) =>
      console.error("Failed to seed Assessment/Accomplishment inventory:", err)
    );
  }, [nameOfWorker]);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "inventory"), (snapshot) => {
      const newInventories: Record<string, InventoryData> = {};
      snapshot.forEach((doc) => {
        newInventories[doc.id] = doc.data();
      });
      setInventories(newInventories);
    });
    return () => unsubscribe();
  }, []);

  const [logHeight, setLogHeight] = useState(250);
  const isDragging = useRef(false);

  const handleMouseDown = () => {
    isDragging.current = true;
  };

  useEffect(() => {
    const handleMovement = (e: MouseEvent) => {
      if (!isDragging.current) return;
      const newHeight = window.innerHeight - e.clientY - 32;
      setLogHeight(Math.max(150, newHeight));
    };
    const handleMouseUp = () => {
      isDragging.current = false;
    };
    window.addEventListener("mousemove", handleMovement);
    window.addEventListener("mouseup", handleMouseUp);
    return () => {
      window.removeEventListener("mousemove", handleMovement);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  // Map Firestore doc IDs (e.g. "math_back") to display names (e.g. "Back Math")
  // The Inventory component needs the display name to determine movement type.
  // Known multi-word subject keys need an explicit label — naively capitalizing
  // "mathassessment" would read as "Mathassessment" instead of "Math Assessment".
  const SUBJECT_KEY_LABELS: Record<string, string> = {
    mathassessment: "Math Assessment",
    englishassessment: "English Assessment",
  };
  const toDisplayName = (firestoreId: string): string => {
    // "math_back" -> "Back Math", "english_front" -> "Front English"
    const parts = firestoreId.split("_");
    if (parts.length === 2) {
      const [subject, side] = parts;
      const subjectLabel =
        SUBJECT_KEY_LABELS[subject] ?? subject.charAt(0).toUpperCase() + subject.slice(1);
      return `${side.charAt(0).toUpperCase() + side.slice(1)} ${subjectLabel}`;
    }
    return firestoreId;
  };

  return (
    <div className="flex h-screen w-screen bg-gray-100 p-4 gap-4 overflow-auto">
      {/* Login Screen */}
      {nameOfWorker === "" && <WorkerLogin />}

      {/* Main Dashboard */}
      {nameOfWorker && (
        <div
          id="dashboard"
          className="flex h-screen w-screen bg-gray-100 p-4 gap-4 overflow-auto"
        >
          {/* Sidebar */}
          <div className="h-full overflow-y-auto rounded-lg border bg-white p-2">
            <Sidebar
              showInventory={activeLeftPanel === "inventory"}
              toggleInventory={() => toggleLeftPanel("inventory")}
              showStudentDatabase={activeLeftPanel === "studentDatabase"}
              toggleStudentDatabase={() => toggleLeftPanel("studentDatabase")}
              showTimesheet={activeLeftPanel === "timesheet"}
              toggleTimesheet={() => toggleLeftPanel("timesheet")}
              showScanStation={activeLeftPanel === "scanStation"}
              toggleScanStation={() => toggleLeftPanel("scanStation")}
              showDataEntry={activeLeftPanel === "dataEntry"}
              toggleDataEntry={() => toggleLeftPanel("dataEntry")}
              showAssessmentTests={activeLeftPanel === "assessmentTests"}
              toggleAssessmentTests={() => toggleLeftPanel("assessmentTests")}
              showActions={showActionPanel}
              toggleActions={() => setShowActionPanel((prev) => !prev)}
            />
          </div>

          {/* Inventory Panel || Student Database Panel */}
          <div
            className={`transition-all duration-500 overflow-auto bg-white ${
              activeLeftPanel !== null
                ? `${showActionPanel ? "w-[40%]" : "flex-1"} opacity-100 p-2 border pointer-events-auto`
                : "w-0 opacity-0 !p-0 !border-none pointer-events-none"
            }`}
          >
            {/* Inventories */}
            {activeLeftPanel === "inventory" && (
              <div className="overflow-auto w-full max-w-full">
                {Object.entries(inventories).map(([firestoreId, inventory]) => {
                  const displayName = toDisplayName(firestoreId);
                  return (
                    <div key={firestoreId} className="p-2 gap-4">
                      <button
                        onClick={() =>
                          setInventoriesVisibility((prev) => ({
                            ...prev,
                            [firestoreId]: !prev[firestoreId],
                          }))
                        }
                        className="font-bold mb-2 text-center w-full px-1 py-1 rounded hover:!bg-green-300 hover:!border-blue-300"
                      >
                        {displayName} Inventory{" "}
                        {inventoriesVisibility[firestoreId] ? "▼" : "▶"}
                      </button>
                      {inventoriesVisibility[firestoreId] && (
                        <Inventory
                          data={inventory}
                          inventoryName={displayName}
                          onCellEdit={handleCellEdit}
                          resetKey={inventoryResetKey}
                        />
                      )}
                    </div>
                  );
                })}

                {/* Amount Needed to Be Ordered */}
                <div id="insufficient-packets">
                  <button
                    onClick={async () => {
                      const temp = await determinePacketsNeededToBeOrdered();
                      setShowInsufficient((prev) => !prev);
                      setInsufficientPackets(temp);
                    }}
                    className="font-bold mb-2 text-center w-full px-1 py-1 rounded hover:!bg-green-300 hover:!border-blue-300"
                  >
                    Packets That Need To Be Ordered{" "}
                    {showInsufficient ? "▼" : "▶"}
                  </button>
                  {showInsufficient && (
                    <div id="insufficient-packets-table">
                      {/* No onCellEdit here — this is read-only derived data */}
                      <Inventory data={restructure(insufficientPackets)} />
                    </div>
                  )}
                </div>

                {/* Flagged Sections */}
                <div id="flagged-sections">
                  <div className="flex items-center gap-1 mb-2">
                    <button
                      onClick={() => setShowFlaggedSections((prev) => !prev)}
                      className="font-bold text-center flex-1 px-1 py-1 rounded hover:!bg-green-300 hover:!border-blue-300"
                    >
                      Flagged Sections {showFlaggedSections ? "▼" : "▶"}
                    </button>
                    {showFlaggedSections && (
                      <button
                        onClick={() => setFlagRefreshKey((prev) => prev + 1)}
                        title="Refresh flagged sections"
                        className="text-sm text-center rounded border hover:!bg-blue-100"
                      >
                        🔄
                      </button>
                    )}
                  </div>
                  {showFlaggedSections && (
                    <div id="flagged-sections-table">
                      <FlaggedInventorySummary refreshKey={flagRefreshKey} />
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Student Database */}
            {activeLeftPanel === "studentDatabase" && (
              <div className="w-[40%] opacity-100 p-2 border overflow-auto w-full max-w-full">
                <Database />
              </div>
            )}

            {/* Time Card */}
            {activeLeftPanel === "timesheet" && (
              <div className="w-[40%] opacity-100 p-2 border overflow-auto w-full max-w-full">
                <WorkerTimeSheet />
              </div>
            )}

            {/* Assigned Assessment Tests docket */}
            {activeLeftPanel === "assessmentTests" && (
              <div className="w-[40%] opacity-100 p-2 border overflow-auto w-full max-w-full">
                <AssignedAssessmentTests workerName={nameOfWorker} />
              </div>
            )}

            {/* PEL Dollars Scan Station */}
            {activeLeftPanel === "scanStation" && (
              <div className="w-[40%] opacity-100 p-2 border overflow-auto w-full max-w-full">
                <ScanStation workerInitials={nameOfWorker} />
              </div>
            )}

            {/* Data Entry */}
            {activeLeftPanel === "dataEntry" && (
              <div className="w-[40%] opacity-100 p-2 border overflow-auto w-full max-w-full">
                <DataEntryPanel />
              </div>
            )}
          </div>

          {/* Right Panel */}
          <div
            className={`flex flex-col transition-all duration-500 gap-4 ${
              showActionPanel
                ? `${activeLeftPanel !== null ? "w-[60%]" : "w-full"} opacity-100 overflow-hidden pointer-events-auto`
                : "w-0 opacity-0 overflow-hidden !p-0 pointer-events-none"
            }`}
          >
            <div className="border p-2 bg-white flex-3">
              <div className="flex justify-end items-center">
                <h2 className="font-bold mb-2 text-center w-full">Actions</h2>
              </div>
              <div className="max-h-[70vh] flex flex-col">
                <ActionContainer
                  workerName={nameOfWorker}
                  pendingCellEdits={pendingCellEdits}
                  onCellEditsConsumed={handleCellEditsConsumed}
                  onSubmitSuccess={() => setInventoryResetKey((k) => k + 1)}
                />
              </div>
            </div>

            <div
              className="relative w-full bg-white border"
              style={{ height: `${logHeight}px`, minHeight: "100px" }}
            >
              <div
                className="absolute top-0 left-0 w-full h-2 cursor-row-resize bg-gray-300 z-10"
                onMouseDown={handleMouseDown}
              ></div>
              <div className="pt-2 h-full overflow-auto">
                <h2 className="font-bold mb-2 text-center">Log</h2>
                <Log />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Idle Warning Modal */}
      {isWarning && nameOfWorker && (
        <IdleWarningModal
          workerName={nameOfWorker}
          remainingSeconds={remainingSeconds}
          onConfirm={handleStayLoggedIn}
          onLogout={handleLogout}
        />
      )}
    </div>
  );
}

export default App;
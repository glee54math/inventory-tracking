// AppRoutes.tsx - Updated with protected routes and parent portal

import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "../components/AuthContext";
import ProtectedRoute from "../routes/ProtectedRoutes";

// Pages load on demand: each one becomes its own file in the build, so a
// visitor downloads only the page they open (not the whole site up front).
const LevelsPage = lazy(() => import("../pages/LevelsPage"));
const AllLevelsPage = lazy(() => import("../pages/AllLevelsPage"));
const LevelFilesPage = lazy(() => import("../pages/LevelFilesPage"));
const App = lazy(() => import("../App"));
const Dashboard = lazy(() => import("../components/student_progress_dashboard/Dashboard"));
const ParentLogin = lazy(() => import("../components/parent_portal/ParentLogin"));
const ParentRegistration = lazy(() => import("../components/parent_portal/ParentRegistration"));
const ParentDashboard = lazy(() => import("../components/parent_portal/ParentDashboard"));
const StudentLogin = lazy(() => import("../components/student_portal/StudentLogin"));
const StudentDashboard = lazy(() => import("../components/student_portal/StudentDashboard"));
const PracticeSessionPage = lazy(() => import("../pages/PracticeSessionPage"));
const PlanningAndResearch = lazy(() => import("../components/planning_research/PlanningAndResearch"));
const CardGenerator = lazy(() => import("../components/inventory_app/CardGenerator"));
const ManageStudents = lazy(() => import("../components/inventory_app/ManageStudents"));
const ManageWorkers = lazy(() => import("../components/inventory_app/ManageWorkers"));
const EarningRulesAdmin = lazy(() => import("../components/inventory_app/EarningRulesAdmin"));
const PrizeListAdmin = lazy(() => import("../components/inventory_app/PrizeListAdmin"));
const WishlistReviewAdmin = lazy(() => import("../components/inventory_app/WishlistReviewAdmin"));
// Scratch paper demo (2026-12-15): open to anyone on the dev server (to try it on an
// iPad); Mr. Lee only in a deployed build.
const ScratchPaperDemo = lazy(() => import("../pages/admin-scratch-demo/ScratchPaperDemo"));
const TabStarsDemo = lazy(() => import("../pages/admin-tab-stars-demo/TabStarsDemo"));

function PageLoading() {
  return (
    <div style={{ padding: "2rem", textAlign: "center", color: "#666" }}>Loading…</div>
  );
}

export default function AppRoutes() {
  const { currentUser, userRole } = useAuth();

  return (
    <Suspense fallback={<PageLoading />}>
    <Routes>
      {/* Public Routes */}
      <Route path="/parent-login" element={<ParentLogin />} />
      <Route path="/parent-registration" element={<ParentRegistration />} />
      <Route path="/student-login" element={<StudentLogin />} />
      <Route path="/student-portal" element={<StudentDashboard />} />
      <Route path="/student-levels/:levelId" element={<LevelsPage />} />
      <Route path="/student-practice/:level" element={<PracticeSessionPage />} />

      {/* Protected Parent Routes */}
      <Route
        path="/parent-dashboard"
        element={
          <ProtectedRoute allowedRoles={["parent"]}>
            <ParentDashboard />
          </ProtectedRoute>
        }
      />

      {/* Protected Admin/Worker Routes */}
      <Route
        path="/"
        element={
          currentUser && (userRole === "admin" || userRole === "worker") ? (
            <App />
          ) : currentUser && userRole === "parent" ? (
            <Navigate to="/parent-dashboard" replace />
          ) : (
            <App />
          )
        }
      />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/planning-research"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <PlanningAndResearch />
          </ProtectedRoute>
        }
      />

      <Route
        path="/id-cards"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <CardGenerator />
          </ProtectedRoute>
        }
      />

      <Route
        path="/manage-students"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <ManageStudents />
          </ProtectedRoute>
        }
      />

      <Route
        path="/manage-workers"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <ManageWorkers />
          </ProtectedRoute>
        }
      />

      <Route
        path="/pel-admin/earning-rules"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <EarningRulesAdmin />
          </ProtectedRoute>
        }
      />

      <Route
        path="/pel-admin/prizes"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <PrizeListAdmin />
          </ProtectedRoute>
        }
      />

      <Route
        path="/pel-admin/wishlist-review"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <WishlistReviewAdmin />
          </ProtectedRoute>
        }
      />

      <Route
        path="/levels/LevelsPage"
        element={
          <ProtectedRoute allowedRoles={["admin"]} mrLeeOnly>
            <AllLevelsPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/levels/:levelId/files"
        element={
          <ProtectedRoute allowedRoles={["admin"]} mrLeeOnly>
            <LevelFilesPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/levels/:levelId/:fileId"
        element={
          <ProtectedRoute allowedRoles={["admin"]} mrLeeOnly>
            <LevelsPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/levels/:levelId"
        element={
          <ProtectedRoute allowedRoles={["admin"]} mrLeeOnly>
            <LevelsPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/dev/scratch-paper"
        element={
          import.meta.env.DEV ? (
            <ScratchPaperDemo />
          ) : (
            <ProtectedRoute allowedRoles={["admin"]} mrLeeOnly>
              <ScratchPaperDemo />
            </ProtectedRoute>
          )
        }
      />

      <Route
        path="/dev/tab-stars"
        element={
          import.meta.env.DEV ? (
            <TabStarsDemo />
          ) : (
            <ProtectedRoute allowedRoles={["admin"]} mrLeeOnly>
              <TabStarsDemo />
            </ProtectedRoute>
          )
        }
      />

      {/* Fallback - redirect based on role */}
      <Route
        path="*"
        element={
          currentUser && userRole === "parent" ? (
            <Navigate to="/parent-dashboard" replace />
          ) : (
            <Navigate to="/" replace />
          )
        }
      />
    </Routes>
    </Suspense>
  );
}
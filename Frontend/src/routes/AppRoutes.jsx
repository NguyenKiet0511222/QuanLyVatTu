import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import DashboardPage from "../pages/dashboard/DashboardPage";
import DevicePage from "../pages/devices/DevicePage";
import BorrowPage from "../pages/borrow/BorrowPage";
import EmployeePage from "../pages/emloyees/EmployeePage";
import MaintenancePage from "../pages/maintenance/MaintenancePage";
import RoomPage from "../pages/rooms/RoomPage";
import ActivityLogPage from "../pages/activity/ActivityLogPage";
import LoginPage from "../pages/auth/LoginPage";
import ProfilePage from "../pages/auth/ProfilePage";
import VersionV0Page from "../pages/versions/VersionV0Page";
import VersionsPage from "../pages/versions/VersionsPage";
import AuthGuard from "../components/auth/AuthGuard";
import { VersionProvider } from "../context/VersionContext";

function VersionedAppRoutes() {
  const getUserRole = () => {
    try {
      const user = JSON.parse(localStorage.getItem("user") || "null");
      return user?.role?.toUpperCase() || "STAFF";
    } catch {
      return "STAFF";
    }
  };

  const userRole = getUserRole();

  const renderVersionGroup = (prefix, verNum) => {
    const p = (sub) => (prefix ? `${prefix}${sub}` : sub);
    const defaultLand = verNum === 3 ? p("/") : p("/devices");

    return (
      <>
        <Route path={p("/login")} element={<LoginPage />} />
        <Route element={<AuthGuard />}>
          <Route element={<MainLayout />}>
            {verNum >= 3 ? (
              <Route path={prefix || "/"} element={<DashboardPage />} />
            ) : (
              <Route path={prefix} element={<Navigate to={defaultLand} replace />} />
            )}
            <Route path={p("/rooms")} element={<RoomPage />} />
            <Route path={p("/devices")} element={<DevicePage />} />
            <Route path={p("/borrows")} element={<BorrowPage />} />
            <Route path={p("/versions")} element={<VersionsPage />} />

            {verNum >= 2 && (
              <>
                <Route path={p("/maintenance")} element={<MaintenancePage />} />
                <Route path={p("/profile")} element={<ProfilePage />} />
                <Route path={p("/employees")} element={<EmployeePage />} />
                <Route
                  path={p("/activity-logs")}
                  element={userRole === "ADMIN" ? <ActivityLogPage /> : <Navigate to={defaultLand} replace />}
                />
              </>
            )}
          </Route>
        </Route>
        {prefix && <Route path={`${prefix}/*`} element={<Navigate to={defaultLand} replace />} />}
      </>
    );
  };

  return (
    <Routes>
      {/* Phiên bản V0: Khởi tạo nền tảng */}
      <Route path="/00" element={<VersionV0Page />} />
      <Route path="/00/*" element={<Navigate to="/00" replace />} />

      {/* Phiên bản V1.0, V2.0, V3.0 theo tiền tố URL */}
      {renderVersionGroup("/01", 1)}
      {renderVersionGroup("/02", 2)}
      {renderVersionGroup("/03", 3)}

      {/* Mặc định (V3.0 đầy đủ) */}
      {renderVersionGroup("", 3)}

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <VersionProvider>
        <VersionedAppRoutes />
      </VersionProvider>
    </BrowserRouter>
  );
}

import { NavLink, useNavigate } from "react-router-dom";
import {
  DashboardOutlined,
  BankOutlined,
  DesktopOutlined,
  SwapOutlined,
  ToolOutlined,
  TeamOutlined,
  HistoryOutlined,
  IdcardOutlined,
  LogoutOutlined,
} from "@ant-design/icons";
import { message } from "antd";
import { useVersion } from "../../context/VersionContext";

export default function Sidebar() {
  const navigate = useNavigate();
  const { versionNum, toPath, subPath } = useVersion();
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const userRole = user?.role?.toUpperCase() || "STAFF";

  const mainMenu = [
    { path: "/", label: "Tổng quan & Thống kê", icon: <DashboardOutlined />, minVer: 3 },
    {
      path: "/rooms",
      label: userRole === "ADMIN" ? "Quản lý phòng học" : "Tra cứu phòng học",
      icon: <BankOutlined />,
      minVer: 1,
    },
    {
      path: "/devices",
      label: userRole === "ADMIN" ? "Quản lý thiết bị" : "Danh mục thiết bị",
      icon: <DesktopOutlined />,
      minVer: 1,
    },
    {
      path: "/borrows",
      label: userRole === "ADMIN" ? "Mượn & Trả thiết bị" : "Đăng ký mượn thiết bị",
      icon: <SwapOutlined />,
      minVer: 1,
    },
    {
      path: "/maintenance",
      label: userRole === "ADMIN" ? "Bảo trì & Báo lỗi" : "Báo lỗi thiết bị",
      icon: <ToolOutlined />,
      minVer: 2,
    },
  ].filter((item) => versionNum >= item.minVer);

  const systemMenu = [
    { path: "/employees", label: "Tài khoản người dùng", icon: <TeamOutlined />, adminOnly: true, minVer: 2 },
    { path: "/activity-logs", label: "Lịch sử thao tác", icon: <HistoryOutlined />, adminOnly: true, minVer: 2 },
    { path: "/profile", label: "Hồ sơ cá nhân", icon: <IdcardOutlined />, minVer: 2 },
  ].filter((item) => versionNum >= item.minVer);

  const handleLogout = () => {
    document.documentElement.setAttribute("data-theme", "light");
    localStorage.setItem("theme", "light");
    localStorage.removeItem("user");
    message.success("Đã đăng xuất khỏi hệ thống");
    navigate(toPath("/login"));
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">🛡️</div>
        <div>
          <h2>QUẢN LÝ VẬT TƯ</h2>
          <div style={{ fontSize: 11.5, color: "#94a3b8" }}>Thiết bị & Phòng học</div>
          <span
            style={{
              display: "inline-block",
              marginTop: 6,
              padding: "2px 8px",
              borderRadius: 6,
              fontSize: 10.5,
              fontWeight: 700,
              background: userRole === "ADMIN" ? "rgba(245, 158, 11, 0.2)" : "rgba(16, 185, 129, 0.2)",
              color: userRole === "ADMIN" ? "#fbbf24" : "#34d399",
              border:
                userRole === "ADMIN"
                  ? "1px solid rgba(245, 158, 11, 0.4)"
                  : "1px solid rgba(16, 185, 129, 0.4)",
            }}
          >
            {userRole === "ADMIN" ? "★ CÁN BỘ QUẢN LÝ" : "● GIẢNG VIÊN / NHÂN VIÊN"}
          </span>
        </div>
      </div>

      <nav className="sidebar-nav">
        <div className="sidebar-section-title">Nghiệp vụ chính</div>
        {mainMenu.map((item) => (
          <NavLink
            key={item.path}
            to={toPath(item.path)}
            className={`nav-item ${subPath === item.path ? "active" : ""}`}
          >
            <span className="nav-icon">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}

        <div className="sidebar-section-title" style={{ marginTop: 12 }}>
          {userRole === "ADMIN" ? "Quản trị & Hệ thống" : "Tài khoản cá nhân"}
        </div>
        {systemMenu
          .filter((item) => !item.adminOnly || userRole === "ADMIN")
          .map((item) => (
            <NavLink
              key={item.path}
              to={toPath(item.path)}
              className={`nav-item ${subPath === item.path ? "active" : ""}`}
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
      </nav>

      <div className="sidebar-footer">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "8px 10px",
            marginBottom: 8,
            borderRadius: 10,
            background: "rgba(255,255,255,0.05)",
          }}
        >
          <div style={{ overflow: "hidden" }}>
            <div
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: "#f8fafc",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {user.hoTen || user.tenDangNhap || "Người dùng"}
            </div>
            <div
              style={{
                fontSize: 11,
                color: userRole === "ADMIN" ? "#fbbf24" : "#34d399",
                fontWeight: 600,
              }}
            >
              {userRole === "ADMIN" ? "● Cán bộ Quản lý (ADMIN)" : "● Giảng viên / Người dùng"}
            </div>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="nav-item"
          style={{ color: "#f87171", justifyContent: "flex-start" }}
        >
          <span className="nav-icon">
            <LogoutOutlined />
          </span>
          <span>Đăng xuất</span>
        </button>
      </div>
    </aside>
  );
}

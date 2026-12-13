import { createContext, useContext, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export const VERSION_META = {
  "00": {
    key: "00",
    num: 0,
    label: "V0",
    title: "Phiên bản V0 – Khởi tạo nền tảng",
    sprint: "Trước Sprint 1 (3 ngày)",
    summary: "Dựng khung Spring Boot 3.3.4, React 19 + Ant Design, kết nối CSDL MySQL qlvt (9 bảng) và dữ liệu mẫu.",
    defaultPath: "/00",
    storyCount: 0,
  },
  "01": {
    key: "01",
    num: 1,
    label: "V1.0",
    title: "Phiên bản V1.0 – Nghiệp vụ cốt lõi",
    sprint: "Sprint 1 (8 User Story • 24 SP)",
    summary: "Đăng ký/Đăng nhập JWT, thêm phòng học, thêm thiết bị và quy trình Mượn – Duyệt – Giao – Thu cơ bản.",
    defaultPath: "/01/devices",
    storyCount: 8,
  },
  "02": {
    key: "02",
    num: 2,
    label: "V2.0",
    title: "Phiên bản V2.0 – Mở rộng & Báo lỗi",
    sprint: "Sprint 2 (+11 User Story • 30 SP)",
    summary: "Hồ sơ cá nhân, quản lý tài khoản, lịch sử thao tác, tìm kiếm/cập nhật phòng & thiết bị, báo lỗi sự cố & thông báo.",
    defaultPath: "/02/devices",
    storyCount: 19,
  },
  "03": {
    key: "03",
    num: 3,
    label: "V3.0",
    title: "Phiên bản V3.0 – Hoàn thiện sản phẩm",
    sprint: "Sprint 3 (+6 User Story • 22 SP)",
    summary: "Khôi phục mật khẩu, thanh lý thiết bị, cập nhật & nghiệm thu bảo trì 2 nhánh, Dashboard thống kê và xuất báo cáo CSV.",
    defaultPath: "/03",
    storyCount: 25,
  },
};

const VersionContext = createContext(null);

export function parseVersionFromPath(pathname) {
  const match = pathname.match(/^\/(0[0-3])(\/|$)/);
  if (match) {
    const key = match[1];
    const rest = pathname.slice(key.length + 1) || "/";
    return {
      key,
      prefix: `/${key}`,
      subPath: rest.startsWith("/") ? rest : `/${rest}`,
      explicit: true,
    };
  }
  return {
    key: "03",
    prefix: "",
    subPath: pathname || "/",
    explicit: false,
  };
}

export function VersionProvider({ children }) {
  const location = useLocation();
  const navigate = useNavigate();

  const value = useMemo(() => {
    const parsed = parseVersionFromPath(location.pathname);
    const meta = VERSION_META[parsed.key];

    const toPath = (subPath, targetKey = parsed.key) => {
      const cleanSub = subPath.startsWith("/") ? subPath : `/${subPath}`;
      if (targetKey === "00") return "/00";
      const pfx = parsed.explicit || targetKey !== "03" ? `/${targetKey}` : "";
      if (cleanSub === "/") return pfx || "/";
      return `${pfx}${cleanSub}`;
    };

    const isRouteAllowed = (subPath, targetNum) => {
      if (targetNum === 0) return subPath === "/" || subPath === "/00";
      if (targetNum === 1) {
        return ["/rooms", "/devices", "/borrows", "/login", "/versions"].includes(subPath);
      }
      if (targetNum === 2) {
        return [
          "/rooms",
          "/devices",
          "/borrows",
          "/maintenance",
          "/employees",
          "/activity-logs",
          "/profile",
          "/login",
          "/versions",
        ].includes(subPath);
      }
      return true;
    };

    const switchVersion = (targetKey) => {
      const targetMeta = VERSION_META[targetKey] || VERSION_META["03"];
      if (targetKey === "00") {
        navigate("/00");
        return;
      }
      if (isRouteAllowed(parsed.subPath, targetMeta.num)) {
        const dest = parsed.subPath === "/" ? `/${targetKey}` : `/${targetKey}${parsed.subPath}`;
        navigate(dest);
      } else {
        navigate(targetMeta.defaultPath);
      }
    };

    return {
      version: parsed.key,
      versionNum: meta.num,
      meta,
      prefix: parsed.prefix,
      subPath: parsed.subPath,
      explicit: parsed.explicit,
      hasFeature: (minNum) => meta.num >= minNum,
      toPath,
      switchVersion,
    };
  }, [location.pathname, navigate]);

  return <VersionContext.Provider value={value}>{children}</VersionContext.Provider>;
}

export function useVersion() {
  const ctx = useContext(VersionContext);
  if (!ctx) {
    throw new Error("useVersion must be used inside VersionProvider");
  }
  return ctx;
}

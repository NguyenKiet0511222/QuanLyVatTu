import { useNavigate } from "react-router-dom";
import { Button, Tag, Descriptions } from "antd";
import {
  DatabaseOutlined,
  CodeOutlined,
  LayoutOutlined,
  CheckCircleOutlined,
  ArrowRightOutlined,
  RocketOutlined,
} from "@ant-design/icons";
import { VERSION_META } from "../../context/VersionContext";

export default function VersionV0Page() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "var(--bg-main, #f1f5f9)",
        padding: "32px 24px",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div style={{ maxWidth: 960, width: "100%" }}>
        <div
          style={{
            background: "var(--bg-card, #ffffff)",
            borderRadius: 16,
            padding: 28,
            border: "1px solid var(--border, #e2e8f0)",
            boxShadow: "var(--shadow, 0 4px 20px rgba(15,23,42,0.06))",
            marginBottom: 20,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
            <div>
              <Tag color="default" style={{ fontWeight: 700, marginBottom: 8 }}>
                PHIÊN BẢN V0 • KHỞI TẠO NỀN TẢNG
              </Tag>
              <h1 style={{ margin: 0, fontSize: 24, color: "var(--text-primary, #0f172a)" }}>
                Hệ thống Quản lý Vật tư & Thiết bị Phòng học (V0)
              </h1>
              <p style={{ margin: "6px 0 0", color: "var(--text-secondary, #475569)" }}>
                Bước chuẩn bị kỹ thuật trong 03 ngày đầu tiên trước khi bước vào Sprint 1. Chưa triển khai các màn hình nghiệp vụ.
              </p>
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {["00", "01", "02", "03"].map((k) => (
                <Button
                  key={k}
                  type={k === "00" ? "primary" : "default"}
                  onClick={() => navigate(VERSION_META[k].defaultPath)}
                  style={{ fontWeight: 600, borderRadius: 8 }}
                >
                  {VERSION_META[k].label}
                </Button>
              ))}
            </div>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))", gap: 16, marginBottom: 20 }}>
          <div className="table-card" style={{ padding: 20 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
              <CodeOutlined style={{ fontSize: 22, color: "#16a34a" }} />
              <h3 style={{ margin: 0 }}>Phân hệ Back-end</h3>
            </div>
            <p style={{ color: "var(--text-secondary, #475569)", lineHeight: 1.6, margin: 0 }}>
              Khởi tạo Spring Boot 3.3.4 (Java 17) với Spring Web, Spring Data JPA, MySQL Connector, Lombok; cấu hình CORS và JwtUtil.
            </p>
          </div>

          <div className="table-card" style={{ padding: 20 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
              <LayoutOutlined style={{ fontSize: 22, color: "#4f46e5" }} />
              <h3 style={{ margin: 0 }}>Phân hệ Front-end</h3>
            </div>
            <p style={{ color: "var(--text-secondary, #475569)", lineHeight: 1.6, margin: 0 }}>
              Khởi tạo SPA React 19 + Vite, tích hợp Ant Design, React Router DOM v7 và Axios Client cấu hình sẵn JWT Header.
            </p>
          </div>

          <div className="table-card" style={{ padding: 20 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
              <DatabaseOutlined style={{ fontSize: 22, color: "#ea580c" }} />
              <h3 style={{ margin: 0 }}>Cơ sở dữ liệu MySQL</h3>
            </div>
            <p style={{ color: "var(--text-secondary, #475569)", lineHeight: 1.6, margin: 0 }}>
              Khởi tạo schema <code>qlvt</code> gồm 09 bảng quan hệ và lớp <code>Startup.java</code> nạp sẵn tài khoản quản trị và phòng học mẫu.
            </p>
          </div>
        </div>

        <div className="table-card" style={{ padding: 24 }}>
          <h3 style={{ marginTop: 0 }}>Lộ trình chuyển tiếp các phiên bản tiếp theo</h3>
          <Descriptions column={1} bordered size="small">
            <Descriptions.Item label={<Tag color="blue">V1.0 (/01)</Tag>}>
              <CheckCircleOutlined style={{ color: "#10b981", marginRight: 6 }} />
              8 User Story cốt lõi: Đăng ký/Đăng nhập, Thêm phòng học, Thêm thiết bị, Lập – Duyệt – Giao – Thu phiếu mượn cơ bản.
            </Descriptions.Item>
            <Descriptions.Item label={<Tag color="purple">V2.0 (/02)</Tag>}>
              <CheckCircleOutlined style={{ color: "#10b981", marginRight: 6 }} />
              +11 User Story mở rộng: Hồ sơ cá nhân, Quản lý tài khoản, Lịch sử thao tác, Cập nhật/Tìm kiếm phòng & thiết bị, Báo lỗi & Thông báo.
            </Descriptions.Item>
            <Descriptions.Item label={<Tag color="green">V3.0 (/03)</Tag>}>
              <CheckCircleOutlined style={{ color: "#10b981", marginRight: 6 }} />
              +6 User Story hoàn thiện: Khôi phục mật khẩu, Thanh lý thiết bị, Cập nhật & Nghiệm thu bảo trì, Dashboard thống kê, Xuất CSV.
            </Descriptions.Item>
          </Descriptions>

          <div style={{ marginTop: 18, display: "flex", gap: 12, justifyContent: "flex-end", flexWrap: "wrap" }}>
            <Button icon={<RocketOutlined />} onClick={() => navigate("/versions")}>
              Xem bảng so sánh các phiên bản
            </Button>
            <Button type="primary" icon={<ArrowRightOutlined />} onClick={() => navigate("/01/login")}>
              Chuyển sang Phiên bản V1.0 (/01)
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

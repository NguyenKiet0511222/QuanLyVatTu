import { useNavigate } from "react-router-dom";
import { Button, Tag } from "antd";
import { ArrowRightOutlined, CheckCircleFilled, CloseCircleOutlined } from "@ant-design/icons";
import { VERSION_META, useVersion } from "../../context/VersionContext";

const MATRIX = [
  { epic: "Nền tảng", name: "Khung Spring Boot, React + Vite, MySQL qlvt (9 bảng)", v0: true, v1: true, v2: true, v3: true },
  { epic: "Xác thực", name: "US1.1, US2.1 – Đăng ký & Đăng nhập JWT", v0: false, v1: true, v2: true, v3: true },
  { epic: "Phòng học", name: "US6.1 – Thêm & xem danh sách phòng học", v0: false, v1: true, v2: true, v3: true },
  { epic: "Thiết bị", name: "US7.1 – Thêm & xem danh sách thiết bị", v0: false, v1: true, v2: true, v3: true },
  { epic: "Mượn – Trả", name: "US8.1–US8.3, US9.1 – Lập, duyệt, giao, thu thiết bị cơ bản", v0: false, v1: true, v2: true, v3: true },
  { epic: "Tài khoản", name: "US4.1, US5.1, US5.2 – Hồ sơ cá nhân, tài khoản, lịch sử thao tác", v0: false, v1: false, v2: true, v3: true },
  { epic: "Tra cứu & Sửa", name: "US6.2–6.3, US7.2–7.3 – Sửa, tìm kiếm phòng học & thiết bị", v0: false, v1: false, v2: true, v3: true },
  { epic: "Mượn – Trả NC", name: "US8.4, US9.2 – Phiếu mượn của tôi, ghi tình trạng khi trả", v0: false, v1: false, v2: true, v3: true },
  { epic: "Sự cố", name: "US10.1, US10.2 – Báo lỗi sự cố & chuông thông báo", v0: false, v1: false, v2: true, v3: true },
  { epic: "Bảo mật", name: "US3.1 – Quên mật khẩu & đặt lại mật khẩu", v0: false, v1: false, v2: false, v3: true },
  { epic: "Tài sản", name: "US7.4 – Thanh lý thiết bị hỏng nặng", v0: false, v1: false, v2: false, v3: true },
  { epic: "Bảo trì", name: "US10.3, US10.4 – Cập nhật sửa chữa & nghiệm thu 2 nhánh", v0: false, v1: false, v2: false, v3: true },
  { epic: "Báo cáo", name: "US11.1, US11.2 – Dashboard thống kê & xuất CSV", v0: false, v1: false, v2: false, v3: true },
];

const mark = (ok) =>
  ok ? (
    <CheckCircleFilled style={{ color: "#10b981", fontSize: 16 }} />
  ) : (
    <CloseCircleOutlined style={{ color: "#cbd5e1", fontSize: 16 }} />
  );

export default function VersionsPage() {
  const navigate = useNavigate();
  const { version } = useVersion();

  return (
    <div className="slide-up">
      <div className="page-header">
        <div>
          <h1>Trình diễn các phiên bản theo Sprint</h1>
          <p className="page-header-sub">
            Chuyển đổi trực tiếp giữa V0, V1.0, V2.0, V3.0 bằng nút bên dưới hoặc gõ URL <code>/00</code>, <code>/01</code>, <code>/02</code>, <code>/03</code>.
          </p>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16, marginBottom: 22 }}>
        {Object.values(VERSION_META).map((m) => {
          const active = version === m.key;
          return (
            <div
              key={m.key}
              className="table-card"
              style={{
                padding: 18,
                border: active ? "2px solid var(--primary, #4f46e5)" : "1px solid var(--border)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 12,
              }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                  <Tag color={active ? "blue" : "default"} style={{ fontWeight: 700, fontSize: 13 }}>
                    {m.label}
                  </Tag>
                  <code style={{ fontSize: 12, color: "var(--text-muted)" }}>/{m.key}</code>
                </div>
                <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 4 }}>{m.sprint}</div>
                <div style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.5 }}>{m.summary}</div>
              </div>
              <Button
                type={active ? "primary" : "default"}
                icon={<ArrowRightOutlined />}
                onClick={() => navigate(m.defaultPath)}
                block
              >
                {active ? `Đang xem ${m.label}` : `Mở phiên bản ${m.label}`}
              </Button>
            </div>
          );
        })}
      </div>

      <div className="table-card">
        <div className="table-toolbar">
          <h3 style={{ margin: 0 }}>Ma trận tính năng theo từng phiên bản</h3>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Phân hệ</th>
              <th>Chức năng / User Story</th>
              <th style={{ textAlign: "center" }}>V0 (/00)</th>
              <th style={{ textAlign: "center" }}>V1.0 (/01)</th>
              <th style={{ textAlign: "center" }}>V2.0 (/02)</th>
              <th style={{ textAlign: "center" }}>V3.0 (/03)</th>
            </tr>
          </thead>
          <tbody>
            {MATRIX.map((row, idx) => (
              <tr key={idx}>
                <td><Tag>{row.epic}</Tag></td>
                <td>{row.name}</td>
                <td style={{ textAlign: "center" }}>{mark(row.v0)}</td>
                <td style={{ textAlign: "center" }}>{mark(row.v1)}</td>
                <td style={{ textAlign: "center" }}>{mark(row.v2)}</td>
                <td style={{ textAlign: "center" }}>{mark(row.v3)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

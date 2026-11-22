# Hệ Thống Quản Lý Thiết Bị Và Vật Tư (Equipment & Asset Management System)

Dự án phần mềm quản lý toàn diện vòng đời thiết bị, vật tư, quy trình mượn - trả và bảo dưỡng sửa chữa thiết bị dành cho tổ chức / doanh nghiệp.

---

## 🛠 Công nghệ sử dụng (Tech Stack)

### Backend
- **Ngôn ngữ:** Java 17
- **Framework:** Spring Boot 3.3.4
- **ORM / Persistence:** Spring Data JPA, Hibernate
- **Database:** MySQL
- **Bảo mật:** JWT (JSON Web Token)
- **Công cụ hỗ trợ:** Lombok, Maven

### Frontend
- **Framework / Thư viện:** React 19, React Router DOM v7
- **Build Tool:** Vite
- **UI Kit:** Ant Design (AntD v6), Ant Design Icons
- **HTTP Client:** Axios
- **Xử lý thời gian:** Dayjs

---

## 🚀 Các tính năng chính

1. **Quản lý thiết bị & vật tư:**
   - Theo dõi danh mục thiết bị, tình trạng hoạt động (Tốt, Hỏng, Đang bảo trì,...), phân loại và vị trí lưu trữ (phòng máy, kho).
2. **Quy trình Mượn - Trả:**
   - Tạo phiếu mượn thiết bị, gán người mượn và nhân viên xử lý.
   - Quản lý chi tiết danh sách thiết bị mượn, ngày mượn, ngày hẹn trả và trạng thái hoàn trả.
3. **Quản lý bảo trì & sửa chữa:**
   - Ghi nhận yêu cầu và tiến độ xử lý bảo trì (IN_PROGRESS, COMPLETED,...).
   - Mô tả sự cố và thống kê thiết bị cần sửa chữa.
4. **Quản lý nhân sự & người mượn:**
   - Danh sách nhân viên, tài khoản người mượn.
5. **Xác thực & Phân quyền:**
   - Đăng nhập bảo mật sử dụng JWT.
   - Phân quyền theo vai trò (`ADMIN`, `STAFF`).
6. **Bảng điều khiển (Dashboard):**
   - Thống kê tổng số thiết bị, số thiết bị đang mượn, số thiết bị đang bảo trì và thông báo hệ thống.

---

## 📦 Hướng dẫn cài đặt & Khởi chạy

### 1. Cơ sở dữ liệu (MySQL)
- Mở MySQL Workbench hoặc trình quản lý cơ sở dữ liệu.
- Chạy script SQL: `Nhom13_DB_Sql (1).sql` để khởi tạo database `qlvt` và dữ liệu mẫu.
- Cấu hình thông tin kết nối tại `Backend/src/main/resources/application.properties`:
  ```properties
  spring.datasource.url=jdbc:mysql://localhost:3306/qlvt?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true&characterEncoding=UTF-8
  spring.datasource.username=root
  spring.datasource.password=<your_password>
  ```

### 2. Khởi chạy Backend
```bash
cd Backend
mvn spring-boot:run
```
*Backend API chạy tại:* `http://localhost:8081/api`

### 3. Khởi chạy Frontend
```bash
cd Frontend
npm install
npm run dev
```
*Giao diện người dùng chạy tại:* `http://localhost:5173` (hoặc cổng hiển thị trên terminal).

# Hệ Thống Quản Lý Vật Tư & Thiết Bị Phòng Học

Ứng dụng web hỗ trợ quản lý tập trung danh mục phòng học, thiết bị, quy trình đăng ký mượn/trả và bảo trì sự cố.

---

## 🔑 Tài khoản kiểm thử hệ thống

Để phục vụ việc kiểm thử phân quyền trên từng vai trò, vui lòng sử dụng các tài khoản mặc định sau:

| Vai trò | Tên đăng nhập | Mật khẩu | Quyền hạn chính |
| :--- | :---: | :---: | :--- |
| **Cán bộ Quản lý (`ADMIN`)** | `admin` | `123456` | Quản lý toàn bộ phòng học, thiết bị, duyệt/từ chối phiếu mượn trả, xử lý bảo trì, quản lý tài khoản người dùng, xem nhật ký thao tác và xuất báo cáo Excel/CSV. |
| **Giảng viên / Nhân viên (`STAFF`)** | `staff1` | `123456` | Tra cứu danh mục phòng học và thiết bị, tạo phiếu đăng ký mượn thiết bị, gửi báo cáo sự cố/hỏng hóc và quản lý hồ sơ cá nhân. |

> **Lưu ý:** Bạn cũng có thể tự tạo tài khoản mới với vai trò người dùng thông qua tab **Đăng ký tài khoản** ngay trên màn hình đăng nhập.

---

## 🚀 Hướng dẫn khởi chạy nhanh

### 1. Cơ sở dữ liệu (MySQL)
1. Khởi động dịch vụ MySQL trên cổng mặc định `3306`.
2. Tạo database mới với chuẩn mã hóa UTF-8 để hiển thị đầy đủ tiếng Việt:
   ```sql
   CREATE DATABASE qlvt CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```
3. Import file SQL dữ liệu mẫu (`Nhom13_DB_Sql.sql`) vào database `qlvt`.

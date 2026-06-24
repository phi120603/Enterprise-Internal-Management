# Hướng dẫn Deploy Hệ thống lên Render (Backend) và Vercel (Frontend) với Supabase PostgreSQL

Tài liệu này hướng dẫn chi tiết từng bước để triển khai hệ thống sau khi đã cấu hình các biến môi trường, Dockerfile và tích hợp driver PostgreSQL cho Supabase.

---

## 1. Chuẩn bị Cơ sở dữ liệu trên Supabase (Khuyên dùng)

Supabase cung cấp cơ sở dữ liệu PostgreSQL miễn phí rất phù hợp để thay thế SQL Server khi deploy lên Render.

1. Truy cập [Supabase](https://supabase.com/) và đăng nhập/đăng ký.
2. Click **New Project** -> Điền tên dự án và mật khẩu Database của bạn (hãy lưu mật khẩu này lại!).
3. Chờ vài phút để Supabase khởi tạo Database.
4. Sau khi khởi tạo xong, truy cập vào **Project Settings** (icon răng cưa ở menu bên trái) -> Chọn tab **Database**.
5. Cuộn xuống phần **Connection string** -> Chọn tab **URI**.
6. Copy đường dẫn connection string. Nó sẽ có dạng như sau:
   `postgresql://postgres.[username]:[password]@aws-0-ap-southeast-1.pooler.supabase.com:5432/postgres`
7. Đổi URI này sang định dạng **JDBC** của Java:
   * URL gốc: `postgresql://postgres.[username]:[password]@aws-0-ap-southeast-1.pooler.supabase.com:5432/postgres`
   * Đổi thành JDBC URL: `jdbc:postgresql://aws-0-ap-southeast-1.pooler.supabase.com:5432/postgres?sslmode=require`
   * Username của bạn mặc định là: `postgres` hoặc `postgres.[username]` (lấy từ phần connection string trên).
   * Mật khẩu của bạn là mật khẩu database bạn đã điền lúc tạo project.

> [!TIP]
> Hệ thống Spring Boot đã được cấu hình chế độ `spring.jpa.hibernate.ddl-auto=update`. Khi backend được deploy thành công và kết nối tới Supabase lần đầu, Hibernate sẽ tự động tạo toàn bộ bảng và cấu trúc cơ sở dữ liệu trên Supabase cho bạn.

---

## 2. Deploy Backend (Spring Boot) lên Render

Render hỗ trợ build qua Dockerfile mà chúng ta đã tạo sẵn. Các bước thực hiện:

1. **Đăng nhập** vào [Render Dashboard](https://dashboard.render.com/).
2. Click **New** -> **Web Service**.
3. Kết nối với tài khoản GitHub/GitLab của bạn và chọn repository `BE-SEP490`.
4. Điền các thông tin cơ bản:
   * **Name**: Đặt tên cho Web Service (ví dụ: `sep490-backend`).
   * **Region**: Chọn khu vực gần bạn (ví dụ: `Singapore (Southeast Asia)`).
   * **Branch**: Chọn branch chính (ví dụ: `main`).
   * **Root Directory**: Để trống (vì file `Dockerfile` và `pom.xml` nằm ở thư mục gốc của repository).
   * **Runtime**: Render sẽ tự động phát hiện `Dockerfile` và chọn runtime là **Docker**.
   * **Instance Type**: Chọn **Free** (hoặc gói cấu hình bạn muốn).
5. Cuộn xuống và click vào **Advanced** để cấu hình các biến môi trường (**Environment Variables**):
   * Thêm các key sau để chuyển đổi từ SQL Server sang Supabase PostgreSQL:
     * `SPRING_DATASOURCE_DRIVER_CLASS_NAME`: `org.postgresql.Driver`
     * `SPRING_DATASOURCE_URL`: (Địa chỉ JDBC URL của Supabase ở bước 1) `jdbc:postgresql://aws-0-ap-southeast-1.pooler.supabase.com:5432/postgres?sslmode=require`
     * `SPRING_DATASOURCE_USERNAME`: (Username database Supabase của bạn, thường là `postgres` hoặc `postgres.[tên-project]`)
     * `SPRING_DATASOURCE_PASSWORD`: (Mật khẩu database Supabase của bạn)
     * `CORS_ALLOWED_ORIGINS`: Địa chỉ URL của Frontend sau khi deploy trên Vercel (ví dụ: `https://ten-du-an-cua-ban.vercel.app`, bạn có thể cập nhật biến này sau khi có URL Vercel).
     * `APP_HOST`: Link backend Render của chính nó (ví dụ: `https://sep490-backend.onrender.com`).
     * `JWT_SECRET` *(Tùy chọn)*: Khóa bí mật ký JWT Token (Mặc định: `K0x+PfZ93TBjOaBeVtUcK3Mq1dTu2BBYMBS2mEYsfUA=`).
     * `SPRING_MAIL_USERNAME` / `SPRING_MAIL_PASSWORD` *(Tùy chọn)*: Email và mật khẩu ứng dụng (App Password) của Gmail dùng để gửi mail.
     * `REDIS_HOST` / `REDIS_PORT` / `REDIS_PASSWORD` *(Tùy chọn)*: Địa chỉ host, port và mật khẩu của máy chủ Redis Labs.
     * `CLOUDINARY_CLOUD_NAME` / `CLOUDINARY_API_KEY` / `CLOUDINARY_API_SECRET` *(Tùy chọn)*: Thông tin tài khoản Cloudinary để tải và lưu trữ hình ảnh.
6. Click **Create Web Service**. Render sẽ bắt đầu build Docker container và deploy. Sau khi hoàn thành, bạn sẽ nhận được một URL backend dạng: `https://ten-dich-vu.onrender.com`.

---

## 3. Deploy Frontend (Vite) lên Vercel

Frontend được deploy trực tiếp lên Vercel. Vì frontend nằm ở thư mục con `fe/`, bạn cần cấu hình **Root Directory** trên Vercel.

1. Đăng nhập vào [Vercel Dashboard](https://vercel.com/).
2. Click **Add New** -> **Project**.
3. Chọn repository `BE-SEP490` và click **Import**.
4. Ở phần **Configure Project**:
   * **Project Name**: Đặt tên dự án frontend (ví dụ: `sep490-frontend`).
   * **Framework Preset**: Chọn **Vite**.
   * **Root Directory**: Click **Edit** và chọn thư mục `fe` (đây là bước quan trọng nhất!).
   * **Build and Output Settings**: Để mặc định (Vercel tự cấu hình cho Vite thông qua file `fe/vercel.json`).
5. Thiết lập liên kết URL Backend:
   * **Cách 1: Sử dụng Vercel Proxy (Không cần cấu hình Env trên Vercel)**
     * Mở file `fe/vercel.json` trong dự án.
     * Thay đổi địa chỉ URL nháp `https://your-backend-service.onrender.com` thành địa chỉ URL backend Render thật của bạn vừa deploy ở Bước 2.
     * Commit và push code lên GitHub. Vercel sẽ tự động proxy các request `/api/*` tới Render mà không lo lỗi CORS.
   * **Cách 2: Sử dụng biến môi trường Vercel (Nếu giữ nguyên vercel.json)**
     * Mở phần **Environment Variables** trên Vercel Dashboard.
     * Thêm biến: **Key**: `VITE_API_BASE_URL`
     * **Value**: Địa chỉ URL backend Render của bạn (ví dụ: `https://ten-dich-vu.onrender.com`).
6. Click **Deploy**. Vercel sẽ tự động cài đặt dependency, build project và deploy. Sau khi hoàn tất, bạn sẽ nhận được URL frontend (ví dụ: `https://ten-du-an.vercel.app`).

---

## 4. Đồng bộ CORS giữa FE và BE (Nếu dùng Cách 2)

Nếu bạn cấu hình theo **Cách 2** ở trên, sau khi frontend đã deploy hoàn tất trên Vercel và bạn có URL chính thức (ví dụ: `https://ten-du-an.vercel.app`):
1. Quay lại trang cấu hình của Backend trên **Render**.
2. Vào tab **Environment** (hoặc **Settings**).
3. Cập nhật biến môi trường `CORS_ALLOWED_ORIGINS` bằng cách điền URL của Vercel vào.
4. Render sẽ tự động redeploy để áp dụng cấu hình mới.

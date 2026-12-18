# sandwich beauty: Website bán mỹ phẩm tích hợp trợ lý phân tích da

Đồ án tốt nghiệp: **"Xây dựng website bán mỹ phẩm tích hợp trợ lý ảo phân tích da và gợi ý sản phẩm cá nhân hóa"**.

Website bán mỹ phẩm chăm sóc da. Khách chụp ảnh khuôn mặt, hệ thống chấm điểm các chỉ số da, khoanh vùng từng nốt mụn (mô hình YOLO tự huấn luyện) và gợi ý chu trình chăm da 4 bước. Sản phẩm gợi ý chỉ lấy từ những sản phẩm đang bán và còn hàng.

## Tác giả

| Họ tên | MSSV | Email | Điện thoại |
|---|---|---|---|
| Trần Hoàng Oanh | 110123037 | oanhtran.231205@gmail.com | 0362 200 540 |

Giảng viên hướng dẫn: Ths. Nguyễn Hoàng Duy Thiện

## Chức năng chính

**Khách hàng**
- Xem, tìm kiếm và lọc sản phẩm theo danh mục, thương hiệu, loại da, thành phần, giá. Mỗi sản phẩm có nhiều dung tích, mỗi dung tích một giá.
- **Phân tích da từ ảnh**: chấm 6 chỉ số da theo thang 1–10, đếm và khoanh từng nốt mụn, gợi ý chu trình 4 bước (làm sạch, đặc trị, dưỡng ẩm, chống nắng). Ảnh không được lưu, chỉ lưu kết quả.
- **Trợ lý da AI**: trò chuyện và nhận gợi ý sản phẩm theo loại da, vấn đề da, thành phần cần tránh.
- Giỏ hàng, sổ địa chỉ, mã giảm giá, danh sách yêu thích.
- Thanh toán bằng **COD**, **chuyển khoản VietQR** hoặc **ZaloPay** (sandbox). Có thể theo dõi và hủy đơn, viết đánh giá sau khi nhận hàng.
- Tài khoản: đăng ký, đăng nhập (email hoặc Google), xác minh email, quên/đặt lại mật khẩu.

**Quản trị viên** (`/admin`)
- Tổng quan doanh thu và biểu đồ.
- Đơn hàng, trả hàng/hoàn tiền, khách hàng, mã giảm giá.
- Sản phẩm (ảnh lưu trên Cloudinary), danh mục, thương hiệu, kho hàng (nhập/xuất có ghi lý do, nhập từ Excel).
- Tin nhắn liên hệ, bản tin email.
- Báo cáo (xuất CSV), kiểm tra dữ liệu cho AI, kiểm tra sẵn sàng vận hành, nhật ký thao tác.

**Điểm kỹ thuật đáng chú ý**
- Không bán vượt tồn kho: tạo đơn trong giao dịch (transaction) MongoDB và trừ kho có điều kiện.
- Giữ hàng trong lúc chờ thanh toán: 15 phút với ZaloPay, 24 giờ với chuyển khoản. Quá hạn thì đơn tự hủy và hàng được trả lại kho.
- Chống tạo trùng đơn khi bấm nhiều lần (idempotency key).
- Xác thực kết quả thanh toán ZaloPay bằng chữ ký HMAC.
- Mật khẩu mã hóa bằng bcrypt. Đăng nhập dùng JWT, có phân quyền khách hàng/quản trị.

## Công nghệ

| Phần | Công nghệ |
|---|---|
| Giao diện | React 19, Vite, React Router, Axios, lucide-react |
| Máy chủ | Node.js, Express, Mongoose |
| Cơ sở dữ liệu | MongoDB Atlas |
| AI | Google Gemini (phân tích ảnh, trò chuyện); YOLO xuất sang ONNX chạy bằng `onnxruntime-node` (phát hiện mụn) |
| Lưu ảnh | Cloudinary |
| Thanh toán | ZaloPay (sandbox), VietQR |
| Kiểm thử | Vitest, Testing Library, các script kiểm thử offline của backend |

## Cấu trúc thư mục

```
SkinAdvisorShop/
├── README.md
├── backend/              API Node.js + Express
│   ├── controllers/      Xử lý từng nhóm chức năng (sản phẩm, đơn hàng, thanh toán, AI...)
│   ├── models/           Lược đồ MongoDB (Mongoose)
│   ├── routes/           Khai báo đường dẫn API
│   ├── services/         Nghiệp vụ: thanh toán, giữ hàng, phân tích da, gợi ý sản phẩm
│   ├── middleware/       Kiểm tra đăng nhập, phân quyền
│   ├── ml/models/        Mô hình phát hiện mụn (acne_yolo.onnx)
│   ├── data/             Dữ liệu danh mục sản phẩm, thành phần có nguồn
│   └── scripts/          Script nạp dữ liệu, chẩn đoán, kiểm thử
├── frontend/             Giao diện React + Vite
│   └── src/
│       ├── pages/        Các trang (admin/ là trang quản trị)
│       ├── components/   Thành phần giao diện dùng lại
│       ├── contexts/     Trạng thái dùng chung: đăng nhập, giỏ hàng, yêu thích
│       └── test/         Kiểm thử giao diện
├── ml/                   Notebook huấn luyện YOLO (phiên bản 2)
├── src/                  Tài nguyên và dữ liệu thử nghiệm
│   ├── anh/              Ảnh gốc sản phẩm
│   ├── ml/               Notebook huấn luyện và kết quả (training-report)
│   ├── docs/             Hướng dẫn cấu hình Cloudinary, Google OAuth; ghi chú thiết kế
│   └── scripts/, models/, utils/   Script hỗ trợ demo, rà soát giá
├── progress-report/      Báo cáo tiến độ
├── thesis/               Tài liệu đồ án
│   ├── doc/              Báo cáo, ERD, use case, wireframe
│   ├── pdf/              Bản PDF
│   ├── html/             Bản web
│   ├── abs/              Slide, video demo
│   └── refs/             Tài liệu tham khảo
├── soft/                 Danh sách phần mềm sử dụng
└── docker/               Dockerfile, docker-compose, cấu hình Nginx để triển khai
```

> **Ghi chú về thư mục `src`:** theo mẫu, `src/` chứa các tập tin nguồn. Mã nguồn chính của website được đặt ở
> hai thư mục `backend/` (máy chủ) và `frontend/` (giao diện) ngay tại thư mục gốc, để mỗi phần chạy và triển khai
> độc lập (mỗi thư mục có `package.json` riêng, host trỏ thẳng vào). Thư mục `src/` chứa các tập tin nguồn phụ trợ:
> ảnh gốc sản phẩm, notebook huấn luyện mô hình, script hỗ trợ và dữ liệu thử nghiệm.

## Cài đặt và chạy

Yêu cầu: **Node.js 24** và một cụm **MongoDB Atlas** (hoặc MongoDB cài trên máy).

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env      # rồi điền các giá trị ở bảng bên dưới
npm run db:doctor         # kiểm tra kết nối MongoDB (không in mật khẩu)
npm run dev               # chạy tại http://localhost:5000
```

Các biến môi trường chính trong `backend/.env`:

| Biến | Ý nghĩa |
|---|---|
| `MONGO_URI` | Chuỗi kết nối MongoDB |
| `BUSINESS_DB_NAME` | Tên cơ sở dữ liệu nghiệp vụ (mặc định `skinora_prod`) |
| `JWT_SECRET` | Khóa ký phiên đăng nhập, chuỗi ngẫu nhiên **ít nhất 32 ký tự** |
| `GEMINI_API_KEY`, `GEMINI_MODEL` | Khóa và model Gemini cho phân tích da và trợ lý AI |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | Lưu ảnh sản phẩm |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Đăng nhập bằng Google |
| `ZALOPAY_APP_ID`, `ZALOPAY_KEY1`, `ZALOPAY_KEY2`, `ZALOPAY_ENDPOINT` | ZaloPay (file mẫu đã có sẵn khóa sandbox công khai) |
| `BANK_CODE`, `BANK_ACCOUNT_NO`, `BANK_ACCOUNT_NAME` | Thông tin nhận chuyển khoản VietQR |
| `RESEND_API_KEY`, `MAIL_FROM` | Gửi email xác minh và quên mật khẩu |
| `FRONTEND_URL`, `CORS_ORIGINS` | Địa chỉ giao diện được phép gọi API |

> Dùng MongoDB Atlas thì vào **Network Access** và thêm IP của máy (hoặc `0.0.0.0/0` khi phát triển), nếu không backend sẽ báo lỗi kết nối. Lệnh `npm run db:doctor` sẽ chỉ ra nguyên nhân.

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env      # VITE_API_URL=http://localhost:5000/api
npm run dev               # mở địa chỉ Vite in ra, thường là http://localhost:5173
```

### 3. Tài khoản quản trị

Đăng ký một tài khoản trên website, sau đó đổi trường `role` của tài khoản đó thành `"admin"` trong collection `users` (dùng MongoDB Atlas hoặc MongoDB Compass). Đăng nhập lại rồi vào `/admin`.

### 4. Chạy bằng Docker

```bash
docker compose -f docker/docker-compose.yml up --build
```

Giao diện ở http://localhost:8080, API ở http://localhost:5000. Chi tiết xem [docker/README.md](docker/README.md).

## Kiểm thử

```bash
# Giao diện (chạy trong thư mục frontend)
npx vitest run
npm run lint

# Backend: các script kiểm thử offline, không cần mạng, ví dụ
cd backend
npm run test:zalopay:offline
node scripts/testSkinMetricsOffline.js
node scripts/testLiveReleaseOffline.js
```

Danh sách đầy đủ các lệnh `test:*` nằm trong `backend/package.json`.

## Bảo mật

- File `.env` chứa mật khẩu và các khóa thật, **không** được đưa lên Git (đã khai báo trong `.gitignore`).
- ZaloPay trong đồ án chạy ở chế độ **sandbox**, tiền thử, không phải giao dịch thật. Muốn bán thật cần khóa chính thức và địa chỉ callback HTTPS.
- Trang **Quản trị → Sẵn sàng vận hành** liệt kê các điều kiện cần đạt trước khi đưa website lên môi trường thật.

## Tài liệu thêm

- Cấu hình Cloudinary: [src/docs/cloudinary-setup.md](src/docs/cloudinary-setup.md)
- Đăng nhập Google: [src/docs/google-oauth-setup.md](src/docs/google-oauth-setup.md)
- Mô hình phát hiện mụn: [src/ml/README.md](src/ml/README.md)

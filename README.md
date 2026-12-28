<div align="center">

<img src="frontend/public/favicon.svg" alt="sandwich beauty" width="88" />

# sandwich beauty

### Website bán mỹ phẩm tích hợp trợ lý phân tích da

*Đồ án tốt nghiệp: "Xây dựng website bán mỹ phẩm tích hợp trợ lý ảo phân tích da và gợi ý sản phẩm cá nhân hóa"*

[![Website](https://img.shields.io/badge/Website-sandwich--beauty.vercel.app-7a2048?style=for-the-badge&logo=vercel&logoColor=white)](https://sandwich-beauty.vercel.app)
[![API](https://img.shields.io/badge/API-Render-46e3b7?style=for-the-badge&logo=render&logoColor=white)](https://cn-da23tta-tranhoangoanh-sandwich-beauty.onrender.com/api/health)

![React](https://img.shields.io/badge/React_19-20232a?logo=react&logoColor=61dafb)
![Vite](https://img.shields.io/badge/Vite-646cff?logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js_24-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express_5-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB_Atlas-47a248?logo=mongodb&logoColor=white)
![Gemini](https://img.shields.io/badge/Google_Gemini-8e75b2?logo=googlegemini&logoColor=white)
![YOLO](https://img.shields.io/badge/YOLO_→_ONNX-005ced?logo=onnx&logoColor=white)
![ZaloPay](https://img.shields.io/badge/ZaloPay-sandbox-0068ff)

</div>

---

Khách **chụp ảnh khuôn mặt** → hệ thống **chấm điểm 6 chỉ số da**, **khoanh vùng từng nốt mụn** bằng mô hình YOLO tự huấn luyện và **gợi ý chu trình chăm da 4 bước**. Sản phẩm gợi ý chỉ lấy từ những sản phẩm **đang bán và còn hàng**.

## Mục lục

- [Tác giả](#-tác-giả)
- [Chức năng chính](#-chức-năng-chính)
- [Công nghệ](#-công-nghệ)
- [Cấu trúc thư mục](#-cấu-trúc-thư-mục)
- [Cài đặt và chạy](#-cài-đặt-và-chạy)
- [Triển khai](#-triển-khai)
- [Kiểm thử](#-kiểm-thử)
- [Bảo mật](#-bảo-mật)
- [Tài liệu thêm](#-tài-liệu-thêm)

## 👩‍🎓 Tác giả

| Họ tên | MSSV | Email | Điện thoại |
|:---:|:---:|:---:|:---:|
| **Trần Hoàng Oanh** | 110123037 | 110123037@st.tvu.edu.vn | 0362 200 540 |

**Giảng viên hướng dẫn:** ThS. Nguyễn Hoàng Duy Thiện

## ✨ Chức năng chính

<table>
<tr>
<td width="50%" valign="top">

### 🛍️ Khách hàng

- Xem, tìm kiếm, lọc sản phẩm theo danh mục, thương hiệu, loại da, thành phần, giá. Mỗi dung tích một giá.
- **Phân tích da từ ảnh**: 6 chỉ số thang 1–10, đếm và khoanh từng nốt mụn, gợi ý chu trình 4 bước (làm sạch, đặc trị, dưỡng ẩm, chống nắng). Ảnh không được lưu, chỉ lưu kết quả.
- **Trợ lý da AI**: trò chuyện, nhận gợi ý theo loại da, vấn đề da, thành phần cần tránh.
- Giỏ hàng, sổ địa chỉ, mã giảm giá, danh sách yêu thích.
- Thanh toán **COD**, **chuyển khoản VietQR**, **ZaloPay**. Theo dõi, hủy đơn, đánh giá sau khi nhận hàng.
- Đăng ký, đăng nhập (email hoặc **Google**), xác minh email, quên mật khẩu.

</td>
<td width="50%" valign="top">

### 🛠️ Quản trị viên (`/admin`)

- Tổng quan doanh thu và biểu đồ.
- Đơn hàng, trả hàng / hoàn tiền, khách hàng, mã giảm giá.
- Sản phẩm (ảnh trên Cloudinary), danh mục, thương hiệu.
- Kho hàng: nhập / xuất có ghi lý do, nhập từ Excel.
- Tin nhắn liên hệ, bản tin email.
- Báo cáo (xuất CSV), kiểm tra dữ liệu cho AI, kiểm tra sẵn sàng vận hành, nhật ký thao tác.

</td>
</tr>
</table>

### ⚙️ Điểm kỹ thuật đáng chú ý

| | |
|---|---|
| 📦 **Không bán vượt tồn kho** | Tạo đơn trong transaction MongoDB, trừ kho có điều kiện |
| ⏳ **Giữ hàng khi chờ thanh toán** | 15 phút với ZaloPay, 24 giờ với chuyển khoản; quá hạn tự hủy và hoàn kho |
| 🔁 **Chống tạo trùng đơn** | Idempotency key khi bấm đặt hàng nhiều lần |
| 🔐 **Thanh toán an toàn** | Xác thực callback và trang kết quả ZaloPay bằng chữ ký HMAC; tự đối soát định kỳ khi lỡ callback |
| 🔑 **Tài khoản** | Mật khẩu bcrypt, phiên đăng nhập JWT, phân quyền khách hàng / quản trị |

## 🧰 Công nghệ

| Phần | Công nghệ |
|---|---|
| 🎨 Giao diện | React 19, Vite, React Router, Axios, lucide-react |
| 🖥️ Máy chủ | Node.js 24, Express 5, Mongoose |
| 🗄️ Cơ sở dữ liệu | MongoDB Atlas |
| 🤖 AI | Google Gemini (phân tích ảnh, trò chuyện); YOLO xuất ONNX chạy bằng `onnxruntime-node` (phát hiện mụn) |
| 🖼️ Lưu ảnh | Cloudinary |
| 💳 Thanh toán | ZaloPay (sandbox), VietQR |
| ✉️ Email | Gmail API / SMTP / Brevo / Resend (tự chọn theo biến môi trường) |
| 🧪 Kiểm thử | Vitest, Testing Library, các script kiểm thử offline của backend |
| 🚀 Triển khai | Vercel (giao diện), Render (API), Docker |

## 📁 Cấu trúc thư mục

```
SkinAdvisorShop/
├── README.md
├── backend/              API Node.js + Express
│   ├── controllers/      Xử lý từng nhóm chức năng (sản phẩm, đơn hàng, thanh toán, AI...)
│   ├── models/           Lược đồ MongoDB (Mongoose)
│   ├── routes/           Khai báo đường dẫn API
│   ├── services/         Nghiệp vụ: thanh toán, giữ hàng, phân tích da, gợi ý sản phẩm, gửi email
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

> [!NOTE]
> **Về thư mục `src`:** theo mẫu, `src/` chứa các tập tin nguồn. Mã nguồn chính của website đặt ở `backend/` (máy chủ)
> và `frontend/` (giao diện) ngay tại thư mục gốc, để mỗi phần chạy và triển khai độc lập (mỗi thư mục có
> `package.json` riêng, host trỏ thẳng vào). Thư mục `src/` chứa các tập tin nguồn phụ trợ: ảnh gốc sản phẩm,
> notebook huấn luyện mô hình, script hỗ trợ và dữ liệu thử nghiệm.

## 🚀 Cài đặt và chạy

**Yêu cầu:** Node.js 24 và một cụm MongoDB Atlas (hoặc MongoDB cài trên máy).

### 1️⃣ Backend

```bash
cd backend
npm install
cp .env.example .env      # rồi điền các giá trị ở bảng bên dưới
npm run db:doctor         # kiểm tra kết nối MongoDB (không in mật khẩu)
npm run dev               # chạy tại http://localhost:5000
```

<details>
<summary><b>Các biến môi trường chính trong <code>backend/.env</code></b> (bấm để xem)</summary>

| Biến | Ý nghĩa |
|---|---|
| `MONGO_URI` | Chuỗi kết nối MongoDB |
| `BUSINESS_DB_NAME` | Tên cơ sở dữ liệu nghiệp vụ (mặc định `skinora_prod`) |
| `JWT_SECRET` | Khóa ký phiên đăng nhập, chuỗi ngẫu nhiên **ít nhất 32 ký tự** |
| `GEMINI_API_KEY`, `GEMINI_MODEL` | Khóa và model Gemini cho phân tích da và trợ lý AI |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | Lưu ảnh sản phẩm |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_ALLOWED_ORIGINS` | Đăng nhập bằng Google |
| `ZALOPAY_APP_ID`, `ZALOPAY_KEY1`, `ZALOPAY_KEY2`, `ZALOPAY_ENDPOINT` | ZaloPay (file mẫu có sẵn khóa sandbox công khai) |
| `ZALOPAY_CALLBACK_URL`, `ZALOPAY_REDIRECT_URL` | Địa chỉ ZaloPay gọi về máy chủ và trả khách về giao diện |
| `ALLOW_ZALOPAY_SANDBOX` | `true` để bật ZaloPay sandbox khi chạy `NODE_ENV=production` |
| `BANK_CODE`, `BANK_ACCOUNT_NO`, `BANK_ACCOUNT_NAME` | Thông tin nhận chuyển khoản VietQR |
| `GMAIL_REFRESH_TOKEN` hoặc `SMTP_*` / `BREVO_API_KEY` / `RESEND_API_KEY`, `MAIL_FROM` | Gửi email xác minh và quên mật khẩu (xem chú thích trong `.env.example`) |
| `FRONTEND_URL`, `CORS_ORIGINS` | Địa chỉ giao diện được phép gọi API |
| `TRUST_PROXY` | Số lớp proxy phía trước (mặc định `1` khi chạy production) |

</details>

> [!TIP]
> Dùng MongoDB Atlas thì vào **Network Access** và thêm IP của máy (hoặc `0.0.0.0/0` khi phát triển), nếu không
> backend sẽ báo lỗi kết nối. Lệnh `npm run db:doctor` sẽ chỉ ra nguyên nhân.

### 2️⃣ Frontend

```bash
cd frontend
npm install
cp .env.example .env      # VITE_API_URL=http://localhost:5000/api
npm run dev               # mở địa chỉ Vite in ra, thường là http://localhost:5173
```

### 3️⃣ Tài khoản quản trị

Đăng ký một tài khoản trên website, sau đó đổi trường `role` của tài khoản đó thành `"admin"` trong collection `users`
(dùng MongoDB Atlas hoặc MongoDB Compass). Đăng nhập lại rồi vào `/admin`.

### 4️⃣ Chạy bằng Docker

```bash
docker compose -f docker/docker-compose.yml up --build
```

Giao diện ở http://localhost:8080, API ở http://localhost:5000. Chi tiết xem [docker/README.md](docker/README.md).

## 🌐 Triển khai

| Thành phần | Nền tảng | Địa chỉ |
|---|---|---|
| Giao diện | Vercel (thư mục gốc `frontend`) | https://sandwich-beauty.vercel.app |
| API | Render (thư mục gốc `backend`) | https://cn-da23tta-tranhoangoanh-sandwich-beauty.onrender.com/api |

- Vercel cần `VITE_API_URL` (địa chỉ API trên Render) và `VITE_GOOGLE_CLIENT_ID`.
- Render cần `NODE_ENV=production`, `CORS_ORIGINS` và `FRONTEND_URL` trỏ về địa chỉ Vercel.
- Render gói miễn phí chặn cổng SMTP, nên dùng **Gmail API** (`GMAIL_REFRESH_TOKEN`, lấy bằng `node scripts/gmailAuthorize.js`) để gửi email.
- Gói miễn phí của Render tạm ngủ khi không có truy cập; lần mở đầu tiên có thể chờ khoảng một phút.

## 🧪 Kiểm thử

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

## 🔒 Bảo mật

> [!IMPORTANT]
> File `.env` chứa mật khẩu và các khóa thật, **không** được đưa lên Git (đã khai báo trong `.gitignore`).

- ZaloPay trong đồ án chạy ở chế độ **sandbox**: tiền thử, không phải giao dịch thật. Muốn bán thật cần khóa chính thức và địa chỉ callback HTTPS.
- Trang **Quản trị → Sẵn sàng vận hành** liệt kê các điều kiện cần đạt trước khi đưa website lên môi trường thật.
- Chính sách quyền riêng tư của website: [/chinh-sach-quyen-rieng-tu](https://sandwich-beauty.vercel.app/chinh-sach-quyen-rieng-tu).

## 📚 Tài liệu thêm

- Cấu hình Cloudinary: [src/docs/cloudinary-setup.md](src/docs/cloudinary-setup.md)
- Đăng nhập Google: [src/docs/google-oauth-setup.md](src/docs/google-oauth-setup.md)
- Mô hình phát hiện mụn: [src/ml/README.md](src/ml/README.md)
- Chạy bằng Docker: [docker/README.md](docker/README.md)

---

<div align="center">

**sandwich beauty**: *Hiểu làn da, yêu chính mình.*

Trường Đại học Trà Vinh · 2026

</div>

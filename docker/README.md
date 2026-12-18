# docker

Các tập tin triển khai ứng dụng bằng Docker.

| Tập tin | Nội dung |
|---|---|
| `backend.Dockerfile` | Đóng gói API Node.js (`backend/`), kèm mô hình phát hiện mụn ONNX |
| `frontend.Dockerfile` | Build giao diện React (`frontend/`) rồi phục vụ bằng Nginx |
| `nginx.conf` | Cấu hình Nginx cho ứng dụng một trang (tải lại trang không bị 404) |
| `docker-compose.yml` | Chạy cả backend và frontend cùng lúc |

## Chạy trên máy

Yêu cầu: Docker Desktop đang chạy và đã có `backend/.env` (xem `backend/.env.example`).

```bash
docker compose -f docker/docker-compose.yml up --build
```

- Giao diện: http://localhost:8080
- API: http://localhost:5000/api/health

Cơ sở dữ liệu dùng MongoDB Atlas theo `MONGO_URI` trong `backend/.env`. Không kèm MongoDB trong compose vì
tạo đơn hàng dùng transaction, cần MongoDB chạy dạng replica set.

Đăng nhập Google khi chạy bằng Docker trên máy: thêm `http://localhost:8080` vào `GOOGLE_ALLOWED_ORIGINS`
trong `backend/.env` và vào Authorized JavaScript origins trên Google Cloud Console.

## Triển khai lên host

Backend (biến môi trường đặt trên host, không đưa `.env` vào image):

```bash
docker build -f docker/backend.Dockerfile -t sandwich-backend backend
docker run -p 5000:5000 --env-file backend/.env -e NODE_ENV=production sandwich-backend
```

Frontend (địa chỉ API được gắn vào lúc build):

```bash
docker build -f docker/frontend.Dockerfile -t sandwich-frontend \
  --build-arg VITE_API_URL=https://<ten-mien-backend>/api \
  --build-arg VITE_GOOGLE_CLIENT_ID=<google-client-id> frontend
docker run -p 80:80 sandwich-frontend
```

Khi `NODE_ENV=production`, backend bắt buộc có `JWT_SECRET` từ 32 ký tự và `CORS_ORIGINS` là địa chỉ `https://`.
Muốn dùng ZaloPay sandbox trên host thì đặt thêm `ALLOW_ZALOPAY_SANDBOX=true`.

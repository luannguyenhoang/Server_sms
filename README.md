# SMS Forwarder Server

Server API Node.js để nhận SMS từ Android app và lưu vào Aiven PostgreSQL database.

## Cài đặt

1. **Cài đặt dependencies:**
```bash
cd server
npm install
```

2. **Cấu hình database Aiven:**
   - Tạo PostgreSQL service trên https://console.aiven.io/
   - Copy connection string từ Aiven console
   - Tạo file `.env` từ `.env.example`
   - Điền thông tin database và API key

3. **Chạy server:**
```bash
# Development
npm run dev

# Production
npm start
```

## Cấu hình Aiven PostgreSQL

1. Đăng nhập vào https://console.aiven.io/
2. Tạo PostgreSQL service mới
3. Đợi service khởi động (vài phút)
4. Vào tab "Overview" để lấy connection string
5. Copy "Service URI" vào file `.env`

Ví dụ connection string:
```
postgres://avnadmin:password@pg-xxx.aivencloud.com:12345/defaultdb?sslmode=require
```

## API Endpoints

### POST /api/sms
Nhận SMS từ Android app
- **Headers:** `Authorization: Bearer YOUR_API_KEY`
- **Body:**
```json
{
  "sender": "+84901234567",
  "message": "Nội dung tin nhắn",
  "timestamp": 1234567890000,
  "deviceId": "android_device_id"
}
```

### GET /api/sms
Xem danh sách SMS đã lưu
- **Headers:** `Authorization: Bearer YOUR_API_KEY`
- **Query params:** `limit`, `offset`

### GET /health
Kiểm tra trạng thái server

## Deploy

Bạn có thể deploy server này lên:
- **Heroku:** Miễn phí với giới hạn
- **Railway:** Dễ deploy từ GitHub
- **DigitalOcean App Platform**
- **AWS/GCP/Azure**

## Bảo mật

- Sử dụng HTTPS trong production
- Tạo API key mạnh và bảo mật
- Giới hạn rate limiting nếu cần
- Backup database định kỳ
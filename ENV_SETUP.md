# Hướng dẫn Setup Environment Variables

## Tạo file .env

Tạo file `.env` trong thư mục `server/` với nội dung sau:

```env
# Aiven PostgreSQL Database Configuration
DATABASE_URL=postgres://avnadmin:AVNS_t21M0NitVZ2j6zomeEO@appsms-hoangluannguyen2806-0e79.d.aivencloud.com:22825/defaultdb?sslmode=require

# Database Connection Details
DB_HOST=appsms-hoangluannguyen2806-0e79.d.aivencloud.com
DB_PORT=22825
DB_NAME=defaultdb
DB_USER=avnadmin
DB_PASSWORD=AVNS_t21M0NitVZ2j6zomeEO
DB_SSL=true

# Server Configuration
PORT=3000
NODE_ENV=production
```

## Cách tạo file .env

### Trên Windows:
```bash
cd server
echo DATABASE_URL=postgres://avnadmin:AVNS_t21M0NitVZ2j6zomeEO@appsms-hoangluannguyen2806-0e79.d.aivencloud.com:22825/defaultdb?sslmode=require > .env
echo DB_HOST=appsms-hoangluannguyen2806-0e79.d.aivencloud.com >> .env
echo DB_PORT=22825 >> .env
echo DB_NAME=defaultdb >> .env
echo DB_USER=avnadmin >> .env
echo DB_PASSWORD=AVNS_t21M0NitVZ2j6zomeEO >> .env
echo DB_SSL=true >> .env
echo PORT=3000 >> .env
echo NODE_ENV=production >> .env
```

### Trên Linux/Mac:
```bash
cd server
cat > .env << EOF
DATABASE_URL=postgres://avnadmin:AVNS_t21M0NitVZ2j6zomeEO@appsms-hoangluannguyen2806-0e79.d.aivencloud.com:22825/defaultdb?sslmode=require
DB_HOST=appsms-hoangluannguyen2806-0e79.d.aivencloud.com
DB_PORT=22825
DB_NAME=defaultdb
DB_USER=avnadmin
DB_PASSWORD=AVNS_t21M0NitVZ2j6zomeEO
DB_SSL=true
PORT=3000
NODE_ENV=production
EOF
```

## Chạy server

Sau khi tạo file `.env`, chạy server:

```bash
cd server
npm install
npm start
```

## Kiểm tra kết nối

Server sẽ tự động:
1. Kết nối với Aiven PostgreSQL database
2. Tạo bảng `sms_messages` nếu chưa có
3. Chạy trên port 3000

Kiểm tra health check: `http://localhost:3000/health`

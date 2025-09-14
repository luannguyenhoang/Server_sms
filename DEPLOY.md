# Hướng dẫn Deploy Server lên Cloud

## Option 1: Railway (Khuyến nghị - Miễn phí)

1. Truy cập https://railway.app
2. Đăng nhập bằng GitHub
3. Tạo project mới từ GitHub repository
4. Chọn thư mục `server` làm root directory
5. Thêm các biến môi trường:
   - `DB_HOST`: appsms-hoangluannguyen2806-0e79.d.aivencloud.com
   - `DB_PORT`: 22825
   - `DB_NAME`: defaultdb
   - `DB_USER`: avnadmin
   - `DB_PASSWORD`: AVNS_t21M0NitVZ2j6zomeEO
6. Deploy và lấy URL (ví dụ: https://your-app.railway.app)

## Option 2: Render (Miễn phí)

1. Truy cập https://render.com
2. Tạo Web Service mới
3. Connect GitHub repository
4. Cấu hình:
   - Build Command: `cd server && npm install`
   - Start Command: `cd server && node server.js`
5. Thêm biến môi trường như trên
6. Deploy

## Option 3: Heroku (Miễn phí với giới hạn)

1. Tạo tài khoản Heroku
2. Cài Heroku CLI
3. Chạy lệnh:
```bash
cd server
heroku create your-app-name
heroku config:set DB_HOST=appsms-hoangluannguyen2806-0e79.d.aivencloud.com
heroku config:set DB_PORT=22825
heroku config:set DB_NAME=defaultdb
heroku config:set DB_USER=avnadmin
heroku config:set DB_PASSWORD=AVNS_t21M0NitVZ2j6zomeEO
git push heroku main
```

## Cập nhật Android App

Sau khi deploy thành công, cập nhật Server URL trong Android app thành URL cloud (ví dụ: https://your-app.railway.app)

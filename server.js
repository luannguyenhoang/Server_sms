const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const { Pool } = require('pg');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Kết nối PostgreSQL Aiven
const pool = new Pool({
  host: process.env.DB_HOST || 'appsms-hoangluannguyen2806-0e79.d.aivencloud.com',
  port: process.env.DB_PORT || 22825,
  database: process.env.DB_NAME || 'defaultdb',
  user: process.env.DB_USER || 'avnadmin',
  password: process.env.DB_PASSWORD || 'AVNS_t21M0NitVZ2j6zomeEO',
  ssl: {
    rejectUnauthorized: false
  }
});

// Kiểm tra kết nối database
pool.connect((err, client, release) => {
  if (err) {
    console.error('Lỗi kết nối database:', err);
  } else {
    console.log('Đã kết nối thành công với Aiven PostgreSQL');
    release();
  }
});

// Tạo bảng SMS nếu chưa có
const createTableQuery = `
  CREATE TABLE IF NOT EXISTS sms_messages (
    id SERIAL PRIMARY KEY,
    sender VARCHAR(20) NOT NULL,
    message TEXT NOT NULL,
    timestamp BIGINT NOT NULL,
    device_id VARCHAR(100) NOT NULL,
    received_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  );
`;

pool.query(createTableQuery)
  .then(() => console.log('Bảng SMS đã sẵn sàng'))
  .catch(err => console.error('Lỗi tạo bảng:', err));

// Không cần xác thực API key nữa vì sử dụng Aiven database

// Endpoint nhận SMS từ Android app
app.post('/api/sms', async (req, res) => {
  try {
    const { sender, message, timestamp, deviceId } = req.body;
    
    // Validate dữ liệu
    if (!sender || !message || !timestamp || !deviceId) {
      return res.status(400).json({
        success: false,
        message: 'Thiếu thông tin bắt buộc'
      });
    }
    
    // Lưu vào database
    const insertQuery = `
      INSERT INTO sms_messages (sender, message, timestamp, device_id)
      VALUES ($1, $2, $3, $4)
        RETURNING id;
    `;
    
    const result = await pool.query(insertQuery, [sender, message, timestamp, deviceId]);
    const smsId = result.rows[0].id;
    
    console.log(`SMS mới từ ${sender}: ${message.substring(0, 50)}...`);
    
    res.json({
      success: true,
      message: 'SMS đã được lưu thành công',
      id: smsId.toString()
    });
    
  } catch (error) {
    console.error('Lỗi lưu SMS:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi server nội bộ'
    });
  }
});

// Endpoint xem danh sách SMS (để test)
app.get('/api/sms', async (req, res) => {
  try {
    const { limit = 50, offset = 0 } = req.query;
    
    const selectQuery = `
      SELECT * FROM sms_messages 
      ORDER BY received_at DESC 
      LIMIT $1 OFFSET $2;
    `;
    
    const result = await pool.query(selectQuery, [limit, offset]);
    
    res.json({
      success: true,
      data: result.rows,
      total: result.rowCount
    });
    
  } catch (error) {
    console.error('Lỗi lấy danh sách SMS:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi server nội bộ'
    });
  }
});

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    service: 'SMS Forwarder API'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint không tồn tại'
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Có lỗi xảy ra'
  });
});

app.listen(PORT, () => {
  console.log(`Server đang chạy tại port ${PORT}`);
});
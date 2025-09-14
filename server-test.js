const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config();

const app = express();
const PORT = 3001;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Lưu SMS tạm thời trong memory (để test)
let smsMessages = [];
let messageId = 1;

console.log('🚀 Server test đang khởi động...');
console.log('📝 Chế độ test - không kết nối database');

// Không cần xác thực API key cho test
const authenticateApiKey = (req, res, next) => {
    next(); // Bỏ qua xác thực
};

// Endpoint nhận SMS từ Android app
app.post('/api/sms', authenticateApiKey, async (req, res) => {
    try {
        const { sender, message, timestamp, deviceId } = req.body;

        // Validate dữ liệu
        if (!sender || !message || !timestamp || !deviceId) {
            return res.status(400).json({
                success: false,
                message: 'Thiếu thông tin bắt buộc: sender, message, timestamp, deviceId'
            });
        }

        // Lưu vào memory (thay vì database)
        const smsData = {
            id: messageId++,
            sender,
            message,
            timestamp,
            deviceId,
            receivedAt: new Date().toISOString()
        };

        smsMessages.push(smsData);

        console.log(`📱 SMS mới từ ${sender}: ${message.substring(0, 50)}${message.length > 50 ? '...' : ''}`);
        console.log(`📊 Tổng số SMS đã nhận: ${smsMessages.length}`);

        res.json({
            success: true,
            message: 'SMS đã được lưu thành công',
            id: smsData.id.toString()
        });

    } catch (error) {
        console.error('❌ Lỗi lưu SMS:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server nội bộ'
        });
    }
});

// Endpoint xem danh sách SMS (để test)
app.get('/api/sms', authenticateApiKey, async (req, res) => {
    try {
        const { limit = 50, offset = 0 } = req.query;
        const start = parseInt(offset);
        const end = start + parseInt(limit);

        const paginatedMessages = smsMessages
            .slice()
            .reverse() // Mới nhất trước
            .slice(start, end);

        res.json({
            success: true,
            data: paginatedMessages,
            total: smsMessages.length,
            showing: paginatedMessages.length
        });

    } catch (error) {
        console.error('❌ Lỗi lấy danh sách SMS:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server nội bộ'
        });
    }
});

// Endpoint xóa tất cả SMS (để test)
app.delete('/api/sms', authenticateApiKey, (req, res) => {
    const count = smsMessages.length;
    smsMessages = [];
    messageId = 1;

    console.log(`🗑️ Đã xóa ${count} tin nhắn`);

    res.json({
        success: true,
        message: `Đã xóa ${count} tin nhắn`,
        deleted: count
    });
});

// Health check
app.get('/health', (req, res) => {
    res.json({
        status: 'OK',
        timestamp: new Date().toISOString(),
        service: 'SMS Forwarder API (Test Mode)',
        totalMessages: smsMessages.length,
        apiKey: process.env.API_KEY ? 'Configured' : 'Not configured'
    });
});

// Endpoint info
app.get('/', (req, res) => {
    res.json({
        service: 'SMS Forwarder API',
        mode: 'Test Mode',
        endpoints: {
            'POST /api/sms': 'Nhận SMS từ Android app',
            'GET /api/sms': 'Xem danh sách SMS',
            'DELETE /api/sms': 'Xóa tất cả SMS',
            'GET /health': 'Kiểm tra trạng thái'
        },
        authentication: 'Bearer token required',
        totalMessages: smsMessages.length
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
    console.error('❌ Server error:', err.stack);
    res.status(500).json({
        success: false,
        message: 'Có lỗi xảy ra'
    });
});

app.listen(PORT, () => {
    console.log(`✅ Server test đang chạy tại http://localhost:${PORT}`);
    console.log(`🔑 API Key: ${process.env.API_KEY || 'Chưa cấu hình'}`);
    console.log(`📖 Xem hướng dẫn tại: http://localhost:${PORT}`);
    console.log('');
    console.log('🧪 Sẵn sàng để test với Postman!');
});
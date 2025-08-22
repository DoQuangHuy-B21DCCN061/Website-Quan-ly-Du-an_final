const authService = require('../services/authService');
const { poolPromise } = require('../db');
const sql = require('mssql');
const bcrypt = require('bcrypt');
const {
    generateAccessToken,
    generateRefreshToken
} = require('../services/token');

exports.register = async (req, res) => {
    try {
        const { name, username, password, email, phone_number } = req.body;
        
        if (!name || name.trim() === '') {
            return res.status(400).json({ message: 'Tên là bắt buộc' });
        }
        
        if (name.trim().length > 256) {
            return res.status(400).json({ message: 'Tên không được vượt quá 256 ký tự' });
        }
        
        if (!username || username.trim() === '') {
            return res.status(400).json({ message: 'Tên đăng nhập là bắt buộc' });
        }
        
        if (username.trim().length > 256) {
            return res.status(400).json({ message: 'Tên đăng nhập không được vượt quá 256 ký tự' });
        }
        
        if (!password || password.length < 6) {
            return res.status(400).json({ message: 'Mật khẩu phải có ít nhất 6 ký tự' });
        }
        
        if (password.length > 256) {
            return res.status(400).json({ message: 'Mật khẩu không được vượt quá 256 ký tự' });
        }
        
        // Email val
        if (email && email.trim() !== '') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email.trim())) {
                return res.status(400).json({ message: 'Định dạng email không hợp lệ' });
            }
            
            if (email.trim().length > 256) {
                return res.status(400).json({ message: 'Email không được vượt quá 256 ký tự' });
            }
        }
        
        // Phone_number val
        if (phone_number && phone_number.trim() !== '') {
            const phoneRegex = /^[0-9+\-\s()]{10,15}$/;
            if (!phoneRegex.test(phone_number.trim())) {
                return res.status(400).json({ message: 'Số điện thoại không hợp lệ' });
            }
        }
        
        const result = await authService.registerUser(req.body);
        res.status(201).json(result); // { message, token }
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

exports.login = async (req, res) => {
    try {
        const { username, password } = req.body;
        
        // Validation
        if (!username || username.trim() === '') {
            return res.status(400).json({ message: 'Tên đăng nhập là bắt buộc' });
        }
        
        if (!password || password.trim() === '') {
            return res.status(400).json({ message: 'Mật khẩu là bắt buộc' });
        }
        
        const result = await authService.loginUser(req.body);
        res.status(200).json(result); // { message, token }
    } catch (err) {
        res.status(401).json({ message: err.message });
    }
};

exports.refreshtoken = async (req, res) => {
    const { refreshToken } = req.body;
    if (!refreshToken) return res.status(401).json({ message: 'Missing token' });

    try {
        const pool = await sql.connect(process.env.DB_CONFIG);

        const dbToken = await pool.request()
            .input('token', refreshToken)
            .query('SELECT * FROM refresh_tokens WHERE token = @token');

        if (!dbToken.recordset[0]) {
            return res.status(403).json({ message: 'Invalid refresh token' });
        }

        const storedToken = dbToken.recordset[0];
        if (new Date(storedToken.expires_at) < new Date()) {
            return res.status(403).json({ message: 'Refresh token expired' });
        }

        const payload = verifyRefreshToken(refreshToken);
        const newAccessToken = generateAccessToken({ id: payload.id, username: payload.username });

        res.json({ accessToken: newAccessToken });
    } catch (err) {
        res.status(403).json({ message: 'Invalid token' });
    }
};
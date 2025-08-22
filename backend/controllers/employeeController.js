const employeeService = require('../services/employeeService');

exports.getAll = async (req, res) => {
    try {
        const rows = await employeeService.getAll();
        res.json(rows);
    } catch (err) {
        console.error('Controller error in getAll:', err);
        
        if (err.message.includes('Database connection failed')) {
            return res.status(503).json({ 
                message: 'Database connection failed. Please check your database configuration.',
                error: err.message 
            });
        }
        
        if (err.message.includes('Database tables not found')) {
            return res.status(503).json({ 
                message: 'Database tables not found. Please run the database.sql script first.',
                error: err.message 
            });
        }
        
        res.status(500).json({ 
            message: 'Internal server error while fetching employees',
            error: err.message 
        });
    }
};

exports.getOne = async (req, res) => {
    try {
        const employeeId = parseInt(req.params.id);
        if (isNaN(employeeId) || employeeId < 1) {
            return res.status(400).json({ message: 'ID nhân viên không hợp lệ' });
        }

        const row = await employeeService.getById(employeeId);
        if (!row) return res.status(404).json({ message: 'Employee not found' });
        res.json(row);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.create = async (req, res) => {
    try {
        const { name, email, phone_number, join_date, account, center_id, tech_stack_ids } = req.body;

        // Validation
        if (!name || name.trim() === '') {
            return res.status(400).json({ message: 'Tên nhân viên là bắt buộc' });
        }

        if (name.trim().length > 256) {
            return res.status(400).json({ message: 'Tên nhân viên không được vượt quá 256 ký tự' });
        }

        if (!email || email.trim() === '') {
            return res.status(400).json({ message: 'Email nhân viên là bắt buộc' });
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.trim())) {
            return res.status(400).json({ message: 'Định dạng email không hợp lệ' });
        }

        if (email.trim().length > 256) {
            return res.status(400).json({ message: 'Email không được vượt quá 256 ký tự' });
        }

        // Phone number val
        if (phone_number && phone_number.trim() !== '') {
            const phoneRegex = /^[0-9+\-\s()]{10,15}$/;
            if (!phoneRegex.test(phone_number.trim())) {
                return res.status(400).json({ message: 'Số điện thoại không hợp lệ' });
            }
        }

        // Join date val
        if (join_date) {
            const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
            if (!dateRegex.test(join_date)) {
                return res.status(400).json({ message: 'Định dạng ngày vào làm không hợp lệ (YYYY-MM-DD)' });
            }

            const joinDate = new Date(join_date);
            if (isNaN(joinDate.getTime())) {
                return res.status(400).json({ message: 'Ngày vào làm không hợp lệ' });
            }
        }

        // Account val
        if (account) {
            if (account.username && account.username.trim().length > 256) {
                return res.status(400).json({ message: 'Tên đăng nhập không được vượt quá 256 ký tự' });
            }

            if (account.password && account.password.length < 6) {
                return res.status(400).json({ message: 'Mật khẩu phải có ít nhất 6 ký tự' });
            }
        }

        // Center ID vall
        if (center_id && (isNaN(center_id) || parseInt(center_id) < 1)) {
            return res.status(400).json({ message: 'ID trung tâm không hợp lệ' });
        }

        // Tech stack IDs val
        if (tech_stack_ids && Array.isArray(tech_stack_ids)) {
            for (const tsId of tech_stack_ids) {
                if (isNaN(tsId) || parseInt(tsId) < 1) {
                    return res.status(400).json({ message: 'ID tech stack không hợp lệ' });
                }
            }
        }

        const result = await employeeService.create(req.body);
        res.status(201).json(result);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

exports.update = async (req, res) => {
    try {
        const employeeId = parseInt(req.params.id);
        if (isNaN(employeeId) || employeeId < 1) {
            return res.status(400).json({ message: 'ID nhân viên không hợp lệ' });
        }

        const { name, email, phone_number, join_date, account, center_id, tech_stack_ids } = req.body;

        // Validation
        if (!name || name.trim() === '') {
            return res.status(400).json({ message: 'Tên nhân viên là bắt buộc' });
        }

        if (name.trim().length > 256) {
            return res.status(400).json({ message: 'Tên nhân viên không được vượt quá 256 ký tự' });
        }

        if (!email || email.trim() === '') {
            return res.status(400).json({ message: 'Email nhân viên là bắt buộc' });
        }

        // Email val
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.trim())) {
            return res.status(400).json({ message: 'Định dạng email không hợp lệ' });
        }

        if (email.trim().length > 256) {
            return res.status(400).json({ message: 'Email không được vượt quá 256 ký tự' });
        }

        // Phone number val
        if (phone_number && phone_number.trim() !== '') {
            const phoneRegex = /^[0-9+\-\s()]{10,15}$/;
            if (!phoneRegex.test(phone_number.trim())) {
                return res.status(400).json({ message: 'Số điện thoại không hợp lệ' });
            }
        }

        // Join date val
        if (join_date) {
            const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
            if (!dateRegex.test(join_date)) {
                return res.status(400).json({ message: 'Định dạng ngày vào làm không hợp lệ (YYYY-MM-DD)' });
            }

            const joinDate = new Date(join_date);
            if (isNaN(joinDate.getTime())) {
                return res.status(400).json({ message: 'Ngày vào làm không hợp lệ' });
            }
        }

        // Account val
        if (account) {
            if (account.username && account.username.trim().length > 256) {
                return res.status(400).json({ message: 'Tên đăng nhập không được vượt quá 256 ký tự' });
            }

            if (account.password && account.password.length < 6) {
                return res.status(400).json({ message: 'Mật khẩu phải có ít nhất 6 ký tự' });
            }
        }

        // Center ID val
        if (center_id && (isNaN(center_id) || parseInt(center_id) < 1)) {
            return res.status(400).json({ message: 'ID trung tâm không hợp lệ' });
        }

        // Tech stack IDs val
        if (tech_stack_ids && Array.isArray(tech_stack_ids)) {
            for (const tsId of tech_stack_ids) {
                if (isNaN(tsId) || parseInt(tsId) < 1) {
                    return res.status(400).json({ message: 'ID tech stack không hợp lệ' });
                }
            }
        }

        const result = await employeeService.update(employeeId, req.body);
        res.json(result);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

exports.remove = async (req, res) => {
    try {
        const employeeId = parseInt(req.params.id);
        if (isNaN(employeeId) || employeeId < 1) {
            return res.status(400).json({ message: 'ID nhân viên không hợp lệ' });
        }

        const result = await employeeService.remove(employeeId);
        res.json(result);
    } catch (err) {
        // Map internal errors to friendly named errors
        const code = err && err.code ? err.code : 'UNKNOWN_ERROR';
        switch (code) {
            case 'EMPLOYEE_NOT_FOUND':
                return res.status(404).json({ error: code, message: 'Không tìm thấy nhân viên' });
            case 'EMPLOYEE_IN_UNFINISHED_PROJECT':
                return res.status(409).json({ error: code, message: 'Không thể xóa nhân viên vì đang tham gia dự án chưa hoàn thiện' });
            case 'FK_CONSTRAINT':
                return res.status(409).json({ error: code, message: 'Không thể xóa do ràng buộc dữ liệu' });
            default:
                return res.status(500).json({ error: code, message: 'Lỗi khi xóa nhân viên' });
        }
    }
};

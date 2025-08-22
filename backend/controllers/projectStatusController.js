const projectStatusService = require('../services/projectStatusService');

// Lấy tất cả project statuses
exports.getAll = async (req, res) => {
    try {
        const projectStatuses = await projectStatusService.getAll();
        res.json(projectStatuses);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Lấy project status theo ID
exports.getById = async (req, res) => {
    try {
        const projectStatus = await projectStatusService.getById(req.params.id);
        if (!projectStatus) {
            return res.status(404).json({ message: 'Project status not found' });
        }
        res.json(projectStatus);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Tạo project status mới
exports.create = async (req, res) => {
    try {
        // Validation
        if (!req.body.name || req.body.name.trim() === '') {
            return res.status(400).json({ message: 'Project status name is required' });
        }
        
        const projectStatusData = {
            name: req.body.name.trim(),
            description: req.body.description || '',
            status: req.body.status || 'Active',
            project_typesid: req.body.project_typesid || null
        };
        
        const newProjectStatus = await projectStatusService.create(projectStatusData);
        res.status(201).json(newProjectStatus);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Cập nhật project status
exports.update = async (req, res) => {
    try {
        // Validation
        if (!req.body.name || req.body.name.trim() === '') {
            return res.status(400).json({ message: 'Project status name is required' });
        }
        
        const projectStatusData = {
            name: req.body.name.trim(),
            description: req.body.description || '',
            status: req.body.status || 'Active',
            project_typesid: req.body.project_typesid || null
        };
        
        const updatedProjectStatus = await projectStatusService.update(req.params.id, projectStatusData);
        res.json(updatedProjectStatus);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Xóa project status
exports.delete = async (req, res) => {
    try {
        const deleted = await projectStatusService.delete(req.params.id);
        if (!deleted) {
            return res.status(404).json({ message: 'Project status not found' });
        }
        res.json({ message: 'Project status deleted successfully' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const centerService = require('../services/centerService');

exports.getAllCenters = async (req, res) => {
    try {
        const centers = await centerService.getAllCenters();
        res.json(centers);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getCenterById = async (req, res) => {
    try {
        const centerId = parseInt(req.params.id);
        if (isNaN(centerId) || centerId < 1) {
            return res.status(400).json({ error: 'ID trung tâm không hợp lệ' });
        }
        
        const center = await centerService.getCenterById(centerId);
        if (!center) return res.status(404).json({ error: 'Center not found' });
        res.json(center);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.createCenter = async (req, res) => {
    try {
        const { name, description } = req.body;
        
        if (!name || name.trim() === '') {
            return res.status(400).json({ error: 'Tên trung tâm là bắt buộc' });
        }
        
        if (name.trim().length > 256) {
            return res.status(400).json({ error: 'Tên trung tâm không được vượt quá 256 ký tự' });
        }
        
        if (description && description.trim().length > 2048) {
            return res.status(400).json({ error: 'Mô tả trung tâm không được vượt quá 2048 ký tự' });
        }
        
        const centerData = {
            name: name.trim(),
            description: description ? description.trim() : ''
        };
        
        const newCenter = await centerService.createCenter(centerData);
        res.status(201).json(newCenter);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateCenter = async (req, res) => {
    try {
        const centerId = parseInt(req.params.id);
        if (isNaN(centerId) || centerId < 1) {
            return res.status(400).json({ error: 'ID trung tâm không hợp lệ' });
        }
        
        const { name, description } = req.body;
        
        if (!name || name.trim() === '') {
            return res.status(400).json({ error: 'Tên trung tâm là bắt buộc' });
        }
        
        if (name.trim().length > 256) {
            return res.status(400).json({ error: 'Tên trung tâm không được vượt quá 256 ký tự' });
        }
        
        if (description && description.trim().length > 2048) {
            return res.status(400).json({ error: 'Mô tả trung tâm không được vượt quá 2048 ký tự' });
        }
        
        const centerData = {
            name: name.trim(),
            description: description ? description.trim() : ''
        };
        
        const updatedCenter = await centerService.updateCenter(centerId, centerData);
        if (!updatedCenter) return res.status(404).json({ error: 'Center not found' });
        res.json(updatedCenter);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.deleteCenter = async (req, res) => {
    try {
        const centerId = parseInt(req.params.id);
        if (isNaN(centerId) || centerId < 1) {
            return res.status(400).json({ error: 'ID trung tâm không hợp lệ' });
        }
        
        const deleted = await centerService.deleteCenter(centerId);
        if (!deleted) return res.status(404).json({ error: 'Center not found' });
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

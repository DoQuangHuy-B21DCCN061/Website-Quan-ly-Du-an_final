const projectTypeService = require('../services/projectTypeService');

// get all project types
exports.getAll = async (req, res) => {
    try {
        const projectTypes = await projectTypeService.getAll();
        res.json(projectTypes);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// get project type by id
exports.getById = async (req, res) => {
    try {
        const projectType = await projectTypeService.getById(req.params.id);
        if (!projectType) {
            return res.status(404).json({ message: 'Project type not found' });
        }
        res.json(projectType);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.create = async (req, res) => {
    try {
        // Validation
        if (!req.body.name || req.body.name.trim() === '') {
            return res.status(400).json({ message: 'Project type name is required' });
        }
        
        const projectTypeData = {
            name: req.body.name.trim(),
            description: req.body.description || ''
        };
        
        const newProjectType = await projectTypeService.create(projectTypeData);
        res.status(201).json(newProjectType);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.update = async (req, res) => {
    try {
        // Validation
        if (!req.body.name || req.body.name.trim() === '') {
            return res.status(400).json({ message: 'Project type name is required' });
        }
        
        const projectTypeData = {
            name: req.body.name.trim(),
            description: req.body.description || ''
        };
        
        const updatedProjectType = await projectTypeService.update(req.params.id, projectTypeData);
        res.json(updatedProjectType);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.delete = async (req, res) => {
    try {
        const deleted = await projectTypeService.delete(req.params.id);
        if (!deleted) {
            return res.status(404).json({ message: 'Project type not found' });
        }
        res.json({ message: 'Project type deleted successfully' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

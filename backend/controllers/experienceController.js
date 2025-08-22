const experienceService = require('../services/experienceService');

// employee experience
exports.getEmployeeExperience = async (req, res) => {
    try {
        const employeeId = parseInt(req.params.employeeId);
        if (isNaN(employeeId) || employeeId < 1) {
            return res.status(400).json({ message: 'ID nhân viên không hợp lệ' });
        }
        
        const experience = await experienceService.getEmployeeExperience(employeeId);
        res.json(experience);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// employee experience update
exports.updateEmployeeExperience = async (req, res) => {
    try {
        const employeeId = parseInt(req.params.employeeId);
        const techStackId = parseInt(req.params.techStackId);
        
        if (isNaN(employeeId) || employeeId < 1) {
            return res.status(400).json({ message: 'ID nhân viên không hợp lệ' });
        }
        
        if (isNaN(techStackId) || techStackId < 1) {
            return res.status(400).json({ message: 'ID tech stack không hợp lệ' });
        }
        
        const { months, framework } = req.body;
        
        // Validation
        if (!months || isNaN(months) || months < 0) {
            return res.status(400).json({ message: 'Số tháng kinh nghiệm phải là số dương' });
        }
        
        if (months > 1200) { // 100 years max
            return res.status(400).json({ message: 'Số tháng kinh nghiệm không hợp lệ' });
        }
        
        if (framework && framework.trim().length > 256) {
            return res.status(400).json({ message: 'Framework không được vượt quá 256 ký tự' });
        }
        
        const result = await experienceService.updateEmployeeExperience(
            employeeId, 
            techStackId, 
            months, 
            framework ? framework.trim() : ''
        );
        
        res.json(result);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// employee experience from center
exports.getEmployeesByCenterAndExperience = async (req, res) => {
    try {
        const centerId = parseInt(req.params.centerId);
        const techStackId = parseInt(req.params.techStackId);
        const minMonths = parseInt(req.query.minMonths) || 0;
        
        if (isNaN(centerId) || centerId < 0) {
            return res.status(400).json({ message: 'ID trung tâm không hợp lệ' });
        }
        
        if (isNaN(techStackId) || techStackId < 1) {
            return res.status(400).json({ message: 'ID tech stack không hợp lệ' });
        }
        
        if (isNaN(minMonths) || minMonths < 0) {
            return res.status(400).json({ message: 'Số tháng tối thiểu không hợp lệ' });
        }
        
        if (minMonths > 1200) {
            return res.status(400).json({ message: 'Số tháng tối thiểu không hợp lệ' });
        }
        
        const employees = await experienceService.getEmployeesByCenterAndExperience(
            centerId, 
            techStackId, 
            minMonths
        );
        
        res.json(employees);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// get exp from center
exports.getExperienceStatsByCenter = async (req, res) => {
    try {
        const centerId = parseInt(req.params.centerId);
        if (isNaN(centerId) || centerId < 0) {
            return res.status(400).json({ message: 'ID trung tâm không hợp lệ' });
        }
        
        const stats = await experienceService.getExperienceStatsByCenter(centerId);
        res.json(stats);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getAllTechStacks = async (req, res) => {
    try {
        const techStacks = await experienceService.getAllTechStacks();
        res.json(techStacks);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

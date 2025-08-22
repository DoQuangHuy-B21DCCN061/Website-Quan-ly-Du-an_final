const express = require('express');
const router = express.Router();
const experienceController = require('../controllers/experienceController');

router.get('/employee/:employeeId', experienceController.getEmployeeExperience);
router.put('/employee/:employeeId/techstack/:techStackId', experienceController.updateEmployeeExperience);
router.get('/center/:centerId/techstack/:techStackId', experienceController.getEmployeesByCenterAndExperience);
router.get('/center/:centerId/stats', experienceController.getExperienceStatsByCenter);
router.get('/techstacks', experienceController.getAllTechStacks);

module.exports = router;

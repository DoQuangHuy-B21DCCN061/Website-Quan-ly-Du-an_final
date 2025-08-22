const express = require('express');
const router = express.Router();
const projectController = require('../controllers/projectController');


router.get('/', projectController.getAll);
router.get('/:id', projectController.getById);
router.post('/', projectController.create);
router.put('/:id', projectController.update);
router.delete('/:id', projectController.delete);

router.get('/:projectId/members', projectController.getMembers);
router.post('/:projectId/members', projectController.addMember);
router.put('/:projectId/members/:employeeId/role', projectController.updateMemberRole);
router.delete('/:projectId/members/:employeeId', projectController.removeMember);

router.get('/:centerId/techstack/:techStackId/suitable-employees', projectController.findSuitableEmployees);

router.get('/center/:centerId/stats', projectController.getProjectStatsByCenter);

module.exports = router;

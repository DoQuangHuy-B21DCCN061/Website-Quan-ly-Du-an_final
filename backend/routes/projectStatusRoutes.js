const express = require('express');
const router = express.Router();
const projectStatusController = require('../controllers/projectStatusController');

router.get('/', projectStatusController.getAll);
router.get('/:id', projectStatusController.getById);
router.post('/', projectStatusController.create);
router.put('/:id', projectStatusController.update);
router.delete('/:id', projectStatusController.delete);

module.exports = router;

const express = require('express');
const router = express.Router();
const projectTypeController = require('../controllers/projectTypeController');

router.get('/', projectTypeController.getAll);
router.get('/:id', projectTypeController.getById);
router.post('/', projectTypeController.create);
router.put('/:id', projectTypeController.update);
router.delete('/:id', projectTypeController.delete);

module.exports = router;

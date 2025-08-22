const express = require('express');
const router = express.Router();
const techStackController = require('../controllers/techStackController');


router.get('/', techStackController.getAll);
router.get('/:id', techStackController.getById); // <-- Thêm dòng này
router.post('/', techStackController.create);
router.put('/:id', techStackController.update);
router.delete('/:id', techStackController.delete);

module.exports = router;

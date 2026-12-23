const express = require('express');
const controller = require('../controllers/skillController');
const validateSkill = require('../middleware/validateSkill');

const router = express.Router();

router.get('/', controller.getSkills);
router.get('/:id', controller.getSkill);
router.post('/', validateSkill, controller.createSkill);
router.put('/:id', validateSkill, controller.updateSkill);
router.delete('/:id', controller.deleteSkill);

module.exports = router;

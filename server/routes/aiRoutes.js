const express = require('express');
const { recommendEmployeeAction, rankEmployees } = require('../controllers/aiController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/recommend', protect, recommendEmployeeAction);
router.post('/rank', protect, rankEmployees);

module.exports = router;

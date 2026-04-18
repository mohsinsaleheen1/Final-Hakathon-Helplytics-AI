const express = require('express');
const { getUsers, deleteRequest } = require('../controllers/adminController');
const { protect } = require('../middlewares/authMiddleware');
const { requireAdmin } = require('../middlewares/roleMiddleware');

const router = express.Router();

router.get('/users', protect, requireAdmin, getUsers);
router.delete('/request/:id', protect, requireAdmin, deleteRequest);

module.exports = router;

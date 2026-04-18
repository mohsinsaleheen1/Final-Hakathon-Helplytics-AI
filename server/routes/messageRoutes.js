const express = require('express');
const { sendMessage, fetchMessagesByRequest } = require('../controllers/messageController');
const { protect } = require('../middlewares/authMiddleware');
const { validate } = require('../middlewares/validateMiddleware');
const { createMessageSchema } = require('../utils/validators');

const router = express.Router();

router.post('/', protect, validate(createMessageSchema), sendMessage);
router.get('/:requestId', protect, fetchMessagesByRequest);

module.exports = router;

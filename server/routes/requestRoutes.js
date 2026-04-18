const express = require('express');
const {
  createRequest,
  getRequests,
  getRequestById,
  updateRequest,
  deleteRequest,
  solveRequest,
  helpRequest,
} = require('../controllers/requestController');
const { protect } = require('../middlewares/authMiddleware');
const { requireRoles } = require('../middlewares/roleMiddleware');
const { validate } = require('../middlewares/validateMiddleware');
const { createRequestSchema, updateRequestSchema } = require('../utils/validators');

const router = express.Router();

router.post('/', protect, validate(createRequestSchema), createRequest);
router.get('/', protect, getRequests);
router.get('/:id', protect, getRequestById);
router.put('/:id', protect, validate(updateRequestSchema), updateRequest);
router.delete('/:id', protect, deleteRequest);
router.patch('/:id/solve', protect, solveRequest);
router.post('/:id/help', protect, requireRoles(['Can Help', 'Both']), helpRequest);

module.exports = router;

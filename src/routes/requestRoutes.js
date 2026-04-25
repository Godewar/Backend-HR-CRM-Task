const express = require('express');
const router = express.Router();
const requestController = require('../controllers/requestController');
const { authenticateToken, authorizeRoles } = require('../middleware/authMiddleware');

// Anyone logged in can create and list
router.post('/', authenticateToken, requestController.createRequest);
router.get('/', authenticateToken, requestController.getRequests);

// Only managers can update status
router.put('/:id/status', authenticateToken, authorizeRoles('MANAGER'), requestController.updateStatus);

module.exports = router;

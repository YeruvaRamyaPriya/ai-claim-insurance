const express = require('express');
const router = express.Router();
const claimController = require('../controllers/claimController');
const { authenticate, isAdmin } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.post('/', authenticate, upload.array('documents', 5), claimController.createClaim);
router.get('/my-claims', authenticate, claimController.getUserClaims);
router.get('/stats', authenticate, isAdmin, claimController.getClaimStats);
router.get('/all', authenticate, isAdmin, claimController.getAllClaims);
router.get('/:id', authenticate, claimController.getClaimById);
router.get('/:id/payment', authenticate, claimController.getPaymentInfo);
router.patch('/:id/status', authenticate, isAdmin, claimController.updateClaimStatus);
router.post('/:id/settle', authenticate, isAdmin, claimController.processSettlement);

module.exports = router;

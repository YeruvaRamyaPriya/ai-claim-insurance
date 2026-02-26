exports.processPayment = async (claim) => {
  try {
    // Simulate payment gateway integration
    const transactionId = 'TXN' + Date.now() + Math.random().toString(36).substr(2, 9);
    
    // In production, integrate with actual payment gateway:
    // - Stripe
    // - PayPal
    // - Bank API
    
    const paymentResult = {
      success: true,
      transactionId,
      amount: claim.settlement.settlementAmount,
      processedAt: new Date(),
      status: 'completed'
    };

    return paymentResult;
  } catch (error) {
    console.error('Payment Processing Error:', error);
    return {
      success: false,
      error: error.message,
      status: 'failed'
    };
  }
};

exports.initiateSettlement = async (claimId) => {
  const Claim = require('../models/Claim');
  
  try {
    const claim = await Claim.findById(claimId);
    
    if (!claim || claim.status !== 'approved') {
      throw new Error('Claim not approved for settlement');
    }

    if (claim.settlement.paymentStatus === 'completed') {
      throw new Error('Payment already processed');
    }

    claim.settlement.paymentStatus = 'processing';
    await claim.save();

    const paymentResult = await exports.processPayment(claim);

    if (paymentResult.success) {
      claim.settlement.paymentStatus = 'completed';
      claim.settlement.paymentDate = new Date();
      claim.settlement.transactionId = paymentResult.transactionId;
    } else {
      claim.settlement.paymentStatus = 'failed';
    }

    await claim.save();
    return paymentResult;
  } catch (error) {
    console.error('Settlement Error:', error);
    throw error;
  }
};

exports.getPaymentStatus = async (claimId) => {
  const Claim = require('../models/Claim');
  const claim = await Claim.findById(claimId);
  
  if (!claim) throw new Error('Claim not found');
  
  return {
    claimNumber: claim.claimNumber,
    settlementAmount: claim.settlement?.settlementAmount || 0,
    paymentStatus: claim.settlement?.paymentStatus || 'pending',
    paymentDate: claim.settlement?.paymentDate,
    transactionId: claim.settlement?.transactionId
  };
};

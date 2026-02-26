exports.makeDecision = async (claim, fraudAnalysis, validationResult) => {
  const decision = {
    status: 'pending',
    autoApproved: false,
    requiresManualReview: false,
    requiresInvestigation: false,
    approvedAmount: 0,
    reason: '',
    processingTime: new Date()
  };

  // High-risk claims → Investigation
  if (fraudAnalysis.fraudScore > 70 || fraudAnalysis.requiresInvestigation) {
    decision.status = 'under_review';
    decision.requiresInvestigation = true;
    decision.reason = 'High fraud risk detected. Requires investigation.';
    return decision;
  }

  // Invalid claims → Reject
  if (!validationResult.isValid) {
    decision.status = 'rejected';
    decision.reason = validationResult.reason;
    return decision;
  }

  // Low-risk claims → Auto-approve
  if (fraudAnalysis.fraudScore < 30 && claim.claimAmount < 5000) {
    decision.status = 'approved';
    decision.autoApproved = true;
    decision.approvedAmount = validationResult.approvedAmount || claim.claimAmount;
    decision.reason = 'Auto-approved: Low risk, within limits';
    return decision;
  }

  // Medium-risk claims → Manual review
  if (fraudAnalysis.fraudScore >= 30 && fraudAnalysis.fraudScore <= 70) {
    decision.status = 'under_review';
    decision.requiresManualReview = true;
    decision.reason = 'Medium risk. Requires manual review.';
    return decision;
  }

  // High-value claims → Manual review
  if (claim.claimAmount >= 5000) {
    decision.status = 'under_review';
    decision.requiresManualReview = true;
    decision.reason = 'High-value claim. Requires manual approval.';
    return decision;
  }

  // Default: Manual review
  decision.status = 'under_review';
  decision.requiresManualReview = true;
  decision.reason = 'Standard review process';
  return decision;
};

exports.calculateSettlement = (claimAmount, deductible = 500, coverageLimit = 50000) => {
  let settlement = claimAmount - deductible;
  
  if (settlement < 0) settlement = 0;
  if (settlement > coverageLimit) settlement = coverageLimit;
  
  return {
    claimAmount,
    deductible,
    coverageLimit,
    settlementAmount: settlement,
    deductibleApplied: deductible,
    limitReached: settlement >= coverageLimit
  };
};

exports.getProcessingPriority = (fraudScore, claimAmount) => {
  if (fraudScore > 70) return 'urgent';
  if (claimAmount > 10000) return 'high';
  if (fraudScore > 40) return 'medium';
  return 'normal';
};

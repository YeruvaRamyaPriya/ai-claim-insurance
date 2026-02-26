const Claim = require('../models/Claim');
const { processDocument } = require('../config/ocrService');
const { extractClaimDetails, validateClaimEligibility } = require('../config/nlpService');
const { detectFraud, checkDuplicateClaims } = require('../config/fraudDetection');
const { makeDecision, calculateSettlement, getProcessingPriority } = require('../config/decisionEngine');

exports.createClaim = async (req, res) => {
  try {
    const { claimType, incidentDate, description, claimAmount } = req.body;
    
    const claimNumber = 'CLM' + Date.now();
    const documents = req.files?.map(file => ({
      filename: file.filename,
      path: file.path,
      uploadDate: new Date(),
      processed: false
    })) || [];

    const claim = new Claim({
      userId: req.user._id,
      claimNumber,
      claimType,
      incidentDate,
      description,
      claimAmount,
      documents
    });

    // Step 1: OCR - Extract text from documents
    let allExtractedText = '';
    for (let doc of documents) {
      const text = await processDocument(doc.path);
      doc.extractedText = text;
      doc.processed = true;
      allExtractedText += text + ' ';
    }

    // Step 2: NLP - Extract claim details
    const extractedData = await extractClaimDetails(allExtractedText, description);
    claim.extractedData = extractedData;

    // Step 3: Validate claim eligibility
    const policyData = { coverageLimit: 50000, deductible: 500, isActive: true };
    const validationResult = await validateClaimEligibility(
      { claimType, claimAmount, incidentDate, description },
      policyData
    );
    claim.validation = {
      isValid: validationResult.isValid,
      reason: validationResult.reason,
      checkedAt: new Date()
    };

    // Step 4: Fraud detection
    const isDuplicate = await checkDuplicateClaims(req.user._id, { claimType, incidentDate, claimAmount });
    const fraudAnalysis = await detectFraud(
      { userId: req.user._id, claimType, incidentDate, description, claimAmount },
      {},
      extractedData
    );
    
    if (isDuplicate) {
      fraudAnalysis.fraudScore = Math.min(fraudAnalysis.fraudScore + 30, 100);
      fraudAnalysis.fraudIndicators.push('Potential duplicate claim detected');
    }

    claim.aiAnalysis = fraudAnalysis;

    // Step 5: Automated decision
    const decision = await makeDecision(claim, fraudAnalysis, validationResult);
    claim.status = decision.status;
    claim.decision = {
      autoApproved: decision.autoApproved,
      requiresManualReview: decision.requiresManualReview,
      requiresInvestigation: decision.requiresInvestigation,
      processingPriority: getProcessingPriority(fraudAnalysis.fraudScore, claimAmount),
      decidedAt: new Date()
    };

    // Step 6: Calculate settlement if approved
    if (decision.status === 'approved') {
      const settlement = calculateSettlement(claimAmount, 500, 50000);
      claim.settlement = {
        settlementAmount: settlement.settlementAmount,
        deductible: settlement.deductible,
        paymentStatus: 'pending'
      };
      claim.approvedAmount = settlement.settlementAmount;
    }

    await claim.save();
    
    res.status(201).json({
      claim,
      message: decision.reason,
      processingStatus: {
        ocrCompleted: documents.length > 0,
        nlpCompleted: true,
        fraudCheckCompleted: true,
        validationCompleted: true,
        decisionMade: true
      }
    });
  } catch (error) {
    console.error('Claim Creation Error:', error);
    res.status(400).json({ error: error.message });
  }
};

exports.getUserClaims = async (req, res) => {
  try {
    const claims = await Claim.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json(claims);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.getClaimById = async (req, res) => {
  try {
    const claim = await Claim.findById(req.params.id).populate('userId', 'name email phone');
    
    if (!claim) {
      return res.status(404).json({ error: 'Claim not found' });
    }
    
    if (claim.userId._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Access denied' });
    }

    res.json(claim);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.getAllClaims = async (req, res) => {
  try {
    const { status, claimType } = req.query;
    const filter = {};
    
    if (status) filter.status = status;
    if (claimType) filter.claimType = claimType;

    const claims = await Claim.find(filter).populate('userId', 'name email').sort({ createdAt: -1 });
    res.json(claims);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const { initiateSettlement, getPaymentStatus } = require('../config/paymentService');

exports.updateClaimStatus = async (req, res) => {
  try {
    const { status, approvedAmount, adminNotes } = req.body;
    
    const claim = await Claim.findById(req.params.id);
    if (!claim) {
      return res.status(404).json({ error: 'Claim not found' });
    }

    claim.status = status;
    if (approvedAmount) claim.approvedAmount = approvedAmount;
    if (adminNotes) claim.adminNotes = adminNotes;

    // Auto-initiate settlement for approved claims
    if (status === 'approved' && approvedAmount) {
      const { calculateSettlement } = require('../config/decisionEngine');
      const settlement = calculateSettlement(approvedAmount, 500, 50000);
      claim.settlement = {
        settlementAmount: settlement.settlementAmount,
        deductible: settlement.deductible,
        paymentStatus: 'pending'
      };
      
      // Trigger payment processing
      setTimeout(async () => {
        try {
          await initiateSettlement(claim._id);
        } catch (err) {
          console.error('Auto-settlement failed:', err);
        }
      }, 1000);
    }

    await claim.save();
    res.json(claim);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.processSettlement = async (req, res) => {
  try {
    const result = await initiateSettlement(req.params.id);
    res.json({ message: 'Settlement processed', result });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.getPaymentInfo = async (req, res) => {
  try {
    const paymentInfo = await getPaymentStatus(req.params.id);
    res.json(paymentInfo);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.getClaimStats = async (req, res) => {
  try {
    const totalClaims = await Claim.countDocuments();
    const pendingClaims = await Claim.countDocuments({ status: 'pending' });
    const approvedClaims = await Claim.countDocuments({ status: 'approved' });
    const rejectedClaims = await Claim.countDocuments({ status: 'rejected' });
    
    const totalAmount = await Claim.aggregate([
      { $group: { _id: null, total: { $sum: '$claimAmount' } } }
    ]);

    res.json({
      totalClaims,
      pendingClaims,
      approvedClaims,
      rejectedClaims,
      totalClaimAmount: totalAmount[0]?.total || 0
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

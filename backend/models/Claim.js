const mongoose = require('mongoose');

const claimSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  claimNumber: { type: String, unique: true, required: true },
  claimType: { type: String, enum: ['auto', 'health', 'property', 'life'], required: true },
  incidentDate: { type: Date, required: true },
  description: { type: String, required: true },
  claimAmount: { type: Number, required: true },
  documents: [{ 
    filename: String, 
    path: String, 
    uploadDate: Date,
    extractedText: String,
    processed: { type: Boolean, default: false }
  }],
  extractedData: {
    policyNumber: String,
    location: String,
    involvedParties: [String],
    damageDescription: String,
    medicalDetails: String,
    repairEstimate: Number
  },
  validation: {
    isValid: Boolean,
    reason: String,
    checkedAt: Date
  },
  status: { 
    type: String, 
    enum: ['pending', 'under_review', 'approved', 'rejected', 'requires_info', 'investigating'], 
    default: 'pending' 
  },
  aiAnalysis: {
    fraudScore: { type: Number, min: 0, max: 100 },
    riskLevel: { type: String, enum: ['low', 'medium', 'high'] },
    fraudIndicators: [String],
    recommendations: String,
    requiresInvestigation: Boolean,
    analyzedAt: Date
  },
  decision: {
    autoApproved: Boolean,
    requiresManualReview: Boolean,
    requiresInvestigation: Boolean,
    processingPriority: { type: String, enum: ['normal', 'medium', 'high', 'urgent'] },
    decidedAt: Date
  },
  settlement: {
    settlementAmount: Number,
    deductible: Number,
    paymentStatus: { type: String, enum: ['pending', 'processing', 'completed', 'failed'], default: 'pending' },
    paymentDate: Date,
    transactionId: String
  },
  approvedAmount: Number,
  adminNotes: String,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

claimSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Claim', claimSchema);

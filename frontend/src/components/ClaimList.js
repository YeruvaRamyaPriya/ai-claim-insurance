import React from 'react';

const ClaimList = ({ claims }) => {
  const getStatusColor = (status) => {
    const colors = {
      pending: '#ffa500',
      under_review: '#2196f3',
      approved: '#4caf50',
      rejected: '#f44336',
      requires_info: '#ff9800'
    };
    return colors[status] || '#666';
  };

  return (
    <div className="claims-list">
      <h2>My Claims</h2>
      {claims.length === 0 ? (
        <p>No claims submitted yet.</p>
      ) : (
        <div className="claims-grid">
          {claims.map(claim => (
            <div key={claim._id} className="claim-card">
              <div className="claim-header">
                <h3>{claim.claimNumber}</h3>
                <span className="badge" style={{ backgroundColor: getStatusColor(claim.status) }}>
                  {claim.status}
                </span>
              </div>
              <p><strong>Type:</strong> {claim.claimType}</p>
              <p><strong>Amount:</strong> ${claim.claimAmount}</p>
              <p><strong>Date:</strong> {new Date(claim.incidentDate).toLocaleDateString()}</p>
              <p><strong>Description:</strong> {claim.description.substring(0, 100)}...</p>
              {claim.aiAnalysis && (
                <div className="ai-analysis">
                  <p><strong>AI Risk Level:</strong> {claim.aiAnalysis.riskLevel}</p>
                  <p><strong>Fraud Score:</strong> {claim.aiAnalysis.fraudScore}/100</p>
                  {claim.aiAnalysis.fraudIndicators && claim.aiAnalysis.fraudIndicators.length > 0 && (
                    <p><strong>Indicators:</strong> {claim.aiAnalysis.fraudIndicators.join(', ')}</p>
                  )}
                  {claim.decision?.autoApproved && (
                    <p className="auto-approved">✓ Auto-Approved</p>
                  )}
                  {claim.decision?.processingPriority && (
                    <p><strong>Priority:</strong> {claim.decision.processingPriority}</p>
                  )}
                </div>
              )}
              {claim.approvedAmount && (
                <p className="approved-amount"><strong>Approved:</strong> ${claim.approvedAmount}</p>
              )}
              {claim.settlement?.settlementAmount && (
                <div className="settlement-info">
                  <p><strong>Settlement:</strong> ${claim.settlement.settlementAmount}</p>
                  <p><strong>Payment Status:</strong> {claim.settlement.paymentStatus}</p>
                  {claim.settlement.transactionId && (
                    <p><strong>Transaction ID:</strong> {claim.settlement.transactionId}</p>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ClaimList;

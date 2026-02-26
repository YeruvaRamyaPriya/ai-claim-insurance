import React, { useState, useEffect } from 'react';
import { claimAPI } from '../services/api';

const AdminDashboard = () => {
  const [claims, setClaims] = useState([]);
  const [stats, setStats] = useState({});
  const [filter, setFilter] = useState({ status: '', claimType: '' });
  const [selectedClaim, setSelectedClaim] = useState(null);

  useEffect(() => {
    loadData();
  }, [filter]);

  const loadData = async () => {
    try {
      const [claimsRes, statsRes] = await Promise.all([
        claimAPI.getAllClaims(filter),
        claimAPI.getStats()
      ]);
      setClaims(claimsRes.data);
      setStats(statsRes.data);
    } catch (err) {
      console.error(err);
    }
  };

  const updateStatus = async (id, status, approvedAmount, adminNotes) => {
    try {
      await claimAPI.updateClaimStatus(id, { status, approvedAmount, adminNotes });
      loadData();
      setSelectedClaim(null);
    } catch (err) {
      alert('Update failed');
    }
  };

  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>
      
      <div className="stats-grid">
        <div className="stat-card"><h3>Total Claims</h3><p>{stats.totalClaims}</p></div>
        <div className="stat-card"><h3>Pending</h3><p>{stats.pendingClaims}</p></div>
        <div className="stat-card"><h3>Approved</h3><p>{stats.approvedClaims}</p></div>
        <div className="stat-card"><h3>Rejected</h3><p>{stats.rejectedClaims}</p></div>
      </div>

      <div className="filters">
        <select value={filter.status} onChange={(e) => setFilter({ ...filter, status: e.target.value })}>
          <option value="">All Status</option>
          <option value="pending">Pending</option>
          <option value="under_review">Under Review</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>
        <select value={filter.claimType} onChange={(e) => setFilter({ ...filter, claimType: e.target.value })}>
          <option value="">All Types</option>
          <option value="auto">Auto</option>
          <option value="health">Health</option>
          <option value="property">Property</option>
          <option value="life">Life</option>
        </select>
      </div>

      <table className="claims-table">
        <thead>
          <tr>
            <th>Claim #</th>
            <th>User</th>
            <th>Type</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Fraud Score</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {claims.map(claim => (
            <tr key={claim._id}>
              <td>{claim.claimNumber}</td>
              <td>{claim.userId?.name}</td>
              <td>{claim.claimType}</td>
              <td>${claim.claimAmount}</td>
              <td><span className={`status ${claim.status}`}>{claim.status}</span></td>
              <td className={claim.aiAnalysis?.fraudScore > 70 ? 'high-risk' : ''}>
                {claim.aiAnalysis?.fraudScore || 'N/A'}
              </td>
              <td>
                <button onClick={() => setSelectedClaim(claim)}>Review</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {selectedClaim && (
        <div className="modal">
          <div className="modal-content">
            <h2>Review Claim {selectedClaim.claimNumber}</h2>
            <p><strong>Description:</strong> {selectedClaim.description}</p>
            <p><strong>AI Analysis:</strong> {selectedClaim.aiAnalysis?.recommendations}</p>
            <p><strong>Risk Level:</strong> {selectedClaim.aiAnalysis?.riskLevel}</p>
            <div className="action-buttons">
              <button onClick={() => updateStatus(selectedClaim._id, 'approved', selectedClaim.claimAmount, 'Approved')}>
                Approve
              </button>
              <button onClick={() => updateStatus(selectedClaim._id, 'rejected', 0, 'Rejected')}>
                Reject
              </button>
              <button onClick={() => setSelectedClaim(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;

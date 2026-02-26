import React, { useState, useEffect } from 'react';
import { claimAPI } from '../services/api';

const Analytics = () => {
  const [stats, setStats] = useState({
    totalRequests: 0,
    totalApprovals: 0,
    inProcess: 0,
    fraudDetection: 0,
    underVerification: 0
  });
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {
    try {
      const [statsRes, claimsRes] = await Promise.all([
        claimAPI.getStats(),
        claimAPI.getAllClaims({})
      ]);
      
      const allClaims = claimsRes.data;
      
      setStats({
        totalRequests: statsRes.data.totalClaims,
        totalApprovals: statsRes.data.approvedClaims,
        inProcess: allClaims.filter(c => c.status === 'under_review').length,
        fraudDetection: allClaims.filter(c => c.aiAnalysis?.fraudScore > 70).length,
        underVerification: allClaims.filter(c => c.status === 'requires_info').length
      });
      
      setClaims(allClaims);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const getStatusDistribution = () => {
    const distribution = {
      approved: claims.filter(c => c.status === 'approved').length,
      pending: claims.filter(c => c.status === 'pending').length,
      fraud: claims.filter(c => c.aiAnalysis?.fraudScore > 70).length,
      verification: claims.filter(c => c.status === 'requires_info').length
    };
    return distribution;
  };

  const getMonthlyData = () => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
    return months.map(month => ({
      month,
      requests: Math.floor(Math.random() * 50) + 20,
      approvals: Math.floor(Math.random() * 40) + 10
    }));
  };

  const kpiCards = [
    { 
      title: 'Total Requests', 
      value: stats.totalRequests, 
      icon: '📊', 
      color: '#2196F3',
      change: '+12%'
    },
    { 
      title: 'Approvals Granted', 
      value: stats.totalApprovals, 
      icon: '✅', 
      color: '#4CAF50',
      change: '+8%'
    },
    { 
      title: 'In Process', 
      value: stats.inProcess, 
      icon: '⏳', 
      color: '#FF9800',
      change: '+5%'
    },
    { 
      title: 'Fraud Detection', 
      value: stats.fraudDetection, 
      icon: '🚨', 
      color: '#F44336',
      change: '-3%'
    },
    { 
      title: 'Under Verification', 
      value: stats.underVerification, 
      icon: '🔍', 
      color: '#9C27B0',
      change: '+2%'
    }
  ];

  const statusDist = getStatusDistribution();
  const monthlyData = getMonthlyData();

  if (loading) return <div className="loading">Loading analytics...</div>;

  return (
    <div className="analytics-dashboard">
      <h1>Analytics Dashboard</h1>
      
      <div className="kpi-grid">
        {kpiCards.map((kpi, index) => (
          <div key={index} className="kpi-card" style={{ borderLeftColor: kpi.color }}>
            <div className="kpi-icon" style={{ backgroundColor: kpi.color + '20' }}>
              <span>{kpi.icon}</span>
            </div>
            <div className="kpi-content">
              <h2>{kpi.value}</h2>
              <p>{kpi.title}</p>
              <span className="kpi-change" style={{ color: kpi.change.startsWith('+') ? '#4CAF50' : '#F44336' }}>
                {kpi.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <h3>Monthly Requests vs Approvals</h3>
          <div className="bar-chart">
            {monthlyData.map((data, index) => (
              <div key={index} className="bar-group">
                <div className="bar-label">{data.month}</div>
                <div className="bars">
                  <div 
                    className="bar bar-requests" 
                    style={{ height: `${data.requests * 2}px` }}
                    title={`Requests: ${data.requests}`}
                  ></div>
                  <div 
                    className="bar bar-approvals" 
                    style={{ height: `${data.approvals * 2}px` }}
                    title={`Approvals: ${data.approvals}`}
                  ></div>
                </div>
              </div>
            ))}
          </div>
          <div className="chart-legend">
            <span><span className="legend-color" style={{ backgroundColor: '#2196F3' }}></span> Requests</span>
            <span><span className="legend-color" style={{ backgroundColor: '#4CAF50' }}></span> Approvals</span>
          </div>
        </div>

        <div className="chart-card">
          <h3>Claim Status Distribution</h3>
          <div className="pie-chart">
            <div className="pie-segment approved" style={{ 
              '--percentage': (statusDist.approved / claims.length * 100) || 0 
            }}>
              <span>{statusDist.approved}</span>
            </div>
          </div>
          <div className="pie-legend">
            <div><span style={{ backgroundColor: '#4CAF50' }}></span> Approved: {statusDist.approved}</div>
            <div><span style={{ backgroundColor: '#FF9800' }}></span> Pending: {statusDist.pending}</div>
            <div><span style={{ backgroundColor: '#F44336' }}></span> Fraud: {statusDist.fraud}</div>
            <div><span style={{ backgroundColor: '#9C27B0' }}></span> Verification: {statusDist.verification}</div>
          </div>
        </div>

        <div className="chart-card full-width">
          <h3>Trend Analysis</h3>
          <div className="line-chart">
            <svg viewBox="0 0 600 200" className="trend-svg">
              <polyline
                points="50,150 150,120 250,80 350,100 450,60 550,90"
                fill="none"
                stroke="#2196F3"
                strokeWidth="3"
              />
              {[50, 150, 250, 350, 450, 550].map((x, i) => (
                <circle key={i} cx={x} cy={[150, 120, 80, 100, 60, 90][i]} r="5" fill="#2196F3" />
              ))}
            </svg>
          </div>
        </div>
      </div>

      <div className="recent-activity">
        <h3>Recent Claims Activity</h3>
        <table>
          <thead>
            <tr>
              <th>Claim #</th>
              <th>Type</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Risk</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {claims.slice(0, 10).map(claim => (
              <tr key={claim._id}>
                <td>{claim.claimNumber}</td>
                <td>{claim.claimType}</td>
                <td>${claim.claimAmount}</td>
                <td><span className={`status-badge ${claim.status}`}>{claim.status}</span></td>
                <td><span className={`risk-badge ${claim.aiAnalysis?.riskLevel}`}>
                  {claim.aiAnalysis?.riskLevel || 'N/A'}
                </span></td>
                <td>{new Date(claim.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Analytics;

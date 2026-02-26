import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../utils/AuthContext';

const Home = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const insuranceTypes = [
    {
      id: 'health',
      title: 'Health Insurance',
      description: 'Comprehensive medical coverage for you and your family',
      icon: '🏥',
      color: '#4CAF50'
    },
    {
      id: 'auto',
      title: 'Car Insurance',
      description: 'Complete protection for your vehicle on the road',
      icon: '🚗',
      color: '#2196F3'
    },
    {
      id: 'bike',
      title: 'Bike Insurance',
      description: 'Affordable coverage for your two-wheeler',
      icon: '🏍️',
      color: '#FF9800'
    },
    {
      id: 'life',
      title: 'Life Insurance',
      description: 'Secure your family\'s financial future',
      icon: '❤️',
      color: '#E91E63'
    },
    {
      id: 'travel',
      title: 'Travel Insurance',
      description: 'Stay protected during your journeys worldwide',
      icon: '✈️',
      color: '#9C27B0'
    },
    {
      id: 'property',
      title: 'Property Insurance',
      description: 'Safeguard your home and valuable assets',
      icon: '🏠',
      color: '#FF5722'
    }
  ];

  const handleApply = (type) => {
    navigate('/dashboard', { state: { selectedType: type } });
  };

  return (
    <div className="home-page">
      <div className="hero-section">
        <h1>Welcome to AI Insurance Portal</h1>
        <p>Choose the right insurance plan for your needs</p>
      </div>

      <div className="insurance-grid">
        {insuranceTypes.map((insurance) => (
          <div key={insurance.id} className="insurance-card" style={{ borderTopColor: insurance.color }}>
            <div className="insurance-icon" style={{ backgroundColor: insurance.color + '20' }}>
              <span style={{ fontSize: '3rem' }}>{insurance.icon}</span>
            </div>
            <h3>{insurance.title}</h3>
            <p>{insurance.description}</p>
            <button 
              className="apply-btn" 
              style={{ backgroundColor: insurance.color }}
              onClick={() => handleApply(insurance.id)}
            >
              Apply Now
            </button>
          </div>
        ))}
      </div>

      <div className="features-section">
        <div className="feature">
          <span className="feature-icon">⚡</span>
          <h4>Instant Processing</h4>
          <p>AI-powered claim processing in minutes</p>
        </div>
        <div className="feature">
          <span className="feature-icon">🔒</span>
          <h4>Secure & Safe</h4>
          <p>Your data is protected with encryption</p>
        </div>
        <div className="feature">
          <span className="feature-icon">💰</span>
          <h4>Best Rates</h4>
          <p>Competitive pricing for all plans</p>
        </div>
        <div className="feature">
          <span className="feature-icon">📞</span>
          <h4>24/7 Support</h4>
          <p>Always here to help you</p>
        </div>
      </div>
    </div>
  );
};

export default Home;

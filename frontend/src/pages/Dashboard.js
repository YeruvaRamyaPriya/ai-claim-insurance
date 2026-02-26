import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../utils/AuthContext';
import { claimAPI } from '../services/api';
import ClaimList from '../components/ClaimList';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [claims, setClaims] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    claimType: 'auto',
    incidentDate: '',
    description: '',
    claimAmount: ''
  });
  const [files, setFiles] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadClaims();
  }, []);

  const loadClaims = async () => {
    try {
      const res = await claimAPI.getMyClaims();
      setClaims(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    Object.keys(formData).forEach(key => data.append(key, formData[key]));
    files.forEach(file => data.append('documents', file));

    try {
      await claimAPI.createClaim(data);
      setMessage('Claim submitted successfully!');
      setShowForm(false);
      setFormData({ claimType: 'auto', incidentDate: '', description: '', claimAmount: '' });
      setFiles([]);
      loadClaims();
    } catch (err) {
      setMessage(err.response?.data?.error || 'Submission failed');
    }
  };

  return (
    <div className="dashboard">
      <h1>Welcome, {user?.name}</h1>
      <button onClick={() => setShowForm(!showForm)} className="btn-primary">
        {showForm ? 'Cancel' : 'Submit New Claim'}
      </button>

      {message && <div className="message">{message}</div>}

      {showForm && (
        <div className="claim-form">
          <h2>Submit Insurance Claim</h2>
          <form onSubmit={handleSubmit}>
            <select value={formData.claimType} onChange={(e) => setFormData({ ...formData, claimType: e.target.value })}>
              <option value="auto">Auto</option>
              <option value="health">Health</option>
              <option value="property">Property</option>
              <option value="life">Life</option>
            </select>
            <input type="date" value={formData.incidentDate}
              onChange={(e) => setFormData({ ...formData, incidentDate: e.target.value })} required />
            <textarea placeholder="Describe the incident" value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })} required />
            <input type="number" placeholder="Claim Amount" value={formData.claimAmount}
              onChange={(e) => setFormData({ ...formData, claimAmount: e.target.value })} required />
            <input type="file" multiple onChange={(e) => setFiles(Array.from(e.target.files))} />
            <button type="submit">Submit Claim</button>
          </form>
        </div>
      )}

      <ClaimList claims={claims} />
    </div>
  );
};

export default Dashboard;

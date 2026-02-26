import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../utils/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return null;

  return (
    <nav className="navbar">
      <div className="nav-brand" onClick={() => navigate('/home')}>🛡️ AI Insurance</div>
      <div className="nav-links">
        <Link to="/home">Home</Link>
        <Link to="/dashboard">My Policies</Link>
        <Link to="/dashboard">Claims</Link>
        {user.role === 'admin' && (
          <>
            <Link to="/admin">Dashboard</Link>
            <Link to="/analytics">Analytics</Link>
          </>
        )}
        <span className="user-info">👤 {user.name}</span>
        <button onClick={handleLogout} className="btn-logout">Logout</button>
      </div>
    </nav>
  );
};

export default Navbar;

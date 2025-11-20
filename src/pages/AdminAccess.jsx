import React from 'react';
import { Link } from 'react-router-dom';

const AdminAccess = () => {
  const containerStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '60vh',
    padding: '24px',
  };

  const cardStyle = {
    maxWidth: '720px',
    width: '100%',
    background: '#fff',
    borderRadius: '12px',
    boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
    padding: '24px',
  };

  const titleStyle = { fontSize: '26px', fontWeight: 700, marginBottom: '8px' };
  const subtitleStyle = { color: '#4a5568', marginBottom: '16px' };
  const gridStyle = { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' };
  const blockStyle = { border: '1px solid #e2e8f0', borderRadius: '8px', padding: '16px' };
  const linkStyle = { display: 'inline-block', marginTop: '8px', color: '#667eea', fontWeight: 600 };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h1 style={titleStyle}>Admin Access</h1>
        <p style={subtitleStyle}>Choose to log in or sign up as an admin.</p>

        <div style={gridStyle}>
          <div style={blockStyle}>
            <h3>Existing Admin</h3>
            <p style={{ color: '#4a5568' }}>Log in to manage the platform.</p>
            <Link to="/admin-login" style={linkStyle}>Admin Login</Link>
          </div>
          <div style={blockStyle}>
            <h3>New Admin</h3>
            <p style={{ color: '#4a5568' }}>Create an admin account.</p>
            <Link to="/admin-signup" style={linkStyle}>Admin Signup</Link>
          </div>
        </div>

        <div style={{ marginTop: '20px' }}>
          <h3>Quick Links</h3>
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <Link to="/admin" style={linkStyle}>Go to Admin Dashboard</Link>
            <Link to="/home" style={linkStyle}>Go to Home</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminAccess;
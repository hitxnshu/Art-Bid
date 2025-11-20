import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './UserLogin.module.css';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Password reset requested for:', email);
    setIsSubmitted(true);
  };

  return (
    <div className={styles.page}>
      <main className={styles.authContainer}>
        <div className={styles.authCard}>
          <div className={styles.authHeader}>
            <h1>Reset Password</h1>
            <p>Enter your email to receive reset instructions</p>
          </div>

          {isSubmitted ? (
            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <i className="fas fa-check-circle" style={{ fontSize: '3rem', color: '#10b981', marginBottom: '1rem' }}></i>
              <h3>Check Your Email</h3>
              <p>We've sent password reset instructions to {email}</p>
              <Link to="/user-login" style={{ color: '#667eea', textDecoration: 'none' }}>
                Back to Login
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '2px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '1rem'
                  }}
                />
              </div>
              
              <button
                type="submit"
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  background: 'linear-gradient(135deg, #667eea, #764ba2)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  marginBottom: '1rem'
                }}
              >
                Send Reset Instructions
              </button>
            </form>
          )}

          <div className={styles.authFooter}>
            <p>
              Remember your password? <Link to="/user-login">Sign in</Link>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ForgotPassword;
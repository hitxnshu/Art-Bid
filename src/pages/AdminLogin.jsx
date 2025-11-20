import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { validateCredentials } from '../utils/authStorage';
import LoginForm from '../components/auth/LoginForm/LoginForm';
import styles from './UserLogin.module.css';

const AdminLogin = () => {
  const navigate = useNavigate();

  const [error, setError] = useState('');

  const handleFormSubmit = (email, password, remember) => {
    console.log('Admin Login Form Submitted:', {
      email,
      password,
      remember,
      userType: 'admin',
      timestamp: new Date().toISOString()
    });
    const result = validateCredentials('admin', email, password);
    if (!result.valid) {
      setError(result.reason === 'no_account' ? 'No admin account found. Please sign up first.' : 'Invalid email or password.');
      return;
    }
    navigate('/admin-account-overview');
  };

  return (
    <div className={styles.page}>
      <main className={styles.authContainer}>
        <div className={styles.authCard}>
          <div className={styles.authHeader}>
            <h1>Admin Login</h1>
            <p>Sign in to your admin account</p>
          </div>

          {error && (
            <div style={{ color: '#e53e3e', marginBottom: '12px' }}>{error}</div>
          )}

          <LoginForm onSubmit={handleFormSubmit} />

          <div className={styles.authFooter}>
            <p>
              Don&apos;t have an admin account? <Link to="/admin-signup">Sign up</Link>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminLogin;
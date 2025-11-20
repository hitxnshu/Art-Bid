import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { validateCredentials } from '../utils/authStorage';
import LoginForm from '../components/auth/LoginForm/LoginForm';
import SocialLogin from '../components/auth/SocialLogin/SocialLogin';
import styles from './UserLogin.module.css';

const UserLogin = () => {
  const navigate = useNavigate();

  const [error, setError] = useState('');

  const handleFormSubmit = (email, password, remember) => {
    console.log('User Login Form Submitted:', {
      email,
      password,
      remember,
      timestamp: new Date().toISOString()
    });
    const result = validateCredentials('user', email, password);
    if (!result.valid) {
      setError(result.reason === 'no_account' ? 'No user account found. Please sign up first.' : 'Invalid email or password.');
      return;
    }
    // Store user info for navbar
    localStorage.setItem('userName', email.split('@')[0]);
    localStorage.setItem('userEmail', email);
    navigate('/home');
  };

  const handleGoogleLogin = () => {
    console.log('Google Login clicked:', {
      provider: 'Google',
      timestamp: new Date().toISOString()
    });
    // Placeholder for future Google OAuth integration
  };

  const handleFacebookLogin = () => {
    console.log('Facebook Login clicked:', {
      provider: 'Facebook',
      timestamp: new Date().toISOString()
    });
    // Placeholder for future Facebook OAuth integration
  };

  return (
    <div className={styles.page}>
      <main className={styles.authContainer}>
        <div className={styles.authCard}>
          <div className={styles.authHeader}>
            <h1>Welcome Back</h1>
            <p>Sign in to your ArtBid account</p>
          </div>

          {error && (
            <div style={{ color: '#e53e3e', marginBottom: '12px' }}>{error}</div>
          )}

          <LoginForm onSubmit={handleFormSubmit} />

          <SocialLogin 
            onGoogleLogin={handleGoogleLogin}
            onFacebookLogin={handleFacebookLogin}
          />

          <div className={styles.authFooter}>
            <p>
              <Link to="/forgot-password">Forgot your password?</Link>
            </p>
            <p>
              Don't have an account? <Link to="/user-signup">Sign up</Link>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default UserLogin;

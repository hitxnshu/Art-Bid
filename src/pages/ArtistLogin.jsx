import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { validateCredentials } from '../utils/authStorage';
import LoginForm from '../components/auth/LoginForm/LoginForm';
import SocialLogin from '../components/auth/SocialLogin/SocialLogin';
import styles from './ArtistLogin.module.css';

const ArtistLogin = () => {
  const navigate = useNavigate();

  const [error, setError] = useState('');

  const handleFormSubmit = (email, password, remember) => {
    console.log('Artist Login Form Submitted:', {
      email,
      password,
      remember,
      userType: 'artist',
      timestamp: new Date().toISOString()
    });
    const result = validateCredentials('artist', email, password);
    if (!result.valid) {
      setError(result.reason === 'no_account' ? 'No artist account found. Please sign up first.' : 'Invalid email or password.');
      return;
    }
    // Store artist info for dashboard
    localStorage.setItem('artistName', email.split('@')[0]);
    localStorage.setItem('artistEmail', email);
    navigate('/artist-dashboard');
  };

  const handleGoogleLogin = () => {
    console.log('Artist Google Login clicked:', {
      provider: 'Google',
      userType: 'artist',
      timestamp: new Date().toISOString()
    });
    // Placeholder for future Google OAuth integration
  };

  const handleFacebookLogin = () => {
    console.log('Artist Facebook Login clicked:', {
      provider: 'Facebook',
      userType: 'artist',
      timestamp: new Date().toISOString()
    });
    // Placeholder for future Facebook OAuth integration
  };

  return (
    <div className={styles.page}>
      <main className={styles.authContainer}>
        <div className={styles.authCard}>
          <div className={styles.authHeader}>
            <h1>Welcome Back, Artist</h1>
            <p>Sign in to your artist account</p>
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
              New to ArtBid? <Link to="/artist-signup">Join as an Artist</Link>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ArtistLogin;

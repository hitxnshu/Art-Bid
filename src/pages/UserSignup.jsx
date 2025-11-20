import { Link, useNavigate } from 'react-router-dom';
import { saveCredentials } from '../utils/authStorage';
import SignupForm from '../components/auth/SignupForm/SignupForm';
import SocialLogin from '../components/auth/SocialLogin/SocialLogin';
import styles from './UserSignup.module.css';

const UserSignup = () => {
  const navigate = useNavigate();

  const handleFormSubmit = async (formData) => {
    console.log('User Signup Form Submitted:', {
      name: formData.name,
      email: formData.email,
      password: formData.password,
      terms: formData.terms,
      timestamp: new Date().toISOString()
    });
    // Placeholder for future API integration
    saveCredentials('user', {
      name: formData.name,
      email: formData.email,
      password: formData.password,
      createdAt: new Date().toISOString()
    });
    navigate('/user-login');
  };

  const handleGoogleSignup = () => {
    console.log('Google Signup clicked:', {
      provider: 'Google',
      timestamp: new Date().toISOString()
    });
    // Placeholder for future Google OAuth integration
  };

  const handleFacebookSignup = () => {
    console.log('Facebook Signup clicked:', {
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
            <h1>Create Account</h1>
            <p>Join ArtBid and start your art journey</p>
          </div>

          <SignupForm onSubmit={handleFormSubmit} userType="user" />

          <SocialLogin 
            onGoogleLogin={handleGoogleSignup}
            onFacebookLogin={handleFacebookSignup}
          />

          <div className={styles.authFooter}>
            <p>
              Already have an account? <Link to="/user-login">Sign in</Link>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default UserSignup;

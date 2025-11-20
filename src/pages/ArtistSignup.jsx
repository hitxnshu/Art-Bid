import { Link, useNavigate } from 'react-router-dom';
import { saveCredentials } from '../utils/authStorage';
import { useArtists } from '../contexts/ArtistsContext';
import SignupForm from '../components/auth/SignupForm/SignupForm';
import SocialLogin from '../components/auth/SocialLogin/SocialLogin';
import styles from './ArtistSignup.module.css';

const ArtistSignup = () => {
  const navigate = useNavigate();
  const { addArtist } = useArtists();

  const handleFormSubmit = async (formData) => {
    console.log('Artist Signup Form Submitted:', {
      name: formData.name,
      email: formData.email,
      password: formData.password,
      specialty: formData.specialty,
      terms: formData.terms,
      userType: 'artist',
      timestamp: new Date().toISOString()
    });
    // Save credentials
    saveCredentials('artist', {
      name: formData.name,
      email: formData.email,
      password: formData.password,
      specialty: formData.specialty,
      createdAt: new Date().toISOString()
    });
    
    // Add artist to dynamic artists list
    addArtist({ name: formData.name, email: formData.email });
    
    // Store artist info for login
    localStorage.setItem('artistName', formData.name);
    localStorage.setItem('artistEmail', formData.email);
    
    navigate('/artist-login');
  };

  const handleGoogleSignup = () => {
    console.log('Artist Google Signup clicked:', {
      provider: 'Google',
      userType: 'artist',
      timestamp: new Date().toISOString()
    });
    // Placeholder for future Google OAuth integration
  };

  const handleFacebookSignup = () => {
    console.log('Artist Facebook Signup clicked:', {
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
            <h1>Join as an Artist</h1>
            <p>Showcase your artwork and connect with collectors</p>
          </div>

          <SignupForm onSubmit={handleFormSubmit} userType="artist" />

          <SocialLogin 
            onGoogleLogin={handleGoogleSignup}
            onFacebookLogin={handleFacebookSignup}
          />

          <div className={styles.authFooter}>
            <p>
              Already have an account? <Link to="/artist-login">Sign in</Link>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ArtistSignup;

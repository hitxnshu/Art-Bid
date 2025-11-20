import { Link, useNavigate } from 'react-router-dom';
import SignupForm from '../components/auth/SignupForm/SignupForm';
import { saveCredentials } from '../utils/authStorage';
import styles from './UserSignup.module.css';

const AdminSignup = () => {
  const navigate = useNavigate();

  const handleFormSubmit = async (formData) => {
    console.log('Admin Signup Form Submitted:', {
      name: formData.name,
      email: formData.email,
      password: formData.password,
      terms: formData.terms,
      userType: 'admin',
      timestamp: new Date().toISOString()
    });
    // Save credentials then redirect to Home
    saveCredentials('admin', {
      name: formData.name,
      email: formData.email,
      password: formData.password,
      createdAt: new Date().toISOString()
    });
    navigate('/admin-login');
  };

  return (
    <div className={styles.page}>
      <main className={styles.authContainer}>
        <div className={styles.authCard}>
          <div className={styles.authHeader}>
            <h1>Create Admin Account</h1>
            <p>Register to manage the ArtBid platform</p>
          </div>

          <SignupForm onSubmit={handleFormSubmit} userType="admin" />

          <div className={styles.authFooter}>
            <p>
              Already have an admin account? <Link to="/admin-login">Sign in</Link>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminSignup;
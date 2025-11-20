import { useState } from 'react';
import PropTypes from 'prop-types';
import styles from './SignupForm.module.css';

/**
 * Signup form component with comprehensive validation
 * Supports both user and artist registration with conditional fields
 * @component
 */
const SignupForm = ({ onSubmit, userType = 'user' }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    specialty: '',
    terms: false
  });

  const [errors, setErrors] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    specialty: '',
    terms: ''
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState({
    level: '',
    text: 'Password strength'
  });

  const specialtyOptions = [
    'Painting',
    'Sculpture',
    'Photography',
    'Digital Art',
    'Mixed Media',
    'Illustration',
    'Printmaking',
    'Other'
  ];

  const validateName = (name) => {
    return name.trim().length >= 2;
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePassword = (password) => {
    // Min 8 characters, at least one number
    const hasMinLength = password.length >= 8;
    const hasNumber = /\d/.test(password);
    return hasMinLength && hasNumber;
  };

  // portfolio URL removed for artist signup; no validation needed

  const calculatePasswordStrength = (password) => {
    if (!password) {
      return { level: '', text: 'Password strength' };
    }

    let strength = 0;
    
    // Length check
    if (password.length >= 8) strength++;
    if (password.length >= 12) strength++;
    
    // Character variety checks
    if (/[a-z]/.test(password)) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/\d/.test(password)) strength++;
    if (/[^a-zA-Z\d]/.test(password)) strength++;

    if (strength <= 2) {
      return { level: 'weak', text: 'Weak password' };
    } else if (strength <= 3) {
      return { level: 'fair', text: 'Fair password' };
    } else if (strength <= 4) {
      return { level: 'good', text: 'Good password' };
    } else {
      return { level: 'strong', text: 'Strong password' };
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === 'checkbox' ? checked : value;
    
    setFormData(prev => ({
      ...prev,
      [name]: newValue
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }

    // Update password strength indicator
    if (name === 'password') {
      setPasswordStrength(calculatePasswordStrength(value));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate form
    const newErrors = {};

    if (!formData.name) {
      newErrors.name = 'Name is required';
    } else if (!validateName(formData.name)) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (!validatePassword(formData.password)) {
      newErrors.password = 'Password must be at least 8 characters and contain at least one number';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    // Artist-specific validation
    if (userType === 'artist') {
      if (!formData.specialty) {
        newErrors.specialty = 'Please select your specialty';
      }
    }

    if (!formData.terms) {
      newErrors.terms = 'You must agree to the Terms of Service';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Submit form
    setIsLoading(true);
    try {
      await onSubmit(formData);
    } finally {
      setIsLoading(false);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(prev => !prev);
  };

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(prev => !prev);
  };

  return (
    <form className={styles.authForm} onSubmit={handleSubmit}>
      <div className={styles.formGroup}>
        <label htmlFor="name">Full Name</label>
        <div className={styles.inputGroup}>
          <i className="fas fa-user"></i>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your full name"
            className={errors.name ? styles.inputError : ''}
          />
        </div>
        {errors.name && <span className={styles.errorMessage}>{errors.name}</span>}
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="email">Email Address</label>
        <div className={styles.inputGroup}>
          <i className="fas fa-envelope"></i>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            className={errors.email ? styles.inputError : ''}
          />
        </div>
        {errors.email && <span className={styles.errorMessage}>{errors.email}</span>}
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="password">Password</label>
        <div className={styles.inputGroup}>
          <i className="fas fa-lock"></i>
          <input
            type={showPassword ? 'text' : 'password'}
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Create a password"
            className={errors.password ? styles.inputError : ''}
          />
          <button
            type="button"
            className={styles.passwordToggle}
            onClick={togglePasswordVisibility}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
          </button>
        </div>
        {formData.password && (
          <div className={styles.passwordStrength}>
            <div className={styles.strengthBar}>
              <div className={`${styles.strengthFill} ${styles[passwordStrength.level]}`}></div>
            </div>
            <span className={styles.strengthText}>{passwordStrength.text}</span>
          </div>
        )}
        {errors.password && <span className={styles.errorMessage}>{errors.password}</span>}
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="confirmPassword">Confirm Password</label>
        <div className={styles.inputGroup}>
          <i className="fas fa-lock"></i>
          <input
            type={showConfirmPassword ? 'text' : 'password'}
            id="confirmPassword"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="Confirm your password"
            className={errors.confirmPassword ? styles.inputError : ''}
          />
          <button
            type="button"
            className={styles.passwordToggle}
            onClick={toggleConfirmPasswordVisibility}
            aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
          >
            <i className={`fas ${showConfirmPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
          </button>
        </div>
        {errors.confirmPassword && <span className={styles.errorMessage}>{errors.confirmPassword}</span>}
      </div>

      {userType === 'artist' && (
        <>
          <div className={styles.formGroup}>
            <label htmlFor="specialty">Specialty</label>
            <div className={styles.inputGroup}>
              <i className="fas fa-palette"></i>
              <select
                id="specialty"
                name="specialty"
                value={formData.specialty}
                onChange={handleChange}
                className={errors.specialty ? styles.inputError : ''}
              >
                <option value="">Select your specialty</option>
                {specialtyOptions.map(option => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>
            {errors.specialty && <span className={styles.errorMessage}>{errors.specialty}</span>}
          </div>
        </>
      )}

      <div className={styles.formOptions}>
        <label className={styles.checkboxContainer}>
          <input
            type="checkbox"
            id="terms"
            name="terms"
            checked={formData.terms}
            onChange={handleChange}
          />
          <span className={styles.checkmark}></span>
          I agree to the <a href="#" className={styles.termsLink}>Terms of Service</a> and <a href="#" className={styles.termsLink}>Privacy Policy</a>
        </label>
        {errors.terms && <span className={styles.errorMessage}>{errors.terms}</span>}
      </div>

      <button
        type="submit"
        className={styles.btnAuth}
        disabled={isLoading}
      >
        {isLoading ? 'Creating Account...' : 'Create Account'}
      </button>
    </form>
  );
};

SignupForm.propTypes = {
  /** Callback function when form is submitted with form data */
  onSubmit: PropTypes.func.isRequired,
  /** Type of user account being created */
  userType: PropTypes.oneOf(['user', 'artist'])
};

SignupForm.defaultProps = {
  userType: 'user'
};

export default SignupForm;

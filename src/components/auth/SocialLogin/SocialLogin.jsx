import React from 'react';
import PropTypes from 'prop-types';
import styles from './SocialLogin.module.css';

/**
 * Social login component with Google and Facebook options
 * @component
 */
const SocialLogin = ({ onGoogleLogin, onFacebookLogin }) => {
  return (
    <div className={styles.socialLoginContainer}>
      <div className={styles.divider}>
        <span>Or continue with</span>
      </div>
      
      <div className={styles.socialButtons}>
        <button 
          type="button"
          className={`${styles.btnSocial} ${styles.btnGoogle}`}
          onClick={onGoogleLogin}
        >
          <i className="fab fa-google"></i>
          <span>Continue with Google</span>
        </button>
        
        <button 
          type="button"
          className={`${styles.btnSocial} ${styles.btnFacebook}`}
          onClick={onFacebookLogin}
        >
          <i className="fab fa-facebook-f"></i>
          <span>Continue with Facebook</span>
        </button>
      </div>
    </div>
  );
};

SocialLogin.propTypes = {
  /** Callback function when Google login button is clicked */
  onGoogleLogin: PropTypes.func.isRequired,
  /** Callback function when Facebook login button is clicked */
  onFacebookLogin: PropTypes.func.isRequired
};

export default SocialLogin;

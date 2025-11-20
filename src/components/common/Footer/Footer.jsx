import React from 'react';
import { Link } from 'react-router-dom';
import ImageWithFallback from '../ImageWithFallback/ImageWithFallback';
import { FALLBACK_IMAGES } from '../../../utils/imageHelpers';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <div className={styles.footerLogo}>
          <ImageWithFallback
            src="/assets/images/artbid-logo-image.svg" 
            fallbackSrc={FALLBACK_IMAGES.logo}
            alt="ArtBid Logo"
            loading="eager"
          />
          <p>ArtBid - Connecting Artists and Collectors</p>
        </div>
        
        <div className={styles.footerLinks}>
          <div className={styles.footerColumn}>
            <h3>Explore</h3>
            <ul>
              <li><Link to="/auction">Auctions</Link></li>
              <li><Link to="/artists">Artists</Link></li>
              <li><a href="#how-it-works">How It Works</a></li>
            </ul>
          </div>
          
          <div className={styles.footerColumn}>
            <h3>Account</h3>
            <ul>
              <li><Link to="/user-login">Login</Link></li>
              <li><Link to="/user-signup">Sign Up</Link></li>
              <li><Link to="/user-account">My Profile</Link></li>
            </ul>
          </div>
          
          <div className={styles.footerColumn}>
            <h3>Support</h3>
            <ul>
              <li><a href="/faq">FAQ</a></li>
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/terms">Terms of Service</Link></li>
              <li><Link to="/privacy">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>
        
        <div className={styles.footerSocial}>
          <h3>Follow Us</h3>
          <div className={styles.socialIcons}>
            <a href="https://www.facebook.com/" className={styles.socialIcon} target="_blank" rel="noopener noreferrer">
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href="https://www.twitter.com/" className={styles.socialIcon} target="_blank" rel="noopener noreferrer">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="https://www.instagram.com/" className={styles.socialIcon} target="_blank" rel="noopener noreferrer">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="https://www.pinterest.com/" className={styles.socialIcon} target="_blank" rel="noopener noreferrer">
              <i className="fab fa-pinterest"></i>
            </a>
          </div>
        </div>
      </div>
      
      <div className={styles.footerBottom}>
        <p>&copy; 2025 ArtBid. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default React.memo(Footer);

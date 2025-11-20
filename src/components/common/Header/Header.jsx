import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useWishlist } from '../../../contexts/WishlistContext';
import ImageWithFallback from '../ImageWithFallback/ImageWithFallback';
import { FALLBACK_IMAGES } from '../../../utils/imageHelpers';
import { getCredentials } from '../../../utils/authStorage';
import styles from './Header.module.css';

const Header = () => {
  const navigate = useNavigate();
  const wishlistContext = useWishlist();
  const wishlistCount = wishlistContext?.wishlistCount ?? (wishlistContext?.wishlistItems?.length || 0);
  const [isUserSignedIn, setIsUserSignedIn] = useState(false);
  const [userName, setUserName] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    try {
      const userCredentials = getCredentials('user');
      const storedUserName = localStorage.getItem('userName');
      setIsUserSignedIn(Boolean(userCredentials));
      if (storedUserName) {
        setUserName(storedUserName.split(' ')[0]); // Get first name only
      }
    } catch {}
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('userName');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userAuth');
    setIsUserSignedIn(false);
    setUserName('');
    setShowDropdown(false);
    navigate('/user-login');
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          <ImageWithFallback
            src="/assets/images/artbid-logo-image.svg" 
            fallbackSrc={FALLBACK_IMAGES.logo}
            alt="ArtBid Logo"
            loading="eager"
          />
        </Link>
        <nav className={styles.navContainer}>
          <ul className={styles.navLeft}>
            <li className={styles.navLinks}>
              <Link to="/">HOME</Link>
            </li>
            <li className={styles.navLinks}>
              <Link to="/artists">ARTIST</Link>
            </li>
            <li className={styles.navLinks}>
              <Link to="/auction">AUCTIONS</Link>
            </li>
            {!isUserSignedIn && (
              <>
                <li className={styles.navLinks}>
                  <Link to="/artist-account">ARTIST PROFILE</Link>
                </li>
                <li className={styles.navLinks}>
                  <Link to="/user-account">USER PROFILE</Link>
                </li>
              </>
            )}
            <li className={styles.navLinks}>
              <Link to="/about">ABOUT US</Link>
            </li>
            <li className={styles.navLinks}>
              <Link to="/contact">CONTACT</Link>
            </li>
          </ul>
          <ul className={styles.navRight}>
            <li className={styles.navLinks}>
              <Link to="/search" className={styles.searchLink}>
                <i className="fas fa-search"></i>
              </Link>
            </li>
            <li className={styles.navLinks}>
              <Link to="/wishlist" className={styles.wishlistLink}>
                <i className="fas fa-heart"></i>
                {wishlistCount > 0 && (
                  <span className={styles.wishlistCount}>{wishlistCount}</span>
                )}
              </Link>
            </li>
            {isUserSignedIn && userName && (
              <li className={styles.userDropdown}>
                <button 
                  className={styles.userButton}
                  onClick={() => setShowDropdown(!showDropdown)}
                >
                  <i className="fas fa-user"></i>
                  {userName}
                  <i className="fas fa-chevron-down"></i>
                </button>
                {showDropdown && (
                  <div className={styles.dropdown}>
                    <button onClick={handleLogout} className={styles.logoutBtn}>
                      <i className="fas fa-sign-out-alt"></i>
                      Logout
                    </button>
                  </div>
                )}
              </li>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default React.memo(Header);

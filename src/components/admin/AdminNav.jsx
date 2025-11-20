import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import styles from './AdminNav.module.css';

const AdminNav = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { path: '/admin-account-overview', label: 'Dashboard', icon: 'fas fa-tachometer-alt' },
    { path: '/admin-artists', label: 'Artists', icon: 'fas fa-users' },
    { path: '/admin-moderation', label: 'Moderation', icon: 'fas fa-shield-alt' },
  ];

  const handleLogout = () => {
    localStorage.removeItem('adminAuth');
    navigate('/admin-login');
  };

  return (
    <nav className={styles.nav}>
      <div className={styles.brand}>
        <i className="fas fa-palette"></i>
        <span>ArtBid Admin</span>
      </div>
      
      <div className={styles.navItems}>
        {navItems.map((item) => (
          <button
            key={item.path}
            className={`${styles.navItem} ${location.pathname === item.path ? styles.active : ''}`}
            onClick={() => navigate(item.path)}
          >
            <i className={item.icon}></i>
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      <button className={styles.logoutBtn} onClick={handleLogout}>
        <i className="fas fa-sign-out-alt"></i>
        <span>Logout</span>
      </button>
    </nav>
  );
};

export default AdminNav;
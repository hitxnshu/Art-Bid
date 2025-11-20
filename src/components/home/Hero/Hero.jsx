import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Hero.module.css';

const Hero = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.heroContent}>
        <h1>Discover & Bid on Local Art</h1>
        <p>Connect with talented artists in your community and find unique pieces for your collection</p>
        <div className={styles.heroButtons}>
          <Link to="/auction" className={styles.btnPrimary}>
            Explore Artwork
          </Link>
        </div>
      </div>
    </section>
  );
};

export default React.memo(Hero);

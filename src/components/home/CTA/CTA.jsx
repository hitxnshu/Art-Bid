import React from 'react';
import styles from './CTA.module.css';

const CTA = () => {
  return (
    <section className={styles.cta}>
      <div className={styles.ctaContent}>
        <h2>Ready to Start Your Art Journey?</h2>
        <p>Join our community of artists and collectors today</p>
      </div>
    </section>
  );
};

export default React.memo(CTA);

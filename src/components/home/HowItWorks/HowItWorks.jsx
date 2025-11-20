import React from 'react';
import styles from './HowItWorks.module.css';

const HowItWorks = () => {
  const steps = [
    {
      icon: 'fa-user-plus',
      title: 'Create Account',
      description: 'Sign up as an artist or collector to access our platform'
    },
    {
      icon: 'fa-paint-brush',
      title: 'Upload Artwork',
      description: 'Artists can showcase their pieces and set starting bids'
    },
    {
      icon: 'fa-gavel',
      title: 'Place Bids',
      description: 'Collectors can bid on their favorite pieces in real-time'
    },
    {
      icon: 'fa-handshake',
      title: 'Complete Purchase',
      description: 'Secure payment and delivery when auction ends'
    }
  ];

  return (
    <section id="how-it-works" className={styles.howItWorks}>
      <h2 className={styles.sectionTitle}>How It Works</h2>
      <div className={styles.steps}>
        {steps.map((step, index) => (
          <div key={index} className={styles.step}>
            <div className={styles.stepIcon}>
              <i className={`fas ${step.icon}`}></i>
            </div>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default React.memo(HowItWorks);

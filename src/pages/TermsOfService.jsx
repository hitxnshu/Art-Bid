import React from 'react';
import styles from './LegalPage.module.css';

const TermsOfService = () => {
  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <div className={styles.container}>
          <h1>Terms of Service</h1>
          <p>Last updated: January 2024</p>
        </div>
      </div>

      <div className={styles.container}>
        <div className={styles.content}>
          <section className={styles.section}>
            <h2>1. Acceptance of Terms</h2>
            <p>By accessing and using ArtBid, you accept and agree to be bound by the terms and provision of this agreement.</p>
          </section>

          <section className={styles.section}>
            <h2>2. Use License</h2>
            <p>Permission is granted to temporarily download one copy of ArtBid materials for personal, non-commercial transitory viewing only.</p>
            <ul>
              <li>This is the grant of a license, not a transfer of title</li>
              <li>Under this license you may not modify or copy the materials</li>
              <li>Use the materials for any commercial purpose or for any public display</li>
            </ul>
          </section>

          <section className={styles.section}>
            <h2>3. Auction Rules</h2>
            <p>All auctions on ArtBid are subject to the following rules:</p>
            <ul>
              <li>Bids are binding and cannot be retracted</li>
              <li>The highest bidder at auction end wins the item</li>
              <li>Payment must be completed within 48 hours</li>
              <li>ArtBid reserves the right to cancel any auction</li>
            </ul>
          </section>

          <section className={styles.section}>
            <h2>4. User Accounts</h2>
            <p>When you create an account with us, you must provide information that is accurate, complete, and current at all times.</p>
          </section>

          <section className={styles.section}>
            <h2>5. Prohibited Uses</h2>
            <p>You may not use our service:</p>
            <ul>
              <li>For any unlawful purpose or to solicit others to unlawful acts</li>
              <li>To violate any international, federal, provincial, or state regulations, rules, laws, or local ordinances</li>
              <li>To infringe upon or violate our intellectual property rights or the intellectual property rights of others</li>
              <li>To harass, abuse, insult, harm, defame, slander, disparage, intimidate, or discriminate</li>
            </ul>
          </section>

          <section className={styles.section}>
            <h2>6. Disclaimer</h2>
            <p>The information on this website is provided on an "as is" basis. To the fullest extent permitted by law, this Company excludes all representations, warranties, conditions and terms.</p>
          </section>

          <section className={styles.section}>
            <h2>7. Contact Information</h2>
            <p>If you have any questions about these Terms of Service, please contact us at:</p>
            <p>Email: legal@artbid.com<br />Phone: +1 (555) 123-4567</p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;
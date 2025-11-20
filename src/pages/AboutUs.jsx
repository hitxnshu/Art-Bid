import React from 'react';
import ImageWithFallback from '../components/common/ImageWithFallback/ImageWithFallback';
import { FALLBACK_IMAGES } from '../utils/imageHelpers';
import useScrollAnimation from '../hooks/useScrollAnimation';
import styles from './AboutUs.module.css';

function AboutUs() {
  const { isVisible: statsVisible, elementRef: statsRef } = useScrollAnimation(0.1, true);
  const { isVisible: valuesVisible, elementRef: valuesRef } = useScrollAnimation(0.1, true);

  return (
    <div className={styles.aboutPage}>
      {/* Hero Section */}
      <section className={styles.aboutHero}>
        <div className={styles.container}>
          <div className={styles.heroContent}>
            <h1>About ArtBid</h1>
            <p>Connecting artists and collectors through the power of digital auctions</p>
            
            {/* Hero Stats */}
            <div 
              ref={statsRef}
              className={`${styles.heroStats} ${statsVisible ? styles.fadeInUp : ''}`}
            >
              <div className={styles.statItem}>
                <span className={styles.statNumber}>500+</span>
                <span className={styles.statLabel}>Artists</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statNumber}>10,000+</span>
                <span className={styles.statLabel}>Artworks</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statNumber}>50,000+</span>
                <span className={styles.statLabel}>Collectors</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statNumber}>$2M+</span>
                <span className={styles.statLabel}>In Sales</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className={styles.ourStory}>
        <div className={styles.container}>
          <div className={styles.storyContent}>
            <div className={styles.storyText}>
              <h2>Our Story</h2>
              <p className={styles.storyIntro}>
                ArtBid was born from a simple yet powerful vision: to democratize art ownership and provide a platform where artists and collectors could connect seamlessly.
              </p>
              <p>
                Founded in 2020, we recognized that the traditional art market was often inaccessible to both emerging artists and new collectors. High gallery fees, limited exposure, and geographical barriers were preventing talented artists from reaching their audience and collectors from discovering amazing artwork.
              </p>
              <p>
                Today, ArtBid has grown into a vibrant community where artists can showcase their work to a global audience, and collectors can discover unique pieces from talented creators around the world. Our platform has facilitated thousands of successful transactions, helping artists build sustainable careers and collectors build meaningful collections.
              </p>
            </div>
            <div className={styles.storyImage}>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=1200&q=80"
                fallbackSrc={FALLBACK_IMAGES.artwork}
                alt="ArtBid Story"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className={styles.missionVision}>
        <div className={styles.container}>
          <div className={styles.missionVisionGrid}>
            <div className={styles.missionCard}>
              <div className={styles.cardIcon}>
                <i className="fas fa-bullseye"></i>
              </div>
              <h3>Our Mission</h3>
              <p>
                To democratize art ownership by providing a transparent, accessible platform that connects artists directly with collectors, eliminating traditional barriers and fostering a sustainable creative economy.
              </p>
            </div>
            <div className={styles.visionCard}>
              <div className={styles.cardIcon}>
                <i className="fas fa-eye"></i>
              </div>
              <h3>Our Vision</h3>
              <p>
                To become the world's leading digital art marketplace, where every artist has the opportunity to thrive and every collector can discover and own meaningful artwork that speaks to their soul.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className={styles.ourValues}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Our Values</h2>
          <div 
            ref={valuesRef}
            className={`${styles.valuesGrid} ${valuesVisible ? styles.fadeInUp : ''}`}
          >
            <div className={styles.valueCard}>
              <div className={styles.valueIcon}>
                <i className="fas fa-handshake"></i>
              </div>
              <h3>Trust & Transparency</h3>
              <p>We believe in building lasting relationships through honest, transparent transactions and clear communication.</p>
            </div>
            <div className={styles.valueCard}>
              <div className={styles.valueIcon}>
                <i className="fas fa-palette"></i>
              </div>
              <h3>Artistic Excellence</h3>
              <p>We celebrate creativity in all its forms and support artists in their journey to create meaningful, impactful work.</p>
            </div>
            <div className={styles.valueCard}>
              <div className={styles.valueIcon}>
                <i className="fas fa-users"></i>
              </div>
              <h3>Community First</h3>
              <p>Our platform thrives on the connections we foster between artists, collectors, and art enthusiasts worldwide.</p>
            </div>
            <div className={styles.valueCard}>
              <div className={styles.valueIcon}>
                <i className="fas fa-rocket"></i>
              </div>
              <h3>Innovation</h3>
              <p>We continuously evolve our platform to provide the best possible experience for our community.</p>
            </div>
            <div className={styles.valueCard}>
              <div className={styles.valueIcon}>
                <i className="fas fa-heart"></i>
              </div>
              <h3>Passion for Art</h3>
              <p>We're driven by our love for art and the belief that everyone deserves access to beautiful, meaningful artwork.</p>
            </div>
            <div className={styles.valueCard}>
              <div className={styles.valueIcon}>
                <i className="fas fa-shield-alt"></i>
              </div>
              <h3>Security & Safety</h3>
              <p>We prioritize the security of our users and ensure safe, reliable transactions on our platform.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className={styles.contactCta}>
        <div className={styles.container}>
          <div className={styles.ctaContent}>
            <h2>Get in Touch</h2>
            <p>Have questions about ArtBid? We'd love to hear from you!</p>
            <div className={styles.ctaButtons}>
              <a href="mailto:hello@artbid.com" className={`${styles.btn} ${styles.btnPrimary}`}>
                <i className="fas fa-envelope"></i> Email Us
              </a>
              <a href="tel:+1234567890" className={`${styles.btn} ${styles.btnSecondary}`}>
                <i className="fas fa-phone"></i> Call Us
              </a>
            </div>
            <div className={styles.contactInfo}>
              <div className={styles.contactItem}>
                <i className="fas fa-map-marker-alt"></i>
                <span>123 Art Street, Creative City, CC 12345</span>
              </div>
              <div className={styles.contactItem}>
                <i className="fas fa-clock"></i>
                <span>Mon-Fri: 9AM-6PM EST</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AboutUs;

import React from 'react';
import PropTypes from 'prop-types';
import ArtistCard from '../ArtistCard/ArtistCard';
import useScrollAnimation from '../../../hooks/useScrollAnimation';
import styles from './ArtistGrid.module.css';

/**
 * ArtistGrid Component
 * Displays a responsive grid of artist cards with fade-in animations
 * @component
 */
const ArtistGrid = ({ artists, loading = false }) => {
  const { isVisible, elementRef } = useScrollAnimation(0.1, true);

  // Show loading spinner
  if (loading) {
    return (
      <section className={styles.artistsSection}>
        <div className={styles.container}>
          <div className={styles.loading}>
            <div className={styles.spinner}></div>
          </div>
        </div>
      </section>
    );
  }

  // Show no results message
  if (!artists || artists.length === 0) {
    return (
      <section className={styles.artistsSection}>
        <div className={styles.container}>
          <div className={styles.noResults}>
            <i className="fas fa-search" style={{ fontSize: '3rem' }}></i>
            <h3>No artists found</h3>
            <p>Try adjusting your search or filters</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.artistsSection}>
      <div className={styles.container}>
        <div 
          ref={elementRef}
          className={`${styles.artistsGrid} ${isVisible ? styles.fadeIn : ''}`}
        >
          {artists.map((artist) => (
            <ArtistCard key={artist.id} artist={artist} />
          ))}
        </div>
      </div>
    </section>
  );
};

ArtistGrid.propTypes = {
  /** Array of artist objects to display in the grid */
  artists: PropTypes.arrayOf(PropTypes.object).isRequired,
  /** Loading state indicator */
  loading: PropTypes.bool
};

export default ArtistGrid;

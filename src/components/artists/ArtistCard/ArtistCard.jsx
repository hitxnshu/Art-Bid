import React, { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import PropTypes from 'prop-types';
import ImageWithFallback from '../../common/ImageWithFallback/ImageWithFallback';
import { FALLBACK_IMAGES } from '../../../utils/imageHelpers';
import styles from './ArtistCard.module.css';

/**
 * Artist Card component displaying artist information
 * @component
 */
const ArtistCard = ({ artist }) => {
  const navigate = useNavigate();

  const handleViewProfile = useCallback(() => {
    // Convert artist name to URL-friendly format (lowercase, replace spaces with hyphens)
    const artistSlug = artist.name.toLowerCase().replace(/\s+/g, '-');
    navigate(`/artist/${artistSlug}`);
  }, [artist.name, navigate]);

  return (
    <div className={styles.artistCard}>
      <ImageWithFallback
        src={artist.image} 
        fallbackSrc={FALLBACK_IMAGES.artist}
        alt={artist.name} 
        className={styles.artistImage}
        loading="lazy"
      />
      
      <div className={styles.artistInfo}>
        <h3 className={styles.artistName}>{artist.name}</h3>
        
        <div className={styles.artistCountry}>
          <i className="fas fa-map-marker-alt"></i>
          <span>{artist.country}</span>
        </div>
        
        <span className={styles.artistStyle}>{artist.style}</span>
        
        <p className={styles.artistDescription}>{artist.description}</p>
        
        <div className={styles.artistStats}>
          <div className={styles.stat}>
            <div className={styles.statNumber}>{artist.exhibitions}</div>
            <div className={styles.statLabel}>Exhibitions</div>
          </div>
          <div className={styles.stat}>
            <div className={styles.statNumber}>{artist.followers}</div>
            <div className={styles.statLabel}>Followers</div>
          </div>
        </div>
        
        <button 
          className={styles.viewProfileBtn}
          onClick={handleViewProfile}
        >
          View Profile
        </button>
      </div>
    </div>
  );
};

ArtistCard.propTypes = {
  /** Artist object containing all artist information */
  artist: PropTypes.shape({
    name: PropTypes.string.isRequired,
    country: PropTypes.string.isRequired,
    style: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
    artworks: PropTypes.arrayOf(
      PropTypes.shape({
        title: PropTypes.string.isRequired,
        image: PropTypes.string.isRequired
      })
    ).isRequired,
    exhibitions: PropTypes.number.isRequired,
    followers: PropTypes.string.isRequired
  }).isRequired
};

export default React.memo(ArtistCard);

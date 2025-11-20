import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import ImageWithFallback from '../../common/ImageWithFallback/ImageWithFallback';
import { FALLBACK_IMAGES } from '../../../utils/imageHelpers';
import styles from './FeaturedArtists.module.css';

/**
 * Featured Artists section component displaying top 4 artists
 * @component
 */
const FeaturedArtists = ({ artists }) => {
  // Get first 4 artists for featured section and convert IDs to strings
  const featuredArtists = artists.slice(0, 4).map(artist => ({
    ...artist,
    id: artist.id.toString()
  }));

  return (
    <section id="artists" className={styles.featuredArtists}>
      <h2 className={styles.sectionTitle}>Featured Artists</h2>
      <div className={styles.artistProfiles}>
        {featuredArtists.map((artist) => (
          <div key={artist.id} className={styles.artistCard}>
            <div className={styles.artistImage}>
              <ImageWithFallback
                src={artist.image}
                fallbackSrc={FALLBACK_IMAGES.artist}
                alt={artist.name}
                loading="lazy"
              />
            </div>
            <h3>{artist.name}</h3>
            <p className={styles.artistSpecialty}>{artist.style}</p>
            <p className={styles.artistBio}>{artist.description}</p>
            <Link 
              to={`/artist/${artist.name.toLowerCase().replace(/\s+/g, '-')}`} 
              className={styles.btnArtistProfile}
            >
              View Profile
            </Link>
          </div>
        ))}
      </div>
      <div className={styles.viewAll}>
        <Link to="/artists" className={styles.btnOutline}>View All Artists</Link>
      </div>
    </section>
  );
};

FeaturedArtists.propTypes = {
  /** Array of artist objects to display */
  artists: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      name: PropTypes.string.isRequired,
      style: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired,
      image: PropTypes.string.isRequired
    })
  ).isRequired
};

export default FeaturedArtists;

import React from 'react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../contexts/WishlistContext';
import ImageWithFallback from '../components/common/ImageWithFallback/ImageWithFallback';
import { FALLBACK_IMAGES } from '../utils/imageHelpers';
import styles from './Wishlist.module.css';

const Wishlist = () => {
  const { wishlistItems, removeFromWishlist } = useWishlist();

  if (wishlistItems.length === 0) {
    return (
      <div className={styles.emptyWishlist}>
        <div className={styles.emptyContent}>
          <i className="fas fa-heart"></i>
          <h2>Your Wishlist is Empty</h2>
          <p>Start adding artworks to your wishlist by clicking the heart icon on any artwork!</p>
          <Link to="/artists" className={styles.browseButton}>
            Browse Artists
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.wishlistContainer}>
      <div className={styles.header}>
        <h1>My Wishlist</h1>
        <p>{wishlistItems.length} {wishlistItems.length === 1 ? 'artwork' : 'artworks'} saved</p>
      </div>

      <div className={styles.wishlistGrid}>
        {wishlistItems.map((item) => (
          <div key={`${item.title}-${item.artist}`} className={styles.wishlistItem}>
            <div className={styles.imageContainer}>
              <ImageWithFallback
                src={item.image || FALLBACK_IMAGES.artwork}
                fallbackSrc={FALLBACK_IMAGES.artwork}
                alt={item.title}
                className={styles.artworkImage}
              />
              <button
                className={styles.removeButton}
                onClick={() => removeFromWishlist(item.title, item.artist)}
                aria-label="Remove from wishlist"
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            
            <div className={styles.artworkInfo}>
              <h3>{item.title}</h3>
              <p className={styles.artistName}>{item.artist}</p>
              <div className={styles.priceInfo}>
                <span className={styles.currentBid}>
                  {item.currency} {item.currentBid?.toLocaleString()}
                </span>
              </div>
              <Link 
                to={`/artist/${encodeURIComponent(item.artist.toLowerCase().replace(/\s+/g, '-'))}`}
                className={styles.viewButton}
              >
                View Artwork
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;
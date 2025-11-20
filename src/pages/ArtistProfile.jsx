import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useWishlist } from '../contexts/WishlistContext';
import { useArtists } from '../contexts/ArtistsContext';
import ImageWithFallback from '../components/common/ImageWithFallback/ImageWithFallback';
import { FALLBACK_IMAGES } from '../utils/imageHelpers';
import styles from './ArtistProfile.module.css';

const ArtistProfile = () => {
  const { name } = useParams();
  const { wishlist, addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const { artists } = useArtists();
  const [bidModalOpen, setBidModalOpen] = useState(false);
  const [selectedArtwork, setSelectedArtwork] = useState(null);
  const [notification, setNotification] = useState('');
  const [artistData, setArtistData] = useState(null);
  
  // Convert URL slug back to artist name (replace hyphens with spaces, capitalize)
  const artistName = name
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
  
  // Load artist data by matching name from dynamic artists
  const baseArtist = artists.find(a => a.name.toLowerCase() === artistName.toLowerCase());
  
  // Initialize artist data state when component loads or artist changes
  useEffect(() => {
    if (baseArtist) {
      setArtistData({
        ...baseArtist,
        artworks: baseArtist.artworks.map(artwork => ({ ...artwork }))
      });
    }
  }, [baseArtist]);
  
  // Handle case when artist is not found
  if (!artistData) {
    return (
      <div className={styles.notFound}>
        <div className={styles.notFoundContent}>
          <i className="fas fa-exclamation-triangle"></i>
          <h1>Artist Not Found</h1>
          <p>Sorry, we couldn't find the artist you're looking for.</p>
          <Link to="/artists" className={styles.backButton}>
            <i className="fas fa-arrow-left"></i> Back to Artists
          </Link>
        </div>
      </div>
    );
  }

  // Button click handlers
  const handlePlaceBid = (artwork) => {
    setSelectedArtwork(artwork);
    setBidModalOpen(true);
  };

  const handleWatchArtwork = (artwork) => {
    if (isInWishlist(artwork.title, artistData.name)) {
      removeFromWishlist(artwork.title, artistData.name);
      setNotification('Removed from watchlist');
    } else {
      addToWishlist({
        title: artwork.title,
        artist: artistData.name,
        image: artwork.image,
        currentBid: artwork.currentBid,
        currency: artwork.currency || 'USD'
      });
      setNotification('Added to watchlist');
    }
    
    // Clear notification after 3 seconds
    setTimeout(() => setNotification(null), 3000);
  };

  const handleQuickView = (artwork) => {
    alert(`Quick View: ${artwork.title}\n\n${artwork.description}\n\nMedium: ${artwork.medium}\nDimensions: ${artwork.dimensions}\nYear: ${artwork.year}`);
  };

  const closeBidModal = () => {
    setBidModalOpen(false);
    setSelectedArtwork(null);
  };

  const submitBid = (bidAmount) => {
    if (selectedArtwork && artistData) {
      // Update the artwork data with new bid
      const updatedArtworks = artistData.artworks.map(artwork => {
        if (artwork.title === selectedArtwork.title) {
          return {
            ...artwork,
            currentBid: bidAmount,
            bids: (artwork.bids || 0) + 1
          };
        }
        return artwork;
      });
      
      setArtistData({
        ...artistData,
        artworks: updatedArtworks
      });
      
      setNotification(`Bid of $${bidAmount.toLocaleString()} placed successfully on "${selectedArtwork.title}"!`);
      closeBidModal();
      setTimeout(() => setNotification(null), 5000);
    }
  };
  
  return (
    <div className={styles.artistProfilePage}>
      {/* Artist Hero Section */}
      <section className={styles.artistHero}>
        <div className={styles.container}>
          <div className={styles.artistHeroContent}>
            <div className={styles.artistInfo}>
              <div className={styles.artistAvatar}>
                <ImageWithFallback
                  src={artistData.image}
                  fallbackSrc={FALLBACK_IMAGES.artist}
                  alt={artistData.name}
                  loading="eager"
                />
              </div>
              <div className={styles.artistDetails}>
                <h1>{artistData.name}</h1>
                <div className={styles.artistMeta}>
                  <span className={styles.country}>
                    <i className="fas fa-map-marker-alt"></i> {artistData.country}
                  </span>
                  <span className={styles.style}>{artistData.style}</span>
                </div>
                <p className={styles.artistBio}>{artistData.description}</p>
                <div className={styles.artistStats}>
                  <div className={styles.stat}>
                    <span className={styles.number}>{artistData.exhibitions}</span>
                    <span className={styles.label}>Exhibitions</span>
                  </div>
                  <div className={styles.stat}>
                    <span className={styles.number}>{artistData.followers}</span>
                    <span className={styles.label}>Followers</span>
                  </div>
                  <div className={styles.stat}>
                    <span className={styles.number}>{artistData.artworks.length}+</span>
                    <span className={styles.label}>Artworks</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
    </div>
  </section>

  {/* Artworks Section */}
  <section className={styles.artworksSection}>
    <div className={styles.container}>
      <div className={styles.sectionHeader}>
        <h2>Artworks by {artistData.name}</h2>
        <p>Discover and bid on exceptional pieces from this renowned artist</p>
      </div>
      <div className={styles.artworksGrid}>
        {artistData.artworks.map((artwork, index) => (
          <div key={index} className={styles.artworkCard}>
            <div className={styles.artworkImage}>
              <ImageWithFallback
                src={artwork.image}
                fallbackSrc={FALLBACK_IMAGES.artwork}
                alt={artwork.title}
                loading="lazy"
              />
              <div className={styles.artworkOverlay}>
                <button className={styles.viewBtn} onClick={() => handleQuickView(artwork)}>
                  <i className="fas fa-eye"></i> Quick View
                </button>
              </div>
              {artwork.condition && (
                <div className={styles.conditionBadge}>{artwork.condition}</div>
              )}
            </div>
            <div className={styles.artworkInfo}>
              <div className={styles.artworkHeader}>
                <h3 className={styles.artworkTitle}>{artwork.title}</h3>
                <span className={styles.artworkYear}>{artwork.year}</span>
              </div>
              <p className={styles.artworkDescription}>{artwork.description}</p>
              <div className={styles.artworkDetails}>
                <div className={styles.detailItem}>
                  <i className="fas fa-palette"></i>
                  <span>{artwork.medium}</span>
                </div>
                <div className={styles.detailItem}>
                  <i className="fas fa-ruler-combined"></i>
                  <span>{artwork.dimensions}</span>
                </div>
                {artwork.provenance && (
                  <div className={styles.detailItem}>
                    <i className="fas fa-history"></i>
                    <span>{artwork.provenance}</span>
                  </div>
                )}
              </div>
              <div className={styles.auctionInfo}>
                <div className={styles.currentBid}>
                  <span className={styles.bidLabel}>Current Bid</span>
                  <span className={styles.bidAmount}>
                    ${artwork.currentBid ? artwork.currentBid.toLocaleString() : 'Contact for Price'}
                  </span>
                </div>
                {(artwork.bids || artwork.auctionEnd) && (
                  <div className={styles.bidStats}>
                    {artwork.bids && (
                      <span className={styles.bidCount}>
                        <i className="fas fa-gavel"></i> {artwork.bids} bids
                      </span>
                    )}
                    {artwork.auctionEnd && (
                      <span className={styles.timeLeft}>
                        <i className="fas fa-clock"></i> {new Date(artwork.auctionEnd).toLocaleDateString()}
                      </span>
                    )}
                  </div>
                )}
              </div>
              <div className={styles.artworkActions}>
                <button 
                  className={styles.bidButton} 
                  onClick={() => handlePlaceBid(artwork)}
                >
                  <i className="fas fa-gavel"></i> {artwork.currentBid ? 'Place Bid' : 'Inquire'}
                </button>
                <button 
                    className={`${styles.watchButton} ${isInWishlist(artwork.title, artistData.name) ? styles.active : ''}`}
                      onClick={() => handleWatchArtwork(artwork)}
                    >
                      <i className={`fas fa-heart ${isInWishlist(artwork.title, artistData.name) ? styles.activeHeart : ''}`}></i>
                      {isInWishlist(artwork.title, artistData.name) ? 'Watching' : 'Watch'}
                    </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>

  {/* Back to Artists Button */}
  <section className={styles.backButtonSection}>
    <div className={styles.container}>
      <div className={styles.backButtonContainer}>
        <Link to="/artists" className={styles.backToArtists}>
          <i className="fas fa-arrow-left"></i> Back to Artists
        </Link>
      </div>
    </div>
  </section>

      {/* Notification System */}
      {notification && (
        <div className={styles.notification}>
          <div className={styles.notificationContent}>
            <i className="fas fa-check-circle"></i>
            <span>{notification}</span>
            <button onClick={() => setNotification(null)}>
              <i className="fas fa-times"></i>
            </button>
          </div>
        </div>
      )}

      {/* Bid Modal */}
      {bidModalOpen && selectedArtwork && (
        <div className={styles.modalOverlay} onClick={closeBidModal}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h3>Place Bid on "{selectedArtwork.title}"</h3>
              <button onClick={closeBidModal} className={styles.closeModal}>
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div className={styles.modalBody}>
              <div className={styles.artworkPreview}>
                <img src={selectedArtwork.image} alt={selectedArtwork.title} />
                <div className={styles.artworkDetails}>
                  <h4>{selectedArtwork.title}</h4>
                  <p>By {artistData.name}</p>
                  <p>Year: {selectedArtwork.year}</p>
                  <p>Medium: {selectedArtwork.medium}</p>
                </div>
              </div>
              <div className={styles.bidForm}>
                <div className={styles.currentBidInfo}>
                  <p>Current Bid: <span className={styles.bidAmount}>${selectedArtwork.currentBid?.toLocaleString() || 'Contact for Price'}</span></p>
                  {selectedArtwork.bids && <p>Number of Bids: {selectedArtwork.bids}</p>}
                  {selectedArtwork.auctionEnd && <p>Auction Ends: {new Date(selectedArtwork.auctionEnd).toLocaleDateString()}</p>}
                </div>
                <div className={styles.bidInputSection}>
                  <label htmlFor="bidAmount">Your Bid Amount:</label>
                  <div className={styles.bidInputGroup}>
                    <span className={styles.currencySymbol}>$</span>
                    <input 
                      type="number" 
                      id="bidAmount"
                      placeholder={selectedArtwork.currentBid ? (selectedArtwork.currentBid + 1000).toString() : 'Enter amount'}
                      min={selectedArtwork.currentBid ? selectedArtwork.currentBid + 1000 : 0}
                      className={styles.bidInput}
                    />
                  </div>
                </div>
                <div className={styles.modalActions}>
                  <button onClick={closeBidModal} className={styles.cancelButton}>
                    Cancel
                  </button>
                  <button 
                    onClick={() => {
                      const bidInput = document.getElementById('bidAmount');
                      const bidAmount = parseInt(bidInput.value) || (selectedArtwork.currentBid ? selectedArtwork.currentBid + 1000 : 0);
                      submitBid(bidAmount);
                    }}
                    className={styles.submitBidButton}
                  >
                    <i className="fas fa-gavel"></i> Place Bid
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ArtistProfile;

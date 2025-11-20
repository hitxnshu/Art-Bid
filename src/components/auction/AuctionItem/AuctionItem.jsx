import React from 'react';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import ImageWithFallback from '../../common/ImageWithFallback/ImageWithFallback';
import { FALLBACK_IMAGES } from '../../../utils/imageHelpers';
import CountdownTimer from '../CountdownTimer/CountdownTimer';
import BiddingModal from '../BiddingModal/BiddingModal';
import { useNotification } from '../../../contexts/NotificationContext';
import styles from './AuctionItem.module.css';

/**
 * AuctionItem Component
 * Displays an individual auction item card with image, details, countdown, and bid button
 * @component
 */
function AuctionItem({ auction, onPlaceBid }) {
  const [isExpired, setIsExpired] = React.useState(false);
  const [isEndingSoon, setIsEndingSoon] = React.useState(false);
  const [showBiddingModal, setShowBiddingModal] = React.useState(false);
  const [isLoggedIn] = React.useState(() => Boolean(localStorage.getItem('userName')));
  const { addNotification } = useNotification();

  // Check if auction is ending soon (less than 1 hour remaining)
  React.useEffect(() => {
    const checkEndingSoon = () => {
      if (auction.endTime) {
        const timeLeft = auction.endTime - new Date();
        const oneHour = 60 * 60 * 1000; // 1 hour in milliseconds
        setIsEndingSoon(timeLeft > 0 && timeLeft < oneHour);
      }
    };

    checkEndingSoon();
    const interval = setInterval(checkEndingSoon, 1000);

    return () => clearInterval(interval);
  }, [auction.endTime]);

  const handleBidClick = () => {
    if (isExpired) return;
    
    if (!isLoggedIn) {
      alert('Please login to place a bid');
      return;
    }
    
    setShowBiddingModal(true);
  };

  const handleBidSubmit = (auctionId, bidAmount) => {
    if (onPlaceBid) {
      onPlaceBid(auctionId, bidAmount);
    }
    addNotification(`Bid of $${bidAmount.toLocaleString()} placed successfully!`, 'success');
  };

  const handleExpire = () => {
    setIsExpired(true);
    setIsEndingSoon(false);
  };

  // Convert artist name to URL slug for link
  const artistSlug = auction.artist
    .toLowerCase()
    .replace(/\s+/g, '-');

  return (
    <div className={styles.auctionCard}>
      <div className={styles.imageContainer}>
        <ImageWithFallback
          src={auction.image} 
          fallbackSrc={FALLBACK_IMAGES.auction}
          alt={auction.title} 
          className={styles.auctionImage}
          loading="lazy"
        />
        {isEndingSoon && !isExpired && (
          <div className={styles.endingSoonTag}>
            Ending Soon
          </div>
        )}
        {auction.featured && (
          <div className={styles.hotBidBadge}>
            <i className="fas fa-fire"></i> Hot Bid
          </div>
        )}
      </div>

      <div className={styles.auctionInfo}>
        <h3 className={styles.auctionTitle}>{auction.title}</h3>
        
        {auction.artistLink ? (
          <Link to={auction.artistLink} className={styles.artistName}>
            by {auction.artist}
          </Link>
        ) : (
          <Link to={`/artist/${artistSlug}`} className={styles.artistName}>
            by {auction.artist}
          </Link>
        )}

        <CountdownTimer 
          endTime={auction.endTime} 
          onExpire={handleExpire}
        />

        <div className={styles.biddingInfo}>
          <div className={styles.currentBid}>
            <div className={styles.bidLabel}>Current Bid</div>
            <div className={styles.bidAmount}>
              <i className="fas fa-dollar-sign"></i>
              {auction.currentBid.toLocaleString()}
            </div>
            <div className={styles.bidCount}>
              <i className="fas fa-gavel"></i>
              {auction.bidCount} {auction.bidCount === 1 ? 'bid' : 'bids'}
            </div>
          </div>
          
          <button 
            className={`${styles.bidBtn} ${isExpired ? styles.disabled : ''}`}
            onClick={handleBidClick}
            disabled={isExpired}
          >
            {isExpired ? 'Auction Ended' : 'Place Bid'}
          </button>
        </div>
      </div>
      
      <BiddingModal
        auction={auction}
        isOpen={showBiddingModal}
        onClose={() => setShowBiddingModal(false)}
        onBidSubmit={handleBidSubmit}
      />
    </div>
  );
}

AuctionItem.propTypes = {
  /** Auction object containing all auction information */
  auction: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    artist: PropTypes.string.isRequired,
    artistLink: PropTypes.string,
    image: PropTypes.string.isRequired,
    currentBid: PropTypes.number.isRequired,
    bidCount: PropTypes.number.isRequired,
    endTime: PropTypes.instanceOf(Date).isRequired,
    featured: PropTypes.bool
  }).isRequired,
  /** Callback function when bid button is clicked */
  onPlaceBid: PropTypes.func
};

AuctionItem.defaultProps = {
  onPlaceBid: undefined
};

export default React.memo(AuctionItem);

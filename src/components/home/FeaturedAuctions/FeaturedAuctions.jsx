import { useState, useCallback, useEffect } from 'react';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import ImageWithFallback from '../../common/ImageWithFallback/ImageWithFallback';
import { FALLBACK_IMAGES } from '../../../utils/imageHelpers';
import useCountdown from '../../../hooks/useCountdown';
import styles from './FeaturedAuctions.module.css';

/**
 * Featured Auctions section component with countdown timer and bidding functionality
 * @component
 */
const FeaturedAuctions = ({ auctions }) => {
  // State to manage bid amounts and counts for each auction
  const [auctionStates, setAuctionStates] = useState({});
  const [auctionBids, setAuctionBids] = useState({});

  // Calculate end time for countdown (23 hours, 45 minutes, 12 seconds from now) - stable reference
  const [endTime] = useState(() => new Date(Date.now() + 23 * 60 * 60 * 1000 + 45 * 60 * 1000 + 12 * 1000));
  
  // Use countdown hook
  const { hours, minutes, seconds, expired } = useCountdown(endTime);

  // Load bid data from localStorage on component mount
  useEffect(() => {
    const loadBidData = () => {
      const savedBidData = localStorage.getItem('artbid-auction-data');
      if (savedBidData) {
        try {
          const parsedData = JSON.parse(savedBidData);
          setAuctionBids(parsedData);
        } catch (error) {
          console.error('Error loading bid data from localStorage:', error);
        }
      }
    };

    loadBidData();
  }, []);

  // Save bid data to localStorage
  const saveBidData = (data) => {
    try {
      localStorage.setItem('artbid-auction-data', JSON.stringify(data));
    } catch (error) {
      console.error('Error saving bid data to localStorage:', error);
    }
  };

  // Format time with leading zeros
  const formatTime = (value) => value.toString().padStart(2, '0');

  // Handle bid amount change
  const handleBidChange = (auctionId, value) => {
    setAuctionStates(prev => ({ ...prev, [auctionId]: parseFloat(value) || 0 }));
  };

  // Handle bid placement
  const handlePlaceBid = (auctionId) => {
    const bidAmount = auctionStates[auctionId] || 0;
    if (bidAmount > 0) {
      const newBidData = {
        ...auctionBids,
        [auctionId]: {
          currentBid: bidAmount,
          bidCount: (auctionBids[auctionId]?.bidCount || 0) + 1
        }
      };
      
      setAuctionBids(newBidData);
      saveBidData(newBidData);
      setAuctionStates(prev => ({ ...prev, [auctionId]: 0 }));
    }
  };

  return (
    <section className={styles.featured}>
      <h2 className={styles.sectionTitle}>Featured Auctions</h2>
      <div className={styles.auctionCountdown}>
        <p>
          Next auction ends in:{' '}
          <span className={styles.countdown}>
            {expired 
              ? 'ENDED' 
              : `${formatTime(hours)}:${formatTime(minutes)}:${formatTime(seconds)}`
            }
          </span>
        </p>
      </div>
      <div className={styles.featuredItems}>
        {auctions.map((auction) => (
          <div key={auction.id} className={styles.auctionItem}>
            <div className={styles.auctionImage}>
              <ImageWithFallback
                src={auction.image.startsWith('http') ? auction.image : `/assets/images/${auction.image}`} 
                fallbackSrc={auction.fallbackImage || FALLBACK_IMAGES.auction}
                alt={auction.title}
                loading="lazy"
              />
              {auction.featured && (
                <div className={styles.auctionBadge}>Hot Bid</div>
              )}
            </div>
            <div className={styles.auctionInfo}>
              <h3>{auction.title}</h3>
              <p className={styles.artist}>
                by {auction.artistLink ? (
                  <Link to={auction.artistLink}>{auction.artist}</Link>
                ) : (
                  auction.artist
                )}
              </p>
              <div className={styles.bidInfo}>
                <span className={styles.currentBid}>
                  Current Bid: ${(auctionBids[auction.id]?.currentBid ?? auction.currentBid).toFixed(2)}
                </span>
                <span className={styles.bidCount}>
                  <i className="fas fa-gavel"></i> {auctionBids[auction.id]?.bidCount ?? auction.bidCount} bids
                </span>
              </div>
              <div className={styles.bidControls}>
                <input
                  type="number"
                  placeholder="Enter bid amount"
                  value={auctionStates[auction.id] || ''}
                  onChange={(e) => handleBidChange(auction.id, e.target.value)}
                  className={styles.bidInput}
                  min={auctionBids[auction.id]?.currentBid ?? auction.currentBid}
                />
                <button 
                  className={styles.btnBid}
                  onClick={() => handlePlaceBid(auction.id)}
                  disabled={!auctionStates[auction.id] || auctionStates[auction.id] <= (auctionBids[auction.id]?.currentBid ?? auction.currentBid)}
                >
                  Place Bid
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className={styles.viewAll}>
        <Link to="/auction" className={styles.btnOutline}>
          View All Auctions
        </Link>
      </div>
    </section>
  );
};

FeaturedAuctions.propTypes = {
  /** Array of auction objects to display */
  auctions: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      artist: PropTypes.string.isRequired,
      artistLink: PropTypes.string,
      image: PropTypes.string.isRequired,
      currentBid: PropTypes.number.isRequired,
      bidCount: PropTypes.number.isRequired,
      featured: PropTypes.bool
    })
  ).isRequired
};

export default FeaturedAuctions;

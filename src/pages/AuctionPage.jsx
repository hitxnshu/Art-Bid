import React, { useState, useCallback } from 'react';
import AuctionItem from '../components/auction/AuctionItem/AuctionItem';
import { useAuctions } from '../contexts/AuctionsContext';
import styles from './AuctionPage.module.css';

/**
 * AuctionPage Component
 * Displays all live auctions with filtering and bidding functionality
 */
function AuctionPage() {
  const { auctions: contextAuctions, updateBid } = useAuctions();
  // Initialize state with auction data from context
  const [auctions, setAuctions] = useState(
    contextAuctions.map(auction => ({
      ...auction,
      currentBid: auction.currentBid,
      bidCount: auction.bidCount
    }))
  );

  // Handle placing a bid on an auction
  const handlePlaceBid = useCallback((auctionId, newBidAmount) => {
    const newBid = newBidAmount || (auctions.find(a => a.id === auctionId)?.currentBid + 50);
    
    // Update local state
    setAuctions(prevAuctions =>
      prevAuctions.map(auction =>
        auction.id === auctionId
          ? {
              ...auction,
              currentBid: newBid,
              bidCount: auction.bidCount + 1
            }
          : auction
      )
    );
    
    // Update context
    updateBid(auctionId, newBid);
  }, [auctions, updateBid]);

  return (
    <div className={styles.auctionPage}>
      {/* Hero Section */}
      <div className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>Today's Live Auctions</h1>
          <p className={styles.heroDescription}>
            A curated selection of extraordinary artworks, available for a limited time. 
            Place your bid before the clock runs out.
          </p>
        </div>
      </div>

      {/* Auction Grid Section */}
      <div className={styles.auctionSection}>
        <div className={styles.container}>
          <div className={styles.auctionGrid}>
            {auctions.map(auction => (
              <AuctionItem
                key={auction.id}
                auction={auction}
                onPlaceBid={handlePlaceBid}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AuctionPage;

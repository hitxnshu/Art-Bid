import React, { useState, useCallback } from 'react';
import AuctionItem from '../components/auction/AuctionItem/AuctionItem';
import { allAuctions } from '../data/auctions';
import styles from './AuctionPage.module.css';

/**
 * AuctionPage Component
 * Displays all live auctions with filtering and bidding functionality
 */
function AuctionPage() {
  // Initialize state with auction data
  // Each auction has its own bid amount and count that can be updated
  const [auctions, setAuctions] = useState(
    allAuctions.map(auction => ({
      ...auction,
      currentBid: auction.currentBid,
      bidCount: auction.bidCount
    }))
  );

  // Handle placing a bid on an auction
  // Memoized to prevent unnecessary re-renders of AuctionItem components
  const handlePlaceBid = useCallback((auctionId, newBidAmount) => {
    setAuctions(prevAuctions =>
      prevAuctions.map(auction =>
        auction.id === auctionId
          ? {
              ...auction,
              currentBid: auction.currentBid + 50, // Increment by $50
              bidCount: auction.bidCount + 1 // Increment bid count
            }
          : auction
      )
    );
  }, []);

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

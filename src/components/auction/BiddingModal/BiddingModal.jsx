import React, { useState } from 'react';
import { validateBidAmount } from '../../../utils/validation';
import styles from './BiddingModal.module.css';

const BiddingModal = ({ auction, isOpen, onClose, onBidSubmit }) => {
  const [bidAmount, setBidAmount] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const minBid = auction.currentBid + 50;

  const handleSubmit = (e) => {
    e.preventDefault();
    const amount = parseFloat(bidAmount);
    
    if (!validateBidAmount(amount, auction.currentBid)) {
      setError(`Minimum bid is $${minBid.toLocaleString()}`);
      return;
    }
    
    if (amount < minBid) {
      setError(`Minimum bid is $${minBid.toLocaleString()}`);
      return;
    }
    
    onBidSubmit(auction.id, amount);
    setBidAmount('');
    setError('');
    onClose();
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <div className={styles.header}>
          <h2>Place Your Bid</h2>
          <button className={styles.closeBtn} onClick={onClose}>×</button>
        </div>
        
        <div className={styles.auctionInfo}>
          <img src={auction.image} alt={auction.title} />
          <div>
            <h3>{auction.title}</h3>
            <p>by {auction.artist}</p>
            <p className={styles.currentBid}>Current Bid: ${auction.currentBid.toLocaleString()}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label>Your Bid Amount</label>
            <input
              type="number"
              value={bidAmount}
              onChange={(e) => setBidAmount(e.target.value)}
              placeholder={`Minimum $${minBid.toLocaleString()}`}
              min={minBid}
              required
            />
            {error && <span className={styles.error}>{error}</span>}
          </div>
          
          <div className={styles.actions}>
            <button type="button" onClick={onClose} className={styles.cancelBtn}>
              Cancel
            </button>
            <button type="submit" className={styles.bidBtn}>
              Place Bid
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BiddingModal;
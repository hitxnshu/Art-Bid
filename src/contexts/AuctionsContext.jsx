import React, { createContext, useContext, useState } from 'react';
import { allAuctions as initialAuctions } from '../data/auctions';

const AuctionsContext = createContext();

export const useAuctions = () => {
  const context = useContext(AuctionsContext);
  if (!context) {
    throw new Error('useAuctions must be used within AuctionsProvider');
  }
  return context;
};

export const AuctionsProvider = ({ children }) => {
  const [auctions, setAuctions] = useState(() => {
    const savedAuctions = localStorage.getItem('dynamicAuctions');
    return savedAuctions ? JSON.parse(savedAuctions) : initialAuctions;
  });

  const addAuction = (artworkData, artistName) => {
    const createEndTime = (hoursFromNow) => {
      const now = new Date();
      return new Date(now.getTime() + hoursFromNow * 60 * 60 * 1000);
    };

    const newAuction = {
      id: `auction-${Date.now()}`,
      title: artworkData.title,
      artist: artistName,
      artistLink: `/artist/${artistName.toLowerCase().replace(/\s+/g, '-')}`,
      image: artworkData.image,
      currentBid: artworkData.price || 100,
      bidCount: 0,
      endTime: createEndTime(Math.floor(Math.random() * 168) + 24), // 1-7 days
      featured: false
    };

    const updatedAuctions = [...auctions, newAuction];
    setAuctions(updatedAuctions);
    localStorage.setItem('dynamicAuctions', JSON.stringify(updatedAuctions));
    return newAuction;
  };

  const updateBid = (auctionId, newBid) => {
    const updatedAuctions = auctions.map(auction => {
      if (auction.id === auctionId) {
        return {
          ...auction,
          currentBid: newBid,
          bidCount: auction.bidCount + 1
        };
      }
      return auction;
    });
    
    setAuctions(updatedAuctions);
    localStorage.setItem('dynamicAuctions', JSON.stringify(updatedAuctions));
  };

  return (
    <AuctionsContext.Provider value={{ auctions, addAuction, updateBid }}>
      {children}
    </AuctionsContext.Provider>
  );
};

export default AuctionsContext;
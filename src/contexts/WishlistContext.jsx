import React, { createContext, useContext, useState, useEffect } from 'react';

const WishlistContext = createContext();

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};

export const WishlistProvider = ({ children }) => {
  const [wishlistItems, setWishlistItems] = useState([]);

  // Load wishlist from localStorage on mount
  useEffect(() => {
    const savedWishlist = localStorage.getItem('artbid-wishlist');
    if (savedWishlist) {
      try {
        setWishlistItems(JSON.parse(savedWishlist));
      } catch (error) {
        console.error('Error loading wishlist:', error);
      }
    }
  }, []);

  // Save wishlist to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('artbid-wishlist', JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  const addToWishlist = (artwork) => {
    setWishlistItems(prev => {
      const exists = prev.some(item => item.title === artwork.title && item.artist === artwork.artist);
      if (!exists) {
        return [...prev, artwork];
      }
      return prev;
    });
  };

  const removeFromWishlist = (artworkTitle, artistName) => {
    setWishlistItems(prev => 
      prev.filter(item => !(item.title === artworkTitle && item.artist === artistName))
    );
  };

  const isInWishlist = (artworkTitle, artistName) => {
    return wishlistItems.some(item => item.title === artworkTitle && item.artist === artistName);
  };

  const clearWishlist = () => {
    setWishlistItems([]);
  };

  const value = {
    wishlistItems,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    clearWishlist,
    wishlistCount: wishlistItems.length
  };

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
};
/**
 * Image helper utilities for handling fallback images
 */

// Fallback image URLs
export const FALLBACK_IMAGES = {
  artist: 'https://via.placeholder.com/400x400/667eea/ffffff?text=Artist',
  artwork: 'https://via.placeholder.com/400x300/e94560/ffffff?text=Artwork',
  auction: 'https://via.placeholder.com/400x300/1a1a2e/ffffff?text=Auction',
  logo: '/assets/images/Gemini_Generated_Image_llwqa9llwqa9llwq-removebg-preview.png'
};

/**
 * Get fallback image URL based on image type
 * @param {string} type - Type of image (artist, artwork, auction, logo)
 * @returns {string} Fallback image URL
 */
export const getFallbackImage = (type = 'artwork') => {
  return FALLBACK_IMAGES[type] || FALLBACK_IMAGES.artwork;
};

/**
 * Handle image error by setting fallback source
 * @param {Event} event - Image error event
 * @param {string} fallbackSrc - Fallback image URL
 */
export const handleImageError = (event, fallbackSrc) => {
  if (event.target.src !== fallbackSrc) {
    event.target.src = fallbackSrc;
    event.target.onerror = null; // Prevent infinite loop
  }
};

import { useEffect } from 'react';

const SEOHead = ({ 
  title = 'ArtBid - Online Art Auction Platform',
  description = 'Discover and bid on unique artworks from talented artists worldwide. Join ArtBid for exclusive art auctions and connect with the global art community.',
  keywords = 'art auction, online bidding, artwork, artists, paintings, sculptures, digital art',
  image = '/assets/images/artbid-logo.svg'
}) => {
  useEffect(() => {
    document.title = title;
    
    updateMetaTag('description', description);
    updateMetaTag('keywords', keywords);
    updateMetaTag('og:title', title, 'property');
    updateMetaTag('og:description', description, 'property');
    updateMetaTag('og:image', image, 'property');
    updateMetaTag('og:type', 'website', 'property');
    updateMetaTag('twitter:card', 'summary_large_image', 'name');
    updateMetaTag('twitter:title', title, 'name');
    updateMetaTag('twitter:description', description, 'name');
    updateMetaTag('twitter:image', image, 'name');
  }, [title, description, keywords, image]);

  const updateMetaTag = (name, content, attribute = 'name') => {
    let element = document.querySelector(`meta[${attribute}="${name}"]`);
    if (!element) {
      element = document.createElement('meta');
      element.setAttribute(attribute, name);
      document.head.appendChild(element);
    }
    element.setAttribute('content', content);
  };

  return null;
};

export default SEOHead;
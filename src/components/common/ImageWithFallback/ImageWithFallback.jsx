import { useState } from 'react';
import PropTypes from 'prop-types';
import styles from './ImageWithFallback.module.css';

/**
 * Image component with fallback support and loading states
 * @component
 */
const ImageWithFallback = ({ 
  src, 
  fallbackSrc, 
  alt, 
  className = '',
  loading = 'lazy',
  ...props 
}) => {
  const [imgSrc, setImgSrc] = useState(src);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const handleError = () => {
    if (imgSrc !== fallbackSrc) {
      setImgSrc(fallbackSrc);
      setHasError(true);
    }
    setIsLoading(false);
  };

  const handleLoad = () => {
    setIsLoading(false);
  };

  return (
    <div className={`${styles.imageContainer} ${className}`}>
      {isLoading && (
        <div className={styles.loadingPlaceholder}>
          <div className={styles.spinner}></div>
        </div>
      )}
      <img
        src={imgSrc}
        alt={alt}
        onError={handleError}
        onLoad={handleLoad}
        loading={loading}
        className={`${styles.image} ${isLoading ? styles.hidden : ''}`}
        {...props}
      />
    </div>
  );
};

ImageWithFallback.propTypes = {
  /** Primary image source URL */
  src: PropTypes.string.isRequired,
  /** Fallback image source URL if primary fails */
  fallbackSrc: PropTypes.string.isRequired,
  /** Alt text for the image */
  alt: PropTypes.string.isRequired,
  /** Additional CSS classes */
  className: PropTypes.string,
  /** Image loading strategy */
  loading: PropTypes.oneOf(['lazy', 'eager'])
};

export default ImageWithFallback;

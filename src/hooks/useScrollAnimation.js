import { useState, useEffect, useRef } from 'react';

/**
 * Custom hook for triggering animations when element scrolls into view
 * Uses Intersection Observer API
 * @param {Number} threshold - Percentage of element visibility to trigger (0-1)
 * @param {Boolean} triggerOnce - Whether to trigger animation only once
 * @returns {Object} - { isVisible, elementRef }
 */
function useScrollAnimation(threshold = 0.1, triggerOnce = true) {
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const element = elementRef.current;
    
    if (!element) {
      return;
    }

    // Create Intersection Observer
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            
            // If triggerOnce is true, stop observing after first trigger
            if (triggerOnce) {
              observer.unobserve(entry.target);
            }
          } else if (!triggerOnce) {
            // If not triggerOnce, allow animation to reset when out of view
            setIsVisible(false);
          }
        });
      },
      {
        threshold,
        rootMargin: '0px'
      }
    );

    // Start observing
    observer.observe(element);

    // Cleanup
    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, [threshold, triggerOnce]);

  return { isVisible, elementRef };
}

export default useScrollAnimation;

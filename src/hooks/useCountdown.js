import { useState, useEffect } from 'react';

/**
 * Custom hook for countdown timer
 * @param {Date|string|number} endTime - The end time for the countdown
 * @returns {Object} Object containing hours, minutes, seconds, and expired state
 */
function useCountdown(endTime) {
  const [timeLeft, setTimeLeft] = useState({
    hours: 0,
    minutes: 0,
    seconds: 0,
    expired: false
  });

  useEffect(() => {
    // Convert endTime to Date object if it's not already
    const targetTime = endTime instanceof Date ? endTime : new Date(endTime);
    const targetTimestamp = targetTime.getTime();

    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const difference = targetTimestamp - now;

      if (difference <= 0) {
        return {
          hours: 0,
          minutes: 0,
          seconds: 0,
          expired: true
        };
      }

      const hours = Math.floor(difference / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      return {
        hours,
        minutes,
        seconds,
        expired: false
      };
    };

    // Calculate initial time left
    const initialTime = calculateTimeLeft();
    setTimeLeft(initialTime);

    // Don't set up interval if already expired
    if (initialTime.expired) {
      return;
    }

    // Update every second
    const intervalId = setInterval(() => {
      const newTime = calculateTimeLeft();
      setTimeLeft(newTime);
      
      if (newTime.expired) {
        clearInterval(intervalId);
      }
    }, 1000);

    // Cleanup on unmount
    return () => {
      clearInterval(intervalId);
    };
  }, [endTime]);

  return timeLeft;
}

export default useCountdown;

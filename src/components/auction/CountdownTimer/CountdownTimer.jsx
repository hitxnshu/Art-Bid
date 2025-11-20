import { useEffect } from 'react';
import PropTypes from 'prop-types';
import useCountdown from '../../../hooks/useCountdown';
import styles from './CountdownTimer.module.css';

/**
 * CountdownTimer component displays a countdown to an auction end time
 * @component
 */
function CountdownTimer({ endTime, onExpire }) {
  const { hours, minutes, seconds, expired } = useCountdown(endTime);

  // Call onExpire callback when timer expires
  useEffect(() => {
    if (expired && onExpire) {
      onExpire();
    }
  }, [expired, onExpire]);

  // Format numbers with leading zeros
  const formatTime = (value) => {
    return String(value).padStart(2, '0');
  };

  return (
    <div className={styles.countdownTimer}>
      <div className={styles.timerLabel}>
        <i className="fas fa-clock"></i> Time Left
      </div>
      {expired ? (
        <div className={styles.expiredMessage}>AUCTION ENDED</div>
      ) : (
        <div className={styles.timerValues}>
          {formatTime(hours)}:{formatTime(minutes)}:{formatTime(seconds)}
        </div>
      )}
    </div>
  );
}

CountdownTimer.propTypes = {
  /** The end time for the countdown */
  endTime: PropTypes.instanceOf(Date).isRequired,
  /** Optional callback function when timer expires */
  onExpire: PropTypes.func
};

CountdownTimer.defaultProps = {
  onExpire: undefined
};

export default CountdownTimer;

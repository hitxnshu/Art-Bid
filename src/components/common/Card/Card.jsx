import PropTypes from 'prop-types';
import styles from './Card.module.css';

/**
 * Reusable Card component with optional hover effects
 * @component
 */
const Card = ({ 
  children, 
  className = '', 
  hoverable = false,
  ...props 
}) => {
  const cardClass = `${styles.card} ${hoverable ? styles.hoverable : ''} ${className}`;
  
  return (
    <div className={cardClass} {...props}>
      {children}
    </div>
  );
};

Card.propTypes = {
  /** Content to be rendered inside the card */
  children: PropTypes.node.isRequired,
  /** Additional CSS classes */
  className: PropTypes.string,
  /** Enable hover lift effect */
  hoverable: PropTypes.bool
};

Card.defaultProps = {
  className: '',
  hoverable: false
};

export default Card;

import PropTypes from 'prop-types';
import styles from './Button.module.css';

/**
 * Reusable Button component with multiple variants
 * @component
 */
const Button = ({ 
  children, 
  variant = 'primary', 
  onClick, 
  type = 'button',
  className = '',
  ...props 
}) => {
  const buttonClass = `${styles.btn} ${styles[variant]} ${className}`;
  
  return (
    <button 
      className={buttonClass} 
      onClick={onClick} 
      type={type}
      {...props}
    >
      {children}
    </button>
  );
};

Button.propTypes = {
  /** Content to be rendered inside the button */
  children: PropTypes.node.isRequired,
  /** Visual style variant of the button */
  variant: PropTypes.oneOf(['primary', 'outline', 'secondary']),
  /** Click handler function */
  onClick: PropTypes.func,
  /** HTML button type attribute */
  type: PropTypes.oneOf(['button', 'submit', 'reset']),
  /** Additional CSS classes */
  className: PropTypes.string
};

Button.defaultProps = {
  variant: 'primary',
  type: 'button',
  className: '',
  onClick: undefined
};

export default Button;

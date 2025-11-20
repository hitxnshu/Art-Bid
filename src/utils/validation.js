export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password) => {
  return password.length >= 6;
};

export const validateRequired = (value) => {
  return value && value.trim().length > 0;
};

export const validateBidAmount = (amount, currentBid) => {
  const numAmount = parseFloat(amount);
  return numAmount > 0 && numAmount > currentBid;
};

export const validateForm = (formData, rules) => {
  const errors = {};
  
  Object.keys(rules).forEach(field => {
    const value = formData[field];
    const fieldRules = rules[field];
    
    if (fieldRules.required && !validateRequired(value)) {
      errors[field] = `${field} is required`;
    } else if (fieldRules.email && !validateEmail(value)) {
      errors[field] = 'Please enter a valid email';
    } else if (fieldRules.password && !validatePassword(value)) {
      errors[field] = 'Password must be at least 6 characters';
    } else if (fieldRules.minLength && value.length < fieldRules.minLength) {
      errors[field] = `${field} must be at least ${fieldRules.minLength} characters`;
    }
  });
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};
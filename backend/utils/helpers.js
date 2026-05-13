// Utility functions

// Format error response
export const formatError = (message, code = 500) => {
  return {
    status: 'error',
    code,
    message,
    timestamp: new Date()
  };
};

// Format success response
export const formatSuccess = (data, message = 'Success') => {
  return {
    status: 'success',
    message,
    data,
    timestamp: new Date()
  };
};

// Validate email
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

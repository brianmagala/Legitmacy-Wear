// Authentication middleware
export const auth = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }
    
    // Token verification will be implemented here
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

// Error handling wrapper
export const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

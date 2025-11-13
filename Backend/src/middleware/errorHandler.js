import ErrorLog from '../models/ErrorLog.js';

export const errorHandler = async (err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

  // Log error to MongoDB
  try {
    await ErrorLog.create({
      message: err.message,
      stack: err.stack,
      endpoint: req.originalUrl,
      method: req.method,
      statusCode: statusCode,
      userId: req.user?._id
    });
  } catch (logError) {
    console.error('Failed to log error:', logError);
  }

  res.status(statusCode).json({
    error: err.message,
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });
};
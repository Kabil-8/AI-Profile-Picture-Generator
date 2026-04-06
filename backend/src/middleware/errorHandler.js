// src/middleware/errorHandler.js

// Error handler middleware
export const errorHandler = (err, req, res, next) => {
  console.error('Error:', err)

  // Default error
  let status = err.status || 500
  let message = err.message || 'Internal server error'
  let errors = err.errors || null

  // Handle specific error types
  if (err.name === 'ValidationError') {
    status = 400
    message = 'Validation error'
    errors = err.errors
  }

  if (err.name === 'UnauthorizedError') {
    status = 401
    message = 'Unauthorized access'
  }

  if (err.code === 'P2002') {
    status = 409
    message = 'Duplicate entry'
    errors = { field: err.meta?.target }
  }

  if (err.code === 'P2025') {
    status = 404
    message = 'Record not found'
  }

  // Send response
  res.status(status).json({
    success: false,
    error: message,
    ...(errors && { errors }),
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  })
}
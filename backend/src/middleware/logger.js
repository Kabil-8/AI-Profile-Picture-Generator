// src/middleware/logger.js

export const requestLogger = (req, res, next) => {
  const start = Date.now()
  
  // Log when request completes
  res.on('finish', () => {
    const duration = Date.now() - start
    const timestamp = new Date().toISOString()
    
    console.log(`${timestamp} - ${req.method} ${req.originalUrl} - ${res.statusCode} - ${duration}ms`)
  })
  
  next()
}
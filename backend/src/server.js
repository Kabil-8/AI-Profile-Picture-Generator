import app from './index.js'
import { prisma } from './services/prisma.service.js'

// Graceful shutdown
const gracefulShutdown = async () => {
  console.log('Received shutdown signal, closing connections...')
  
  try {
    await prisma.$disconnect()
    console.log('Database disconnected')
    process.exit(0)
  } catch (error) {
    console.error('Error during shutdown:', error)
    process.exit(1)
  }
}

process.on('SIGTERM', gracefulShutdown)
process.on('SIGINT', gracefulShutdown)

export default app
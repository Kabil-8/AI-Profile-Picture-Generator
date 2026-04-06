// test-db.js
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  try {
    console.log('🔄 Testing database connection...')
    
    // Test connection
    await prisma.$connect()
    console.log('✅ Connected to Neon PostgreSQL!')
    
    // Create a test user
    const user = await prisma.user.create({
      data: {
        email: 'test@example.com',
        name: 'Test User',
        authProvider: 'test',
        providerId: 'test123',
        stats: {
          create: {}
        }
      },
      include: {
        stats: true
      }
    })
    console.log('✅ Test user created:', user.email)
    console.log('✅ User stats created:', user.stats)
    
    // Clean up
    await prisma.user.delete({
      where: { email: 'test@example.com' }
    })
    console.log('✅ Test user cleaned up')
    
  } catch (error) {
    console.error('❌ Error:', error)
  } finally {
    await prisma.$disconnect()
  }
}

main()
// src/config/auth.js
import admin from 'firebase-admin'
import dotenv from 'dotenv'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'
import fs from 'fs'

dotenv.config()

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

// Initialize Firebase Admin
if (!admin.apps.length) {
  try {
    // Check if service account file exists
    const serviceAccountPath = process.env.GOOGLE_APPLICATION_CREDENTIALS || 
                               join(__dirname, '../../service-account-key.json')
    
    if (fs.existsSync(serviceAccountPath)) {
      // Load from file
      const serviceAccount = JSON.parse(fs.readFileSync(serviceAccountPath, 'utf8'))
      
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount)
      })
      console.log('✅ Firebase Admin initialized with service account file')
    } else {
      // Try with environment variables
      console.log('⚠️ Service account file not found, trying environment variables...')
      
      // Check if we have all required env vars
      if (process.env.FIREBASE_PROJECT_ID && 
          process.env.FIREBASE_CLIENT_EMAIL && 
          process.env.FIREBASE_PRIVATE_KEY) {
        
        admin.initializeApp({
          credential: admin.credential.cert({
            projectId: process.env.FIREBASE_PROJECT_ID,
            clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
            privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n')
          })
        })
        console.log('✅ Firebase Admin initialized with environment variables')
      } else {
        // Fallback to application default credentials
        admin.initializeApp({
          credential: admin.credential.applicationDefault()
        })
        console.log('✅ Firebase Admin initialized with application default credentials')
      }
    }
  } catch (error) {
    console.error('❌ Firebase Admin initialization failed:', error)
    console.error('Error details:', error.message)
  }
}

export const auth = admin.auth()
export default admin
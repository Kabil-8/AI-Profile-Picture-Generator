// src/services/firebase.service.js
import admin from 'firebase-admin'
import dotenv from 'dotenv'
import { readFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

dotenv.config()

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

// Initialize Firebase Admin with service account
if (!admin.apps.length) {
  try {
    // Try to load service account from file
    const serviceAccountPath = join(__dirname, '../../service-account-key.json')
    
    try {
      const serviceAccount = JSON.parse(readFileSync(serviceAccountPath, 'utf8'))
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount)
      })
      console.log('✅ Firebase Admin initialized with service account')
    } catch (fileError) {
      // Fallback to environment variables
      console.log('⚠️ Service account file not found, using environment variables')
      admin.initializeApp({
        credential: admin.credential.cert({
          projectId: process.env.FIREBASE_PROJECT_ID,
          clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
          privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n')
        })
      })
      console.log('✅ Firebase Admin initialized with environment variables')
    }
  } catch (error) {
    console.error('❌ Firebase Admin initialization failed:', error)
    process.exit(1) // Exit if Firebase can't initialize in production
  }
}

// REAL token verification - NO DEVELOPMENT BYPASS
export const verifyFirebaseToken = async (token) => {
  try {
    const decodedToken = await admin.auth().verifyIdToken(token)
    return {
      success: true,
      uid: decodedToken.uid,
      email: decodedToken.email,
      name: decodedToken.name || decodedToken.email?.split('@')[0]
    }
  } catch (error) {
    console.error('❌ Token verification failed:', error)
    return {
      success: false,
      error: error.message
    }
  }
}

export default admin
// src/TestFirebase.jsx
import React, { useEffect, useState } from 'react'
import { auth } from './firebase'

const TestFirebase = () => {
  const [status, setStatus] = useState('Testing...')

  useEffect(() => {
    if (auth) {
      setStatus('✅ Firebase auth is initialized')
    } else {
      setStatus('❌ Firebase auth is not initialized')
    }
  }, [])

  return (
    <div style={{ padding: '20px' }}>
      <h2>Firebase Test</h2>
      <p>{status}</p>
      <p>Project ID: puzzle-c4717</p>
    </div>
  )
}

export default TestFirebase
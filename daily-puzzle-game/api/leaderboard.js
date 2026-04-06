// api/leaderboard.js (Vercel Serverless Function)
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export default async function handler(req, res) {
  if (req.method === 'GET') {
    try {
      // Get top 100 scores for today
      const today = new Date().toISOString().split('T')[0]
      
      const leaderboard = await prisma.daily_scores.findMany({
        where: {
          date: today
        },
        include: {
          users: {
            select: {
              email: true
            }
          }
        },
        orderBy: {
          score: 'desc'
        },
        take: 100
      })
      
      res.status(200).json(leaderboard)
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch leaderboard' })
    }
  }
  
  if (req.method === 'POST') {
    try {
      const { userId, puzzleId, score, timeTaken } = req.body
      
      const result = await prisma.daily_scores.create({
        data: {
          user_id: userId,
          puzzle_id: puzzleId,
          date: new Date().toISOString().split('T')[0],
          score,
          time_taken: timeTaken
        }
      })
      
      res.status(201).json(result)
    } catch (error) {
      res.status(500).json({ error: 'Failed to save score' })
    }
  }
}
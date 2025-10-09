import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { Resend } from 'resend'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

// Initialize Resend
const resend = new Resend(process.env.RESEND_API_KEY)

// Middleware
app.use(cors())
app.use(express.json())

// Email validation regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Email submission endpoint
app.post('/api/submit-email', async (req, res) => {
  try {
    const { email } = req.body

    // Validate email
    if (!email || !emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        error: 'Please provide a valid email address'
      })
    }

    // Send email to benvspak@gmail.com
    const { data, error } = await resend.emails.send({
      from: 'Affect.Fund <onboarding@affect.fund>', // Update this with your verified domain
      to: 'benvspak@gmail.com',
      subject: 'New PDF Download Request - Growth Stocks Report',
      html: `
        <h2>New PDF Download Request</h2>
        <p>A user has requested to download the Top 10 Growth Stocks Report.</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Date:</strong> ${new Date().toLocaleString()}</p>
      `,
    })

    if (error) {
      console.error('Error sending email:', error)
      return res.status(500).json({
        success: false,
        error: 'Failed to process your request. Please try again.'
      })
    }

    console.log('Email sent successfully:', data)

    res.json({
      success: true,
      message: 'Email submitted successfully',
      downloadUrl: '/Top10_Growth_Stocks_Report_2025_2030.pdf'
    })

  } catch (error) {
    console.error('Server error:', error)
    res.status(500).json({
      success: false,
      error: 'An unexpected error occurred. Please try again.'
    })
  }
})

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

app.listen(PORT, () => {
  console.log(`\n🚀 Affect.Fund API Server`)
  console.log(`📡 Listening on port ${PORT}`)
  console.log(`🔗 http://localhost:${PORT}\n`)
})

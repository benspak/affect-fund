import jwt from 'jsonwebtoken'
import { v4 as uuidv4 } from 'uuid'
import { Resend } from 'resend'
import crypto from 'crypto'

const resend = new Resend(process.env.RESEND_API_KEY)

// In-memory store for auth tokens (in production, use Redis or database)
const authTokens = new Map()

// Clean up expired tokens every hour
setInterval(() => {
  const now = Date.now()
  for (const [token, data] of authTokens.entries()) {
    if (data.expiresAt < now) {
      authTokens.delete(token)
    }
  }
}, 60 * 60 * 1000) // 1 hour

export class AuthService {
  // Generate a secure token for passwordless login
  static generateAuthToken(email) {
    const token = uuidv4()
    const expiresAt = Date.now() + (15 * 60 * 1000) // 15 minutes

    authTokens.set(token, {
      email,
      expiresAt,
      used: false
    })

    return token
  }

  // Verify and consume an auth token
  static verifyAuthToken(token) {
    const tokenData = authTokens.get(token)

    if (!tokenData) {
      throw new Error('Invalid or expired token')
    }

    if (tokenData.used) {
      throw new Error('Token has already been used')
    }

    if (tokenData.expiresAt < Date.now()) {
      authTokens.delete(token)
      throw new Error('Token has expired')
    }

    // Mark token as used
    tokenData.used = true
    authTokens.set(token, tokenData)

    return tokenData.email
  }

  // Generate JWT access token
  static generateAccessToken(email) {
    return jwt.sign(
      { email, type: 'access' },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    )
  }

  // Generate JWT refresh token
  static generateRefreshToken(email) {
    return jwt.sign(
      { email, type: 'refresh' },
      process.env.JWT_SECRET,
      { expiresIn: '30d' }
    )
  }

  // Verify JWT token
  static verifyToken(token) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET)
      return decoded
    } catch (error) {
      throw new Error('Invalid or expired token')
    }
  }

  // Send passwordless login email
  static async sendLoginEmail(email) {
    try {
      const token = this.generateAuthToken(email)
      const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3000'
      const loginUrl = `${frontendUrl}/ai-predictions?token=${token}`

      const emailHtml = `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Access AI Predictions - Affect.fund</title>
          <style>
            body {
              font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
              line-height: 1.6;
              color: #333;
              max-width: 600px;
              margin: 0 auto;
              padding: 20px;
              background-color: #f8f9fa;
            }
            .container {
              background: white;
              border-radius: 12px;
              padding: 40px;
              box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            }
            .header {
              text-align: center;
              margin-bottom: 30px;
            }
            .logo {
              font-size: 28px;
              font-weight: bold;
              color: #1DB954;
              margin-bottom: 10px;
            }
            .title {
              font-size: 24px;
              font-weight: bold;
              color: #333;
              margin-bottom: 20px;
            }
            .subtitle {
              color: #666;
              font-size: 16px;
              margin-bottom: 30px;
            }
            .cta-button {
              display: inline-block;
              background: linear-gradient(135deg, #1DB954 0%, #1ed760 100%);
              color: white;
              padding: 16px 32px;
              text-decoration: none;
              border-radius: 8px;
              font-weight: bold;
              font-size: 16px;
              text-align: center;
              margin: 20px 0;
              box-shadow: 0 4px 12px rgba(29, 185, 84, 0.3);
              transition: all 0.3s ease;
            }
            .cta-button:hover {
              transform: translateY(-2px);
              box-shadow: 0 6px 16px rgba(29, 185, 84, 0.4);
            }
            .features {
              background: #f8f9fa;
              border-radius: 8px;
              padding: 20px;
              margin: 20px 0;
            }
            .feature-item {
              display: flex;
              align-items: center;
              margin: 10px 0;
            }
            .feature-icon {
              width: 20px;
              height: 20px;
              background: #1DB954;
              border-radius: 50%;
              margin-right: 12px;
              display: flex;
              align-items: center;
              justify-content: center;
              color: white;
              font-size: 12px;
              font-weight: bold;
            }
            .warning {
              background: #fff3cd;
              border: 1px solid #ffeaa7;
              border-radius: 8px;
              padding: 15px;
              margin: 20px 0;
              color: #856404;
            }
            .footer {
              text-align: center;
              margin-top: 30px;
              padding-top: 20px;
              border-top: 1px solid #eee;
              color: #666;
              font-size: 14px;
            }
            .security-note {
              background: #e7f3ff;
              border: 1px solid #b3d9ff;
              border-radius: 8px;
              padding: 15px;
              margin: 20px 0;
              color: #004085;
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <div class="logo">🎯 Affect.fund</div>
              <h1 class="title">Access AI Predictions</h1>
              <p class="subtitle">Your exclusive access to AI-powered investment insights is ready!</p>
            </div>

            <div class="features">
              <h3 style="margin-top: 0; color: #333;">What you'll get:</h3>
              <div class="feature-item">
                <div class="feature-icon">🤖</div>
                <span><strong>AI Price Predictions</strong> - Advanced technical analysis for any stock</span>
              </div>
              <div class="feature-item">
                <div class="feature-icon">📊</div>
                <span><strong>Comprehensive Analysis</strong> - Deep insights from market data</span>
              </div>
              <div class="feature-item">
                <div class="feature-icon">💡</div>
                <span><strong>Investment Opportunities</strong> - AI-identified high-potential investments</span>
              </div>
              <div class="feature-item">
                <div class="feature-icon">⚡</div>
                <span><strong>Real-time Insights</strong> - Stay ahead with instant market analysis</span>
              </div>
            </div>

            <div style="text-align: center;">
              <a href="${loginUrl}" class="cta-button">
                🚀 Access AI Predictions Now
              </a>
            </div>

            <div class="security-note">
              <strong>🔒 Secure Access:</strong> This link is unique to your email and expires in 15 minutes for security.
            </div>

            <div class="warning">
              <strong>⚠️ Important:</strong> This link will only work once. If you need to access the features again, you'll need to request a new link.
            </div>

            <div class="footer">
              <p>This email was sent to ${email} because you requested access to AI Predictions on Affect.fund.</p>
              <p>If you didn't request this access, you can safely ignore this email.</p>
              <p style="margin-top: 20px;">
                <strong>Affect.fund</strong><br>
                AI-Powered Investment Insights<br>
                <a href="https://affect.fund" style="color: #1DB954;">affect.fund</a>
              </p>
            </div>
          </div>
        </body>
        </html>
      `

      const result = await resend.emails.send({
        from: 'AI Predictions <noreply@affect.fund>',
        to: [email],
        subject: '🎯 Your AI Predictions Access - Affect.fund',
        html: emailHtml,
      })

      if (result.error) {
        throw new Error(`Failed to send email: ${result.error.message}`)
      }

      return { success: true, messageId: result.data.id }
    } catch (error) {
      console.error('Error sending login email:', error)
      throw error
    }
  }

  // Middleware to verify JWT token
  static authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization']
    const token = authHeader && authHeader.split(' ')[1] // Bearer TOKEN

    if (!token) {
      return res.status(401).json({
        error: 'Access denied. Please provide a valid authentication token.',
        code: 'MISSING_TOKEN'
      })
    }

    try {
      const decoded = this.verifyToken(token)

      // Check if token is an access token
      if (decoded.type !== 'access') {
        return res.status(401).json({
          error: 'Invalid token type. Please provide an access token.',
          code: 'INVALID_TOKEN_TYPE'
        })
      }

      req.user = decoded
      next()
    } catch (error) {
      return res.status(401).json({
        error: 'Invalid or expired token. Please request a new login link.',
        code: 'INVALID_TOKEN'
      })
    }
  }

  // Validate email format
  static isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  // Rate limiting for email requests (simple in-memory implementation)
  static emailRequestCounts = new Map()

  static canSendEmail(email) {
    const now = Date.now()
    const key = `${email}:${Math.floor(now / (60 * 1000))}` // Per minute

    const count = this.emailRequestCounts.get(key) || 0

    if (count >= 3) { // Max 3 emails per minute
      return false
    }

    this.emailRequestCounts.set(key, count + 1)

    // Clean up old entries
    if (Math.random() < 0.1) { // 10% chance to cleanup
      for (const [k, v] of this.emailRequestCounts.entries()) {
        const timestamp = parseInt(k.split(':')[1]) * 60 * 1000
        if (now - timestamp > 5 * 60 * 1000) { // Older than 5 minutes
          this.emailRequestCounts.delete(k)
        }
      }
    }

    return true
  }
}

export default AuthService

import { Resend } from 'resend'
import jwt from 'jsonwebtoken'
import crypto from 'crypto'

const resend = new Resend(process.env.RESEND_API_KEY)

// In-memory storage for simplicity (use database in production)
const emailTokens = new Map()
const verifiedEmails = new Set()

export class EmailAuthService {
  constructor() {
    this.JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production'
    this.TOKEN_EXPIRY = 15 * 60 * 1000 // 15 minutes
    this.SESSION_EXPIRY = 24 * 60 * 60 * 1000 // 24 hours
  }

  // Generate a secure token for email verification
  generateToken() {
    return crypto.randomBytes(32).toString('hex')
  }

  // Send passwordless login email
  async sendLoginEmail(email) {
    try {
      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(email)) {
        throw new Error('Invalid email format')
      }

      const token = this.generateToken()
      const loginUrl = `${process.env.FRONTEND_URL || 'http://localhost:5173'}/auth/verify?token=${token}&email=${encodeURIComponent(email)}`

      // Store token with expiry
      emailTokens.set(token, {
        email,
        createdAt: Date.now(),
        expiresAt: Date.now() + this.TOKEN_EXPIRY,
        used: false
      })

      // Send email using Resend
      const emailData = await resend.emails.send({
        from: 'Affect.fund <noreply@affect.fund>',
        to: [email],
        subject: 'Your AI Predictions Access Link',
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #191414; color: white;">
            <div style="text-align: center; margin-bottom: 30px;">
              <h1 style="color: #1DB954; font-size: 28px; margin: 0;">Affect.fund</h1>
              <p style="color: #b3b3b3; font-size: 16px; margin: 10px 0 0 0;">AI-Powered Investment Insights</p>
            </div>

            <div style="background-color: #1a1a1a; padding: 30px; border-radius: 12px; border: 1px solid #2a2a2a;">
              <h2 style="color: white; font-size: 24px; margin: 0 0 20px 0;">Welcome to AI Predictions!</h2>

              <p style="color: #b3b3b3; font-size: 16px; line-height: 1.6; margin: 0 0 25px 0;">
                You've requested access to our exclusive AI Predictions features. Click the button below to verify your email and start analyzing market data with AI.
              </p>

              <div style="text-align: center; margin: 30px 0;">
                <a href="${loginUrl}"
                   style="display: inline-block; background-color: #1DB954; color: white; padding: 15px 30px; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 16px; transition: background-color 0.3s;">
                  Access AI Predictions
                </a>
              </div>

              <p style="color: #b3b3b3; font-size: 14px; line-height: 1.5; margin: 25px 0 0 0;">
                <strong>What you'll get:</strong><br>
                • AI-powered price predictions for stocks and crypto<br>
                • Comprehensive financial analysis<br>
                • Real-time market insights<br>
                • Investment recommendations
              </p>

              <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #2a2a2a;">
                <p style="color: #808080; font-size: 12px; margin: 0;">
                  This link expires in 15 minutes for security. If you didn't request this, you can safely ignore this email.
                </p>
              </div>
            </div>

            <div style="text-align: center; margin-top: 30px;">
              <p style="color: #808080; font-size: 12px; margin: 0;">
                © 2025 Affect.fund. All rights reserved.
              </p>
            </div>
          </div>
        `,
      })

      return {
        success: true,
        message: 'Login email sent successfully',
        emailId: emailData.id
      }
    } catch (error) {
      console.error('Error sending login email:', error)
      throw new Error('Failed to send login email')
    }
  }

  // Verify email token and create session
  async verifyEmailToken(token, email) {
    try {
      const tokenData = emailTokens.get(token)

      if (!tokenData) {
        throw new Error('Invalid or expired token')
      }

      if (tokenData.email !== email) {
        throw new Error('Email mismatch')
      }

      if (tokenData.used) {
        throw new Error('Token already used')
      }

      if (Date.now() > tokenData.expiresAt) {
        // Clean up expired token
        emailTokens.delete(token)
        throw new Error('Token expired')
      }

      // Mark token as used
      tokenData.used = true

      // Add email to verified list
      verifiedEmails.add(email)

      // Generate JWT session token
      const sessionToken = jwt.sign(
        {
          email,
          verified: true,
          accessLevel: 'ai_predictions'
        },
        this.JWT_SECRET,
        { expiresIn: '24h' }
      )

      return {
        success: true,
        sessionToken,
        message: 'Email verified successfully'
      }
    } catch (error) {
      console.error('Error verifying email token:', error)
      throw error
    }
  }

  // Verify JWT session token
  verifySessionToken(token) {
    try {
      const decoded = jwt.verify(token, this.JWT_SECRET)
      return {
        valid: true,
        email: decoded.email,
        verified: decoded.verified,
        accessLevel: decoded.accessLevel
      }
    } catch (error) {
      return {
        valid: false,
        error: error.message
      }
    }
  }

  // Check if email is verified
  isEmailVerified(email) {
    return verifiedEmails.has(email)
  }

  // Clean up expired tokens (call this periodically)
  cleanupExpiredTokens() {
    const now = Date.now()
    for (const [token, data] of emailTokens.entries()) {
      if (now > data.expiresAt) {
        emailTokens.delete(token)
      }
    }
  }

  // Get stats for monitoring
  getStats() {
    return {
      totalTokens: emailTokens.size,
      verifiedEmails: verifiedEmails.size,
      activeTokens: Array.from(emailTokens.values()).filter(token => !token.used && Date.now() < token.expiresAt).length
    }
  }
}

// Create and export singleton instance
export const emailAuthService = new EmailAuthService()

// Clean up expired tokens every 5 minutes
setInterval(() => {
  emailAuthService.cleanupExpiredTokens()
}, 5 * 60 * 1000)

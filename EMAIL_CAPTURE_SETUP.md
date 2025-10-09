# PDF Download Email Capture Setup

## Overview
This feature allows users to provide their email address to download the "Top 10 Growth Stocks Report 2025-2030" PDF. Collected emails are automatically sent to benvspak@gmail.com.

## Setup Instructions

### 1. Backend Setup

1. **Get a Resend API Key:**
   - Go to [https://resend.com](https://resend.com)
   - Sign up for a free account
   - Navigate to API Keys section
   - Create a new API key

2. **Configure Environment Variables:**
   - Copy `backend/env.example` to `backend/.env`
   - Add your Resend API key:
     ```
     RESEND_API_KEY=re_your_actual_api_key_here
     PORT=3001
     ```

3. **Start the Backend Server:**
   ```bash
   cd backend
   npm run server
   ```

   The API server will run on http://localhost:3001

### 2. Frontend Setup

The frontend is already configured to:
- Show the download form at `/download-report`
- Validate email addresses client-side
- Submit to the backend API
- Trigger automatic PDF download

### 3. Resend Domain Configuration (Production)

For production use, you'll need to:
1. Verify a domain in Resend
2. Update the `from` email in `backend/server.js`:
   ```javascript
   from: 'Affect.Fund <downloads@yourdomain.com>'
   ```

For development/testing, the default `onboarding@resend.dev` works fine.

## Usage

### User Flow:
1. User visits `/download-report`
2. User enters their email address
3. System validates the email
4. Email is sent to benvspak@gmail.com with the user's email address
5. PDF download begins automatically
6. Success message is shown to the user

### API Endpoint:
```
POST http://localhost:3001/api/submit-email
Content-Type: application/json

{
  "email": "user@example.com"
}
```

### Response:
```json
{
  "success": true,
  "message": "Email submitted successfully",
  "downloadUrl": "/Top10_Growth_Stocks_Report_2025_2030.pdf"
}
```

## Email Notification

When a user downloads the PDF, you'll receive an email at benvspak@gmail.com with:
- Subject: "New PDF Download Request - Growth Stocks Report"
- User's email address
- Timestamp

## Testing

1. Start both backend and frontend:
   ```bash
   # Terminal 1 - Backend
   cd backend
   npm run server

   # Terminal 2 - Frontend
   cd frontend
   npm run dev
   ```

2. Visit http://localhost:5173/download-report

3. Enter a test email address

4. Check benvspak@gmail.com for the notification email

## Files Modified/Created

### Backend:
- `backend/server.js` - New Express API server with email endpoint
- `backend/package.json` - Added server script
- `backend/env.example` - Added RESEND_API_KEY documentation

### Frontend:
- `frontend/src/pages/DownloadReport.jsx` - New download page component
- `frontend/src/App.jsx` - Added route for /download-report

## Dependencies

Minimal dependencies added:
- `resend` - Email API client
- `express` - API server (already used in project)
- `cors` - CORS middleware (already used in project)

## Production Deployment

For production on Render.com:
1. Add RESEND_API_KEY to environment variables in Render dashboard
2. Update the backend build command to include the server
3. Ensure the PDF is deployed to the frontend public directory
4. Update CORS settings if frontend/backend are on different domains

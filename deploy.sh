#!/bin/bash

echo "🚀 Deploying Affect.fund to Render.com"

# Build frontend
echo "📦 Building frontend..."
cd frontend
npm run build
cd ..

# Deploy backend to Render
echo "🔄 Deploying backend..."
# Add your Render deployment commands here

# Deploy frontend to Render
echo "🔄 Deploying frontend..."
# Add your Render deployment commands here

echo "✅ Deployment complete!"
echo "🌐 Backend: https://affect-fund-backend.onrender.com"
echo "🌐 Frontend: https://affect-fund.onrender.com"

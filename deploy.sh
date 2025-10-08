#!/bin/bash

echo "🚀 Deploying Affect.fund to Render.com"

# Build frontend
echo "📦 Building frontend..."
cd frontend
npm install
npm run build
cd ..

# Check if build was successful
if [ ! -d "frontend/dist" ]; then
  echo "❌ Frontend build failed!"
  exit 1
fi

echo "✅ Frontend build complete!"

# Deploy using Render CLI (if installed) or use render.yaml
echo "🔄 Deploying to Render..."
echo "📝 Using render.yaml configuration"
echo ""
echo "To deploy:"
echo "1. Push changes to your Git repository"
echo "2. Render will automatically deploy using render.yaml configuration"
echo ""
echo "Or use Render CLI:"
echo "  render deploy"
echo ""

echo "✅ Ready for deployment!"
echo "🌐 Backend: https://affect-fund-backend.onrender.com"
echo "🌐 Frontend: https://affect-fund.onrender.com"
echo ""
echo "⚠️  Important: Make sure your Render services are configured with:"
echo "   - Frontend: Static Site with 'Rewrite all routes to /index.html'"
echo "   - Backend: Web Service running on port 5001"

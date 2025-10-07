#!/bin/bash

echo "🔧 Setting up environment files for Affect.fund..."

# Check if .env files already exist
if [ -f "backend/.env" ]; then
    echo "⚠️  backend/.env already exists. Backing up to backend/.env.backup"
    cp backend/.env backend/.env.backup
fi

if [ -f "frontend/.env" ]; then
    echo "⚠️  frontend/.env already exists. Backing up to frontend/.env.backup"
    cp frontend/.env frontend/.env.backup
fi

# Copy example files to .env
echo "📋 Copying environment example files..."
cp backend/env.example backend/.env
cp frontend/env.example frontend/.env

echo "✅ Environment files created!"
echo ""
echo "📝 Next steps:"
echo "1. Edit backend/.env with your actual API keys and configuration"
echo "2. Edit frontend/.env with your actual API keys and configuration"
echo "3. Run 'npm run dev' to start the development servers"
echo ""
echo "🔑 Required API Keys to obtain:"
echo "   • Stripe (for payments): https://stripe.com/docs/keys"
echo "   • Resend (for emails): https://resend.com/api-keys"
echo "   • OpenAI (for AI insights): https://platform.openai.com/api-keys"
echo "   • MongoDB (for database): https://cloud.mongodb.com/"
echo ""
echo "🚀 Happy coding!"

#!/bin/bash

# Test script to verify SPA routing works correctly
# This tests both local preview and production deployment

echo "=================================="
echo "SPA Routing Test Script"
echo "=================================="
echo ""

# Colors for output
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Test URLs
ROUTES=("/news" "/pulse" "/news/entrepreneur" "/news/cointelegraph" "/news/hackernoon-finance" "/news/linkedin")

# Get production URL from user
echo "Enter your Render.com production URL (e.g., https://affect-fund-frontend.onrender.com):"
read PROD_URL

if [ -z "$PROD_URL" ]; then
    echo "${RED}No URL provided. Skipping production tests.${NC}"
    PROD_URL=""
fi

echo ""
echo "Testing Production Routes..."
echo "=================================="

if [ ! -z "$PROD_URL" ]; then
    for route in "${ROUTES[@]}"
    do
        echo -n "Testing ${PROD_URL}${route} ... "
        HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" "${PROD_URL}${route}")

        if [ "$HTTP_CODE" == "200" ]; then
            echo -e "${GREEN}✓ ${HTTP_CODE}${NC}"
        else
            echo -e "${RED}✗ ${HTTP_CODE} (FAILED - Should be 200)${NC}"
        fi
    done
else
    echo "${YELLOW}Skipping production tests (no URL provided)${NC}"
fi

echo ""
echo "=================================="
echo "Test Complete"
echo "=================================="
echo ""
echo "Expected Results:"
echo "  - All routes should return HTTP 200"
echo "  - If you see 404, the Render rewrite rule is not configured"
echo ""
echo "Next Steps if tests fail:"
echo "  1. Check Render dashboard → Settings → Redirects/Rewrites"
echo "  2. Add rule: Source: /* → Destination: /index.html (Rewrite)"
echo "  3. Save and wait for redeploy"
echo "  4. Run this script again"
echo ""

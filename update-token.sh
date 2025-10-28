#!/bin/bash

echo "═══════════════════════════════════════════════════════════"
echo "   UPDATE SANITY API TOKEN"
echo "═══════════════════════════════════════════════════════════"
echo ""
echo "Make sure you have created a token with 'Editor' permissions!"
echo "Get it from: https://www.sanity.io/manage/personal/tokens"
echo ""
echo -n "Enter your new Sanity API token: "
read -r TOKEN

if [ -z "$TOKEN" ]; then
    echo ""
    echo "❌ No token provided. Exiting."
    exit 1
fi

# Update the token in .env.local
sed -i '' "s/SANITY_API_TOKEN=.*/SANITY_API_TOKEN=$TOKEN/" .env.local

echo ""
echo "✅ Token updated successfully!"
echo ""
echo "Now run: pnpm seed"
echo ""



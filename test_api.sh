#!/bin/bash

BASE_URL="http://localhost:3000/games"
API_KEY="mysecretkey"

echo "Starting API Tests..."

# 1. List Games (Should be empty initially)
echo "\n1. GET /games (List)"
curl -s "$BASE_URL"
echo ""

# 2. Create Game (Unauthorized)
echo "\n2. POST /games (Unauthorized)"
curl -s -X POST "$BASE_URL" \
  -H "Content-Type: application/json" \
  -d '{"title": "Super Mario", "genre": "Platform", "platform": "NES"}'
echo ""

# 3. Create Game (Authorized)
echo "\n3. POST /games (Authorized)"
RESPONSE=$(curl -s -X POST "$BASE_URL" \
  -H "Content-Type: application/json" \
  -H "x-api-key: $API_KEY" \
  -d '{"title": "Super Mario Bros", "genre": "Platform", "platform": "NES", "releaseYear": 1985}')
echo "Response: $RESPONSE"

# Extract ID (simple grep hack, assuming ID is at start or we can parse it)
# Better to use node for parsing if we want to be robust, but let's try to just see the output for now.
# If I need to automate the ID extraction for next steps, I might need to be clever.
# Let's just list again to see it.

# 4. List Games (Should have 1 game)
echo "\n4. GET /games (List)"
curl -s "$BASE_URL"
echo ""

# 5. Update Game (Need ID, so I'll just skip automatic ID extraction for this simple script and just show we can list)
# To properly test Update/Delete, I really should capture the ID.
# Let's use a tiny node script for the test instead, it's much easier to handle JSON.

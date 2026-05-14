#!/bin/bash
# Double-click this file to start the form server.
# It will:
#   1. Check Node is installed
#   2. Clear anything stuck on port 3456
#   3. Install dependencies (only the first time)
#   4. Start the server
#   5. Open your browser automatically
# Stop the server with Ctrl+C in this Terminal window.

cd "$(dirname "$0")"
PORT=3456

clear
echo ""
echo "============================================"
echo "  Peggie's 80th — Contributions form"
echo "============================================"
echo ""

# 1. Check Node
if ! command -v node >/dev/null 2>&1; then
  echo "Node.js is not installed."
  echo ""
  echo "Install it from https://nodejs.org (pick the LTS version),"
  echo "then come back and double-click this file again."
  echo ""
  read -p "Press Enter to close..." dummy
  exit 1
fi
echo "Node $(node -v) found."

# 2. Clear anything stuck on the port
STUCK=$(lsof -t -i:$PORT 2>/dev/null)
if [ -n "$STUCK" ]; then
  echo "Clearing an old server still running on port $PORT..."
  kill -9 $STUCK 2>/dev/null
  sleep 1
fi

# 3. Install deps if needed
if [ ! -d "node_modules" ]; then
  echo ""
  echo "First-time setup, installing dependencies (about 10 seconds)..."
  npm install --omit=dev --silent
  if [ $? -ne 0 ]; then
    echo ""
    echo "npm install failed. Try running these commands manually:"
    echo "   cd \"$(pwd)\""
    echo "   npm install"
    read -p "Press Enter to close..." dummy
    exit 1
  fi
  echo "Dependencies installed."
fi

# 4. Open browser shortly after the server boots
(sleep 2 && open "http://localhost:$PORT/jim") &

# 5. Start the server
echo ""
echo "Starting the server. Your browser will open to the Jim form."
echo "Once it's open you can also visit:"
echo "   http://localhost:$PORT/sisters"
echo "   http://localhost:$PORT/kids"
echo "   http://localhost:$PORT/grandkids"
echo "   http://localhost:$PORT/admin?key=peg80admin"
echo ""
echo "Press Ctrl+C here to stop."
echo ""
node server.js

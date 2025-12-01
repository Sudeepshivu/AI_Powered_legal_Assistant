#!/bin/bash

echo "Starting AI Legal Assistant (React + FastAPI)"
echo

# Function to check if a port is in use
check_port() {
    if lsof -Pi :$1 -sTCP:LISTEN -t >/dev/null ; then
        echo "Port $1 is already in use. Please stop the service using that port."
        exit 1
    fi
}

# Check if ports are available
check_port 8000
check_port 3000

echo "Starting FastAPI backend on port 8000..."
python3 backend_api.py &
BACKEND_PID=$!

echo "Waiting for backend to start..."
sleep 3

echo "Starting React frontend on port 3000..."
cd frontend
npm run dev &
FRONTEND_PID=$!

echo
echo "Both services are running:"
echo "Backend: http://localhost:8000"
echo "Frontend: http://localhost:3000"
echo
echo "Press Ctrl+C to stop both services..."

# Function to cleanup processes on exit
cleanup() {
    echo
    echo "Stopping services..."
    kill $BACKEND_PID 2>/dev/null
    kill $FRONTEND_PID 2>/dev/null
    exit 0
}

# Set trap to catch interrupt signal
trap cleanup INT

# Wait for processes
wait

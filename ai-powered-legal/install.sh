#!/bin/bash

echo "Installing AI Legal Assistant dependencies..."
echo

# Install Python dependencies
echo "Installing Python dependencies..."
pip install -r requirements.txt

if [ $? -ne 0 ]; then
    echo "Error installing Python dependencies. Please check your pip installation."
    exit 1
fi

# Navigate to frontend and install Node.js dependencies
echo "Installing Node.js dependencies..."
cd frontend
npm install

if [ $? -ne 0 ]; then
    echo "Error installing Node.js dependencies. Please check your npm installation."
    exit 1
fi

echo
echo "Installation complete!"
echo
echo "To start the application, run:"
echo "  ./start_services.sh"
echo
echo "Or start services individually:"
echo "  Backend: python3 backend_api.py"
echo "  Frontend: cd frontend && npm run dev"

#!/bin/bash

echo "Installing LinkedIn Portfolio Analyzer..."
echo

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "Error: Node.js is not installed"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo "Node.js found. Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "Error: Failed to install dependencies"
    exit 1
fi

echo
echo "Installation complete!"
echo
echo "Next steps:"
echo "1. Copy .env.example to .env"
echo "2. Add your OpenAI API key to .env"
echo "3. Run 'npm run dev' to start the development server"
echo
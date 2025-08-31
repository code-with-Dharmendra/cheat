#!/bin/bash

echo "Starting Interview Assistant..."
echo ""
echo "Make sure you have:"
echo "1. Node.js installed"
echo "2. OpenAI API key in .env file"
echo "3. All dependencies installed (npm install)"
echo ""
echo "Starting development servers..."

# Check if .env file exists
if [ ! -f .env ]; then
    echo "Warning: .env file not found. Please create one from env.example"
    echo "cp env.example .env"
    echo "Then add your OpenAI API key to the .env file"
    echo ""
fi

# Start the application
npm run dev

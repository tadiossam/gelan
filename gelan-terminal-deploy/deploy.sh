#!/bin/bash

# Helper script to deploy to GitHub
# Run this script on your local machine where git is installed.

echo "🚀 Gelan Terminal Deployment Helper"
echo "-----------------------------------"

# Check if git is installed
if ! command -v git &> /dev/null; then
    echo "❌ Git is not installed. Please install Git first."
    exit 1
fi

# Initialize if not already a repo
if [ ! -d ".git" ]; then
    echo "📦 Initializing new Git repository..."
    git init
    git branch -M main
else
    echo "ℹ️  Git repository already initialized."
fi

echo "📦 Staging files..."
git add .
git commit -m "Update from Gelan Terminal Helper" || echo "ℹ️  Nothing to commit"

# Check for remote
if ! git remote | grep -q "origin"; then
    echo "🔗 Enter your GitHub Repository URL (e.g., https://github.com/username/repo.git):"
    read REPO_URL
    
    if [ -z "$REPO_URL" ]; then
      echo "❌ No URL provided. You can add it later with: git remote add origin <url>"
      exit 1
    fi
    
    git remote add origin "$REPO_URL"
fi

echo "⬆️  Pushing code to GitHub..."
git push -u origin main

echo "✅ Done! Your code is live."

#!/bin/bash

# Helper script to deploy to Google Cloud Run
# Prerequisites: Google Cloud SDK (gcloud) installed and initialized.

echo "🚀 Gelan Terminal - Google Cloud Deploy"
echo "---------------------------------------"

# Check if gcloud is installed
if ! command -v gcloud &> /dev/null; then
    echo "❌ Google Cloud SDK (gcloud) is not installed."
    echo "   Please install it from: https://cloud.google.com/sdk/docs/install"
    exit 1
fi

echo "ℹ️  Make sure you have logged in with: gcloud auth login"
echo "ℹ️  And set your project: gcloud config set project [YOUR_PROJECT_ID]"
echo ""

# Show current config
echo "👤 Current Identity:"
gcloud auth list --filter=status:ACTIVE --format="value(account)"
echo "🏗️  Current Project:"
gcloud config get-value project
echo ""
echo "⚠️  Check above: Is this the correct account and project? (y/n)"
read CONFIRM
if [ "$CONFIRM" != "y" ]; then
    echo "❌ Please run 'gcloud auth login' or 'gcloud config set project' first."
    exit 1
fi

echo "📝 Enter a name for your Cloud Run service (default: gelan-terminal):"
read SERVICE_NAME
SERVICE_NAME=${SERVICE_NAME:-gelan-terminal}

echo "🌍 Enter the region to deploy to (default: us-central1):"
read REGION
REGION=${REGION:-us-central1}

echo "🚀 Deploying to Cloud Run..."
echo "   This may take a few minutes as it builds the container remotely."

# Deploy from source (uses Cloud Build automatically)
gcloud run deploy "$SERVICE_NAME" \
  --source . \
  --region "$REGION" \
  --platform managed \
  --allow-unauthenticated

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Deployment Successful!"
    echo "   Your app is now live on Google Cloud Run."
else
    echo ""
    echo "❌ Deployment failed. Please check the error messages above."
    echo "   Common issues: API not enabled (run.googleapis.com, cloudbuild.googleapis.com) or billing not set up."
fi

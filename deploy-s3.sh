#!/bin/bash
# Deployment script for S3 + CloudFront

echo "🧬 Genomic Platform - S3 Deployment Script"
echo "=========================================="

# Check if AWS CLI is installed
if ! command -v aws &> /dev/null
then
    echo "❌ AWS CLI is not installed!"
    echo "Install it from: https://aws.amazon.com/cli/"
    exit 1
fi

# Check if build folder exists
if [ ! -d "build" ]; then
    echo "📦 Building application..."
    npm run build
    
    if [ $? -ne 0 ]; then
        echo "❌ Build failed!"
        exit 1
    fi
fi

# Get bucket name from user or use default
read -p "Enter S3 bucket name (or press Enter for default): " BUCKET_NAME
BUCKET_NAME=${BUCKET_NAME:-genomic-platform}

echo "🚀 Deploying to S3 bucket: $BUCKET_NAME"

# Sync build folder to S3
aws s3 sync build/ s3://$BUCKET_NAME --delete

if [ $? -eq 0 ]; then
    echo "✅ Deployment successful!"
    echo "🌐 Your app is available at:"
    echo "   http://$BUCKET_NAME.s3-website.us-east-1.amazonaws.com"
    echo ""
    echo "💡 Tip: Set up CloudFront for HTTPS and custom domain"
else
    echo "❌ Deployment failed!"
    exit 1
fi


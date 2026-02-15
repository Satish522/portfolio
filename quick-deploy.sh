#!/bin/bash

# 🚀 Quick Deploy Script for AWS Portfolio
# This script will guide you through the deployment process

echo "🎨 Welcome to Portfolio AWS Deployment!"
echo "======================================"
echo ""

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Please run this script from your portfolio project directory"
    exit 1
fi

echo "✅ Found portfolio project"
echo ""

# Step 1: Check if build exists
if [ ! -d "build" ]; then
    echo "🔨 Building your portfolio..."
    npm run build
    if [ $? -ne 0 ]; then
        echo "❌ Build failed. Please fix any errors and try again."
        exit 1
    fi
    echo "✅ Build completed!"
else
    echo "✅ Build folder found"
fi

echo ""

# Step 2: Check AWS CLI
if ! command -v aws &> /dev/null; then
    echo "❌ AWS CLI not found. Please install it first:"
    echo ""
    echo "   For macOS:"
    echo "   brew install awscli"
    echo ""
    echo "   For Ubuntu/Debian:"
    echo "   sudo apt-get install awscli"
    echo ""
    echo "   For Windows:"
    echo "   Download from: https://aws.amazon.com/cli/"
    echo ""
    echo "After installation, run: aws configure"
    exit 1
fi

echo "✅ AWS CLI found"

# Step 3: Check AWS credentials
if ! aws sts get-caller-identity &> /dev/null; then
    echo "❌ AWS credentials not configured."
    echo ""
    echo "Please run: aws configure"
    echo ""
    echo "You'll need:"
    echo "  - AWS Access Key ID"
    echo "  - AWS Secret Access Key"
    echo "  - Default region (e.g., us-east-1)"
    echo "  - Default output format (json)"
    exit 1
fi

echo "✅ AWS credentials configured"
echo ""

# Step 4: Get bucket name
echo "📦 Enter your S3 bucket name:"
echo "   (e.g., my-portfolio-website or your-domain.com)"
read -p "Bucket name: " BUCKET_NAME

if [ -z "$BUCKET_NAME" ]; then
    echo "❌ Bucket name cannot be empty"
    exit 1
fi

echo ""

# Step 5: Check if bucket exists
if aws s3 ls "s3://$BUCKET_NAME" &> /dev/null; then
    echo "✅ S3 bucket '$BUCKET_NAME' exists"
else
    echo "⚠️  S3 bucket '$BUCKET_NAME' does not exist"
    echo ""
    echo "Please create it first in the AWS S3 Console:"
    echo "1. Go to AWS S3 Console"
    echo "2. Click 'Create bucket'"
    echo "3. Enter bucket name: $BUCKET_NAME"
    echo "4. Choose your region"
    echo "5. Uncheck 'Block all public access'"
    echo "6. Enable static website hosting"
    echo "7. Set index document to: index.html"
    echo ""
    read -p "Press Enter when bucket is created..."
fi

echo ""

# Step 6: Deploy
echo "🚀 Deploying to S3..."
if aws s3 sync build/ "s3://$BUCKET_NAME" --delete; then
    echo "✅ Deployment successful!"
    echo ""
    echo "🎉 Your portfolio is now live!"
    echo ""
    echo "🌐 S3 Website URL:"
    echo "   http://$BUCKET_NAME.s3-website-$(aws configure get region).amazonaws.com"
    echo ""
    echo "📋 Next steps:"
    echo "   1. Test your website at the URL above"
    echo "   2. Set up CloudFront for better performance"
    echo "   3. Configure your custom domain"
    echo ""
    echo "💡 To deploy updates in the future, just run:"
    echo "   npm run build && aws s3 sync build/ s3://$BUCKET_NAME --delete"
else
    echo "❌ Deployment failed. Please check your bucket permissions and try again."
    exit 1
fi

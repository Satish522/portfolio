#!/bin/bash

# 🚀 Portfolio Deployment Script for AWS
# Make sure to configure your AWS CLI first: aws configure

# Configuration - Update these values
BUCKET_NAME="your-portfolio-domain.com"
CLOUDFRONT_DISTRIBUTION_ID="YOUR_CLOUDFRONT_DISTRIBUTION_ID"
AWS_REGION="us-east-1"

echo "🎨 Starting Portfolio Deployment to AWS..."
echo "=========================================="

# Check if AWS CLI is installed
if ! command -v aws &> /dev/null; then
    echo "❌ AWS CLI is not installed. Please install it first:"
    echo "   pip install awscli"
    echo "   aws configure"
    exit 1
fi

# Check if AWS credentials are configured
if ! aws sts get-caller-identity &> /dev/null; then
    echo "❌ AWS credentials not configured. Please run: aws configure"
    exit 1
fi

echo "✅ AWS CLI configured successfully"

# Step 1: Build the production app
echo "🔨 Building production version..."
if npm run build; then
    echo "✅ Build completed successfully"
else
    echo "❌ Build failed. Please check for errors."
    exit 1
fi

# Step 2: Upload to S3
echo "📦 Uploading files to S3 bucket: $BUCKET_NAME"
if aws s3 sync build/ s3://$BUCKET_NAME --delete --region $AWS_REGION; then
    echo "✅ Files uploaded to S3 successfully"
else
    echo "❌ S3 upload failed. Please check your bucket name and permissions."
    exit 1
fi

# Step 3: Invalidate CloudFront cache (if distribution ID is provided)
if [ "$CLOUDFRONT_DISTRIBUTION_ID" != "YOUR_CLOUDFRONT_DISTRIBUTION_ID" ]; then
    echo "🔄 Invalidating CloudFront cache..."
    if aws cloudfront create-invalidation --distribution-id $CLOUDFRONT_DISTRIBUTION_ID --paths "/*" --region $AWS_REGION; then
        echo "✅ CloudFront cache invalidation initiated"
    else
        echo "⚠️  CloudFront cache invalidation failed, but deployment was successful"
    fi
else
    echo "⚠️  CloudFront distribution ID not configured. Skipping cache invalidation."
fi

# Step 4: Display deployment information
echo ""
echo "🎉 Deployment completed successfully!"
echo "====================================="
echo "🌐 Your portfolio is now live at:"
echo "   S3 Website: http://$BUCKET_NAME.s3-website-$AWS_REGION.amazonaws.com"
echo ""
echo "📋 Next steps:"
echo "   1. Test your website at the S3 URL above"
echo "   2. Set up CloudFront for better performance and HTTPS"
echo "   3. Configure your custom domain (optional)"
echo "   4. Set up monitoring and alerts"
echo ""
echo "💡 To update your portfolio in the future, just run this script again!"
echo "   ./deploy.sh"

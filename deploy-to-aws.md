# 🚀 Deploy Your Portfolio to AWS

## **Option 1: S3 + CloudFront (Recommended)**

This is the most cost-effective way to deploy your React portfolio to AWS.

### **Step 1: Build Your Production App**

```bash
# Build the production version
npm run build

# This creates a 'build' folder with optimized files
```

### **Step 2: Create AWS S3 Bucket**

1. **Go to AWS S3 Console**
2. **Create Bucket**
   - Bucket name: `your-portfolio-domain.com` (or any unique name)
   - Region: Choose closest to your users
   - **Uncheck "Block all public access"** (we need public access)
3. **Configure Bucket for Static Website Hosting**
   - Go to Properties → Static website hosting
   - Enable static website hosting
   - Index document: `index.html`
   - Error document: `index.html` (for React Router)

### **Step 3: Configure S3 Bucket Policy**

Add this bucket policy to make files publicly readable:

```json
{
    "Version": "2012-10-17",
    "Statement": [
        {
            "Sid": "PublicReadGetObject",
            "Effect": "Allow",
            "Principal": "*",
            "Action": "s3:GetObject",
            "Resource": "arn:aws:s3:::your-portfolio-domain.com/*"
        }
    ]
}
```

### **Step 4: Upload Files to S3**

```bash
# Install AWS CLI if you haven't
pip install awscli

# Configure AWS CLI
aws configure

# Upload build folder contents
aws s3 sync build/ s3://your-portfolio-domain.com --delete
```

### **Step 5: Set Up CloudFront Distribution**

1. **Go to CloudFront Console**
2. **Create Distribution**
   - Origin Domain: Your S3 bucket
   - Viewer Protocol Policy: Redirect HTTP to HTTPS
   - Default Root Object: `index.html`
   - Error Pages: Add custom error responses for 403/404 → 200 → `/index.html`

### **Step 6: Configure Custom Domain (Optional)**

1. **Route 53**: Create hosted zone for your domain
2. **SSL Certificate**: Request certificate in ACM
3. **CloudFront**: Update distribution with custom domain and SSL

---

## **Option 2: AWS Amplify (Easiest)**

### **Step 1: Install AWS Amplify CLI**

```bash
npm install -g @aws-amplify/cli
amplify configure
```

### **Step 2: Initialize Amplify in Your Project**

```bash
cd satish-portfolio
amplify init
amplify add hosting
amplify publish
```

---

## **Option 3: AWS Elastic Beanstalk**

For more complex applications, but overkill for a static portfolio.

---

## **Cost Estimation (S3 + CloudFront)**

- **S3**: ~$0.023 per GB/month
- **CloudFront**: ~$0.085 per GB (first 10TB)
- **Route 53**: ~$0.50/month per hosted zone
- **Total**: Usually under $1/month for a portfolio

---

## **Automated Deployment Script**

Create a `deploy.sh` script:

```bash
#!/bin/bash
echo "🚀 Building portfolio..."
npm run build

echo "📦 Uploading to S3..."
aws s3 sync build/ s3://your-portfolio-domain.com --delete

echo "🔄 Invalidating CloudFront cache..."
aws cloudfront create-invalidation --distribution-id YOUR_DISTRIBUTION_ID --paths "/*"

echo "✅ Deployment complete!"
```

---

## **GitHub Actions (CI/CD)**

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to AWS
on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build
      - uses: aws-actions/configure-aws-credentials@v1
        with:
          aws-access-key-id: ${{ secrets.AWS_ACCESS_KEY_ID }}
          aws-secret-access-key: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
          aws-region: us-east-1
      - run: aws s3 sync build/ s3://your-portfolio-domain.com --delete
      - run: aws cloudfront create-invalidation --distribution-id ${{ secrets.CLOUDFRONT_DISTRIBUTION_ID }} --paths "/*"
```

---

## **Troubleshooting**

### **Common Issues:**

1. **S3 Access Denied**: Check bucket policy and public access settings
2. **CloudFront 404**: Configure error pages to return index.html
3. **HTTPS Issues**: Ensure SSL certificate is properly configured
4. **Routing Issues**: Set up proper error handling for React Router

### **Testing:**

```bash
# Test S3 website
curl http://your-bucket-name.s3-website-region.amazonaws.com

# Test CloudFront
curl https://your-cloudfront-domain.cloudfront.net
```

---

## **Next Steps**

1. **Choose your deployment method** (S3 + CloudFront recommended)
2. **Set up AWS account** if you haven't already
3. **Follow the step-by-step guide** above
4. **Test your deployment** thoroughly
5. **Set up monitoring** and alerts

---

*Need help with any specific step? Let me know!* 🎯

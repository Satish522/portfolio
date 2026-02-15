# 🚀 AWS Deployment Checklist

## **Pre-Deployment Setup**

- [ ] **AWS Account**: Create AWS account if you don't have one
- [ ] **AWS CLI**: Install AWS CLI on your machine
- [ ] **IAM User**: Create IAM user with S3 and CloudFront permissions
- [ ] **Access Keys**: Get Access Key ID and Secret Access Key

## **Quick Start (Recommended)**

### **Option 1: Interactive Script**
```bash
# Run the interactive deployment script
./quick-deploy.sh
```

### **Option 2: Manual Deployment**
```bash
# Build your portfolio
npm run build

# Configure AWS CLI
aws configure

# Deploy to S3
aws s3 sync build/ s3://your-bucket-name --delete
```

## **Step-by-Step Manual Setup**

### **1. Create S3 Bucket**
- [ ] Go to AWS S3 Console
- [ ] Click "Create bucket"
- [ ] Enter unique bucket name
- [ ] Choose region (closest to your users)
- [ ] **Uncheck "Block all public access"**
- [ ] Enable static website hosting
- [ ] Set index document: `index.html`
- [ ] Set error document: `index.html`

### **2. Configure Bucket Policy**
```json
{
    "Version": "2012-10-17",
    "Statement": [
        {
            "Sid": "PublicReadGetObject",
            "Effect": "Allow",
            "Principal": "*",
            "Action": "s3:GetObject",
            "Resource": "arn:aws:s3:::your-bucket-name/*"
        }
    ]
}
```

### **3. Set Up CloudFront (Optional but Recommended)**
- [ ] Go to CloudFront Console
- [ ] Create distribution
- [ ] Origin: Your S3 bucket
- [ ] Viewer protocol: Redirect HTTP to HTTPS
- [ ] Default root object: `index.html`
- [ ] Error pages: 403/404 → 200 → `/index.html`

### **4. Configure Custom Domain (Optional)**
- [ ] Route 53: Create hosted zone
- [ ] ACM: Request SSL certificate
- [ ] CloudFront: Update with custom domain

## **Required AWS Permissions**

Your IAM user needs these permissions:
```json
{
    "Version": "2012-10-17",
    "Statement": [
        {
            "Effect": "Allow",
            "Action": [
                "s3:GetObject",
                "s3:PutObject",
                "s3:DeleteObject",
                "s3:ListBucket"
            ],
            "Resource": [
                "arn:aws:s3:::your-bucket-name",
                "arn:aws:s3:::your-bucket-name/*"
            ]
        },
        {
            "Effect": "Allow",
            "Action": [
                "cloudfront:CreateInvalidation",
                "cloudfront:GetInvalidation",
                "cloudfront:ListInvalidations"
            ],
            "Resource": "*"
        }
    ]
}
```

## **Cost Estimation**

- **S3**: ~$0.023/GB/month
- **CloudFront**: ~$0.085/GB (first 10TB)
- **Route 53**: ~$0.50/month per hosted zone
- **Total**: Usually under $1/month for a portfolio

## **Troubleshooting**

### **Common Issues:**
- [ ] **S3 Access Denied**: Check bucket policy and public access
- [ ] **CloudFront 404**: Configure error pages properly
- [ ] **HTTPS Issues**: Ensure SSL certificate is valid
- [ ] **Routing Issues**: Set up React Router error handling

### **Testing Commands:**
```bash
# Test S3 website
curl http://your-bucket.s3-website-region.amazonaws.com

# Test CloudFront
curl https://your-cloudfront-domain.cloudfront.net

# Check S3 contents
aws s3 ls s3://your-bucket-name
```

## **Post-Deployment**

- [ ] Test your website thoroughly
- [ ] Check all pages and navigation
- [ ] Test on different devices
- [ ] Set up monitoring and alerts
- [ ] Configure backup strategy

## **Need Help?**

- Check the `deploy-to-aws.md` file for detailed instructions
- Run `./quick-deploy.sh` for interactive guidance
- Use `./deploy.sh` for automated deployment
- Check AWS documentation for specific services

---

**Happy Deploying! 🎉**

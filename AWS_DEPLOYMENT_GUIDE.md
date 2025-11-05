# 🚀 AWS Deployment Guide for Genomic Platform

## Overview

This guide will help you deploy your React genomic platform to AWS. There are **two main options**:

1. **AWS Amplify** ⭐ (Recommended - Easiest)
2. **S3 + CloudFront** (Simple static hosting)

---

## 🎯 Option 1: AWS Amplify (Recommended)

**Best for:** Automated deployments, CI/CD, custom domains, SSL certificates

### Prerequisites
- AWS Account
- GitHub/GitLab/Bitbucket repository (or AWS CodeCommit)
- Node.js installed locally (for testing)

### Step-by-Step Deployment

#### Step 1: Prepare Your Repository

1. **Push your code to GitHub/GitLab/Bitbucket**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Verify your build works locally**
   ```bash
   npm install
   npm run build
   ```
   This should create a `build/` folder without errors.

#### Step 2: Deploy to AWS Amplify

1. **Go to AWS Amplify Console**
   - Log in to [AWS Console](https://console.aws.amazon.com)
   - Search for "Amplify" in services
   - Click "AWS Amplify"

2. **Create New App**
   - Click "New app" → "Host web app"
   - Choose your Git provider (GitHub, GitLab, Bitbucket, or AWS CodeCommit)
   - Authorize AWS to access your repository

3. **Select Repository**
   - Choose your repository
   - Select the branch (usually `main` or `master`)
   - Click "Next"

4. **Configure Build Settings**
   - AWS Amplify should auto-detect React
   - Verify the build settings:
   ```yaml
   version: 1
   frontend:
     phases:
       preBuild:
         commands:
           - npm ci
       build:
         commands:
           - npm run build
     artifacts:
       baseDirectory: build
       files:
         - '**/*'
   ```
   - The `amplify.yml` file in your project root will be used automatically
   - Click "Next"

5. **Review and Deploy**
   - Review settings
   - Click "Save and deploy"
   - Wait for build to complete (5-10 minutes)

6. **Access Your App**
   - Once deployed, you'll get a URL like: `https://main.xxxxx.amplifyapp.com`
   - Your app is now live! 🎉

#### Step 3: Configure Custom Domain (Optional)

1. In Amplify Console, go to your app
2. Click "Domain management" → "Add domain"
3. Enter your domain name
4. Follow AWS instructions to update DNS records
5. SSL certificate is automatically provisioned

#### Step 4: Environment Variables (If Needed)

If you need to change Firebase config or add other env variables:

1. In Amplify Console, go to your app
2. Click "Environment variables"
3. Add variables:
   - `REACT_APP_FIREBASE_API_KEY`
   - `REACT_APP_FIREBASE_AUTH_DOMAIN`
   - etc.
4. Update `src/firebase.js` to use environment variables:
   ```javascript
   const firebaseConfig = {
     apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
     authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
     // ... etc
   };
   ```

---

## 📦 Option 2: S3 + CloudFront (Simple Static Hosting)

**Best for:** Simple static hosting, cost-effective, direct control

### Prerequisites
- AWS Account
- AWS CLI installed (`aws --version`)
- S3 bucket ready

### Step-by-Step Deployment

#### Step 1: Build Your Application

```bash
npm install
npm run build
```

This creates a `build/` folder with production files.

#### Step 2: Create S3 Bucket

1. **Go to S3 Console**
   - Open [AWS S3 Console](https://s3.console.aws.amazon.com)
   - Click "Create bucket"

2. **Configure Bucket**
   - **Bucket name:** `genomic-platform` (or your choice, must be globally unique)
   - **Region:** Choose closest to your users
   - **Block Public Access:** Uncheck "Block all public access" (we need public access)
   - **Bucket Versioning:** Optional
   - Click "Create bucket"

3. **Enable Static Website Hosting**
   - Click on your bucket
   - Go to "Properties" tab
   - Scroll to "Static website hosting"
   - Click "Edit"
   - Enable "Static website hosting"
   - Index document: `index.html`
   - Error document: `index.html` (for React Router)
   - Click "Save changes"

4. **Set Bucket Policy**
   - Go to "Permissions" tab
   - Click "Bucket policy"
   - Add this policy (replace `YOUR_BUCKET_NAME`):
   ```json
   {
     "Version": "2012-10-17",
     "Statement": [
       {
         "Sid": "PublicReadGetObject",
         "Effect": "Allow",
         "Principal": "*",
         "Action": "s3:GetObject",
         "Resource": "arn:aws:s3:::YOUR_BUCKET_NAME/*"
       }
     ]
   }
   ```
   - Click "Save changes"

#### Step 3: Upload Files

**Using AWS Console:**
1. Go to your S3 bucket
2. Click "Upload"
3. Select all files from `build/` folder
4. Click "Upload"

**Using AWS CLI:**
```bash
# Install AWS CLI first if not installed
aws s3 sync build/ s3://YOUR_BUCKET_NAME --delete
```

#### Step 4: Access Your Website

Your site will be available at:
```
http://YOUR_BUCKET_NAME.s3-website-REGION.amazonaws.com
```

#### Step 5: Set Up CloudFront (Optional but Recommended)

CloudFront provides:
- HTTPS/SSL
- Custom domain
- CDN (faster loading)
- Better performance

1. **Create CloudFront Distribution**
   - Go to [CloudFront Console](https://console.aws.amazon.com/cloudfront)
   - Click "Create distribution"
   - **Origin domain:** Select your S3 bucket (not the website endpoint)
   - **Origin access:** Use "Origin access control settings"
   - **Viewer protocol policy:** Redirect HTTP to HTTPS
   - **Default root object:** `index.html`
   - **Error pages:** 
     - HTTP error code: `403`
     - Response page path: `/index.html`
     - HTTP response code: `200`
   - Click "Create distribution"

2. **Wait for Deployment**
   - Takes 10-15 minutes
   - You'll get a CloudFront URL: `https://xxxxx.cloudfront.net`

3. **Update S3 Bucket Policy for CloudFront**
   - CloudFront will provide a policy
   - Update your S3 bucket policy with it

---

## 🔧 Additional Configuration

### Update Firebase Configuration for Production

Your Firebase config is currently hardcoded. For better security, consider:

1. **Create `.env` file** (for local development):
   ```
   REACT_APP_FIREBASE_API_KEY=your-api-key
   REACT_APP_FIREBASE_AUTH_DOMAIN=your-auth-domain
   REACT_APP_FIREBASE_PROJECT_ID=your-project-id
   REACT_APP_FIREBASE_STORAGE_BUCKET=your-storage-bucket
   REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
   REACT_APP_FIREBASE_APP_ID=your-app-id
   ```

2. **Update `src/firebase.js`** to use environment variables:
   ```javascript
   const firebaseConfig = {
     apiKey: process.env.REACT_APP_FIREBASE_API_KEY || "AIzaSyCVkO7Y8iN7CjnTna_2WXEWA4VK_YNFBs4",
     authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN || "genomic-platform-e3c35.firebaseapp.com",
     projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID || "genomic-platform-e3c35",
     storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET || "genomic-platform-e3c35.appspot.com",
     messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID || "300756282583",
     appId: process.env.REACT_APP_FIREBASE_APP_ID || "1:300756282583:web:7cc77460147549dd61d492",
   };
   ```

3. **Add `.env` to `.gitignore`**:
   ```
   .env
   .env.local
   .env.production
   ```

### Handle React Router (Important!)

For S3 deployment, you need to handle client-side routing:

1. **Create `public/_redirects` file** (for Netlify-like hosting):
   ```
   /*    /index.html   200
   ```

2. **For S3, configure error page redirect:**
   - Set 404 error to redirect to `index.html` with 200 status

3. **For CloudFront:**
   - Add custom error response:
     - HTTP error: 403
     - Response page: `/index.html`
     - HTTP response: 200

---

## 📋 Deployment Checklist

### Before Deployment:
- [ ] Test build locally: `npm run build`
- [ ] Verify Firebase configuration works
- [ ] Check all environment variables
- [ ] Test authentication flow
- [ ] Test DNA analysis features
- [ ] Review console for errors

### After Deployment:
- [ ] Test app in production URL
- [ ] Verify authentication works
- [ ] Test file uploads
- [ ] Verify Firebase Firestore access
- [ ] Check browser console for errors
- [ ] Test on mobile devices
- [ ] Verify SSL certificate (if using custom domain)

---

## 💰 Cost Estimation

### AWS Amplify:
- **Free tier:** 1,000 build minutes/month, 15 GB/month transfer
- **After free tier:** ~$0.01 per build minute, $0.15/GB transfer
- **Estimated cost:** Free for small projects, $5-20/month for moderate traffic

### S3 + CloudFront:
- **S3:** $0.023/GB storage, $0.005/1,000 requests
- **CloudFront:** $0.085/GB transfer (first 10 TB)
- **Estimated cost:** $1-5/month for small to medium traffic

---

## 🚨 Troubleshooting

### Build Fails:
- Check `amplify.yml` syntax
- Verify all dependencies in `package.json`
- Check build logs in Amplify console

### App Not Loading:
- Verify S3 bucket is public (if using S3 directly)
- Check CloudFront distribution status
- Verify `index.html` is in root of build folder

### 404 Errors on Routes:
- Configure error page redirect to `index.html`
- Check React Router configuration
- Verify CloudFront error responses

### Firebase Not Working:
- Check Firebase configuration
- Verify Firebase project settings
- Check browser console for errors
- Ensure Firebase Auth is enabled

### CORS Issues:
- Firebase handles CORS automatically
- If issues, check Firebase project settings

---

## 📚 Additional Resources

- [AWS Amplify Documentation](https://docs.amplify.aws/)
- [S3 Static Website Hosting](https://docs.aws.amazon.com/AmazonS3/latest/userguide/WebsiteHosting.html)
- [CloudFront Documentation](https://docs.aws.amazon.com/cloudfront/)
- [React Deployment Guide](https://create-react-app.dev/docs/deployment/)

---

## 🎯 Quick Start Commands

### For AWS Amplify:
```bash
# 1. Build locally to test
npm run build

# 2. Push to Git
git add .
git commit -m "Ready for deployment"
git push

# 3. Deploy via AWS Amplify Console (web interface)
```

### For S3:
```bash
# 1. Build
npm run build

# 2. Install AWS CLI (if not installed)
# Windows: Download from AWS website
# Mac: brew install awscli
# Linux: sudo apt install awscli

# 3. Configure AWS CLI
aws configure

# 4. Upload to S3
aws s3 sync build/ s3://YOUR_BUCKET_NAME --delete
```

---

## 🎉 Success!

Once deployed, your genomic platform will be live on AWS! 

**Next Steps:**
1. Share your URL with users
2. Monitor usage in AWS Console
3. Set up custom domain (optional)
4. Configure monitoring/alerts (optional)

Need help? Check AWS documentation or AWS Support.


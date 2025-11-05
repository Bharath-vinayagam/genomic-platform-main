# ⚡ Quick Start: Deploy to AWS Amplify (5 Minutes)

## Fastest Way to Deploy Your Genomic Platform

### Step 1: Prepare Your Code (2 minutes)

```bash
# Test build locally
npm install
npm run build
```

If build succeeds, you're ready!

### Step 2: Push to GitHub (1 minute)

```bash
git init
git add .
git commit -m "Ready for AWS deployment"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

### Step 3: Deploy to AWS Amplify (2 minutes)

1. Go to: https://console.aws.amazon.com/amplify
2. Click **"New app"** → **"Host web app"**
3. Choose **GitHub** (or your Git provider)
4. Authorize AWS
5. Select your repository
6. Click **"Next"** → **"Save and deploy"**
7. Wait 5-10 minutes for build
8. **Done!** Your app is live at: `https://main.xxxxx.amplifyapp.com`

---

## That's It! 🎉

Your genomic platform is now live on AWS.

**Next:** Custom domain? Click "Domain management" in Amplify console.


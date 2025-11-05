# ✅ AWS Deployment Checklist

Use this checklist to ensure successful deployment to AWS.

## Pre-Deployment Checklist

### Code Preparation
- [ ] Code is committed to Git repository
- [ ] All dependencies are in `package.json`
- [ ] Build works locally: `npm run build`
- [ ] No console errors in browser
- [ ] Firebase configuration is correct
- [ ] `.gitignore` includes `build/` and `.env` files

### Testing
- [ ] Authentication works (sign up/sign in)
- [ ] DNA analysis runs successfully
- [ ] Results display correctly
- [ ] Export functions work
- [ ] File upload works (FASTA files)
- [ ] Admin dashboard accessible (if admin user)

## AWS Account Setup

- [ ] AWS account created
- [ ] AWS account has billing enabled (required)
- [ ] Have AWS access keys (for CLI deployment)
- [ ] Chosen deployment method (Amplify or S3)

## Deployment Method: AWS Amplify

- [ ] Repository pushed to GitHub/GitLab/Bitbucket
- [ ] `amplify.yml` file exists in project root
- [ ] AWS Amplify app created
- [ ] Repository connected to Amplify
- [ ] Build settings configured
- [ ] Build completed successfully
- [ ] App accessible at Amplify URL
- [ ] Tested authentication in production
- [ ] Tested DNA analysis in production
- [ ] Custom domain configured (optional)

## Deployment Method: S3 + CloudFront

### S3 Setup
- [ ] S3 bucket created
- [ ] Bucket name is globally unique
- [ ] Static website hosting enabled
- [ ] Index document set to `index.html`
- [ ] Error document set to `index.html`
- [ ] Bucket policy allows public read access
- [ ] Build folder uploaded to S3
- [ ] Website accessible via S3 URL

### CloudFront Setup (Optional but Recommended)
- [ ] CloudFront distribution created
- [ ] S3 bucket configured as origin
- [ ] Default root object: `index.html`
- [ ] Error pages configured (403 → 200 /index.html)
- [ ] Distribution deployed (10-15 minutes)
- [ ] HTTPS enabled automatically
- [ ] Custom domain configured (optional)

## Post-Deployment Verification

### Functionality Tests
- [ ] Homepage loads correctly
- [ ] Authentication page accessible
- [ ] Can sign up new users
- [ ] Can sign in existing users
- [ ] User dashboard loads
- [ ] Can analyze DNA sequence
- [ ] Results display correctly
- [ ] Export functions work
- [ ] File upload works
- [ ] Sequence tools work
- [ ] Admin dashboard accessible (if admin)

### Performance Tests
- [ ] Page load time acceptable (< 3 seconds)
- [ ] No console errors in browser
- [ ] Firebase operations work
- [ ] Real-time updates work

### Security Checks
- [ ] HTTPS enabled (if using CloudFront)
- [ ] Firebase rules configured correctly
- [ ] No sensitive data exposed in client code
- [ ] Environment variables used (if applicable)

## Custom Domain (Optional)

- [ ] Domain name purchased/available
- [ ] DNS records configured
- [ ] SSL certificate provisioned (automatic with Amplify/CloudFront)
- [ ] Domain verified and working
- [ ] Redirects configured (www to non-www or vice versa)

## Monitoring & Maintenance

- [ ] Set up AWS CloudWatch (optional)
- [ ] Configure billing alerts
- [ ] Bookmark AWS Console URLs
- [ ] Document deployment process
- [ ] Set up backup strategy (if needed)

## Troubleshooting

### Common Issues

**Build Fails:**
- Check `amplify.yml` syntax
- Verify all dependencies installed
- Check build logs in Amplify console

**App Not Loading:**
- Verify S3 bucket is public (if using S3 directly)
- Check CloudFront distribution status
- Verify `index.html` exists in root

**404 Errors on Routes:**
- Configure error page redirect
- Check React Router configuration
- Verify CloudFront error responses

**Firebase Not Working:**
- Check Firebase configuration
- Verify Firebase project settings
- Check browser console for CORS errors
- Ensure Firebase Auth is enabled

## Success Criteria

✅ App is accessible via URL
✅ All features work in production
✅ Authentication works
✅ No console errors
✅ Performance is acceptable
✅ HTTPS enabled (recommended)

---

**Once all items are checked, your deployment is complete! 🎉**


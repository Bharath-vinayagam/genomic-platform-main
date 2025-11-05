@echo off
REM Deployment script for S3 (Windows)

echo 🧬 Genomic Platform - S3 Deployment Script
echo ==========================================

REM Check if AWS CLI is installed
where aws >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ AWS CLI is not installed!
    echo Install it from: https://aws.amazon.com/cli/
    exit /b 1
)

REM Check if build folder exists
if not exist "build" (
    echo 📦 Building application...
    call npm run build
    
    if %ERRORLEVEL% NEQ 0 (
        echo ❌ Build failed!
        exit /b 1
    )
)

REM Get bucket name
set /p BUCKET_NAME="Enter S3 bucket name (or press Enter for default): "
if "%BUCKET_NAME%"=="" set BUCKET_NAME=genomic-platform

echo 🚀 Deploying to S3 bucket: %BUCKET_NAME%

REM Sync build folder to S3
aws s3 sync build\ s3://%BUCKET_NAME% --delete

if %ERRORLEVEL% EQU 0 (
    echo ✅ Deployment successful!
    echo 🌐 Your app is available at:
    echo    http://%BUCKET_NAME%.s3-website.us-east-1.amazonaws.com
    echo.
    echo 💡 Tip: Set up CloudFront for HTTPS and custom domain
) else (
    echo ❌ Deployment failed!
    exit /b 1
)


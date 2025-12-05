@echo off
echo ==========================================
echo Myntra Clone - Frontend Deployment Script
echo ==========================================

echo.
echo This script will help you deploy the frontend of your Myntra Clone to Vercel.
echo.

echo Checking if Vercel CLI is installed...
vercel --version >nul 2>&1
if %errorlevel% == 0 (
    echo ✓ Vercel CLI is already installed
) else (
    echo Installing Vercel CLI...
    npm install -g vercel
    if %errorlevel% == 0 (
        echo ✓ Vercel CLI installed successfully
    ) else (
        echo ✗ Failed to install Vercel CLI
        echo Please make sure you have Node.js and npm installed
        pause
        exit /b 1
    )
)

echo.
echo Deploying frontend to Vercel...
echo.

cd /d "c:\Users\logas\Documents\myntra\myntra\dist"

if exist "index.html" (
    echo ✓ Found built frontend files
) else (
    echo ✗ Frontend build not found
    echo Please run 'npx expo export --platform web' in the myntra directory first
    pause
    exit /b 1
)

echo Deploying to Vercel...
vercel

if %errorlevel% == 0 (
    echo.
    echo ==========================================
    echo FRONTEND DEPLOYMENT COMPLETE!
    echo ==========================================
    echo Your frontend has been deployed to Vercel.
    echo Check the URL provided above to access your live application.
    echo.
) else (
    echo.
    echo ✗ Deployment failed
    echo Please check the error message above
    echo.
)

pause
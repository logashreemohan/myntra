@echo off
echo ==========================================
echo Myntra Clone - Live Deployment Script
echo ==========================================

echo.
echo This script will help you deploy your Myntra Clone application to the internet.
echo Follow the steps below to get your application live:

echo.
echo STEP 1: Deploy Backend to Render
echo --------------------------------
echo 1. Go to https://render.com and create a free account
echo 2. Click "New" ^> "Web Service"
echo 3. Connect your GitHub repository (or upload the backend code manually)
echo 4. Configure these settings:
echo    - Name: myntra-backend
echo    - Root directory: backend
echo    - Runtime: Node
echo    - Build command: npm install
echo    - Start command: npm start
echo 5. Add these environment variables:
echo    - MONGO_URI: Your MongoDB connection string
echo    - PORT: 5000
echo 6. Click "Create Web Service"
echo 7. Wait 5-10 minutes for deployment to complete
echo 8. Note the URL (looks like https://myntra-backend-xxxx.onrender.com)

pause

echo.
echo STEP 2: Set up MongoDB Database
echo --------------------------------
echo 1. Go to https://cloud.mongodb.com and create a free account
echo 2. Create a new project and cluster (M0 Sandbox free tier)
echo 3. In "Network Access", click "Add IP Address" and add 0.0.0.0/0
echo 4. In "Database Access", create a new user:
echo    - Username: myntrauser
echo    - Password: Create a strong password
echo    - Permissions: Atlas Admin
echo 5. Click "Clusters" ^> "Connect" ^> "Connect your application"
echo 6. Copy the connection string

pause

echo.
echo STEP 3: Update Frontend Configuration
echo --------------------------------------
echo 1. Edit the file: myntra\.env
echo 2. Replace the URL with your new backend URL:
echo    EXPO_PUBLIC_API_URL=https://your-backend-url-here.onrender.com

echo.
echo Press any key after you've updated the .env file...
pause

echo.
echo STEP 4: Deploy Frontend to Vercel
echo ----------------------------------
echo 1. Install Vercel CLI (if not already installed):
echo    npm install -g vercel
echo.
echo 2. Deploy the frontend:
echo    cd myntra
echo    cd dist
echo    vercel
echo.
echo 3. Follow the prompts:
echo    - Create account or login
echo    - Project name: myntra-clone
echo    - Directory: ./
echo    - Deploy to production: Yes
echo.
echo 4. Note the URL provided by Vercel - this is your live application!

echo.
echo ==========================================
echo DEPLOYMENT COMPLETE!
echo ==========================================
echo Your Myntra Clone is now live on the internet!
echo.
echo For detailed instructions, refer to GO_LIVE_QUICK_START.md
echo.
pause
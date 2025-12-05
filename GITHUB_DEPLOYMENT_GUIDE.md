# GitHub Deployment Guide for Myntra Clone

This guide explains how to deploy your Myntra Clone application using GitHub-hosted services.

## Deployment Architecture

Since your application has both frontend and backend components, we'll use:

1. **Frontend**: GitHub Pages (static hosting)
2. **Backend**: Render (with GitHub integration)
3. **Database**: MongoDB Atlas

## Prerequisites

1. GitHub account (already set up)
2. Render account
3. MongoDB Atlas account

## Step 1: Enable GitHub Pages

1. Go to your repository settings on GitHub
2. Scroll down to "Pages" section
3. Under "Source", select:
   - Branch: main
   - Folder: /myntra/dist
4. Click "Save"
5. GitHub Pages will be available at: https://logashreemohan.github.io/myntra

## Step 2: Set Up MongoDB Atlas

1. Go to https://cloud.mongodb.com
2. Create a free account
3. Create a new project and cluster
4. In "Network Access", add IP address 0.0.0.0/0
5. In "Database Access", create a new user with read/write permissions
6. Get your connection string from "Clusters" → "Connect" → "Connect your application"

## Step 3: Deploy Backend to Render

1. Go to https://render.com
2. Create a free account
3. Click "New" → "Web Service"
4. Connect your GitHub repository
5. Configure settings:
   - Name: myntra-backend
   - Root directory: backend
   - Runtime: Node
   - Build command: npm install
   - Start command: npm start
6. Add environment variables:
   - MONGO_URI: Your MongoDB connection string
   - PORT: 5000
7. Click "Create Web Service"

## Step 4: Configure Frontend Environment

1. Get your backend URL from Render (will look like https://myntra-backend-xxxx.onrender.com)
2. Create a .env file in the myntra directory:
   ```
   EXPO_PUBLIC_API_URL=https://your-backend-url-here.onrender.com
   ```

## Step 5: Deploy Using GitHub Actions

The GitHub Actions workflows have been set up in `.github/workflows/`:

1. `deploy-frontend.yml` - Automatically builds and deploys frontend to GitHub Pages
2. `deploy-backend.yml` - Automatically deploys backend to Render

To trigger these workflows:
1. Commit and push your changes to the main branch
2. Go to the "Actions" tab in your GitHub repository
3. Watch the workflows run

## Manual Deployment Commands

If you prefer to deploy manually:

### Frontend:
```bash
cd myntra
npx expo export --platform web
```

Then commit and push the changes to trigger GitHub Pages deployment.

### Backend:
Set up Render to automatically deploy on GitHub pushes.

## Access Your Live Application

After deployment is complete:

1. Frontend: https://logashreemohan.github.io/myntra
2. Backend API: https://myntra-backend-xxxx.onrender.com

## GitHub Actions Secrets

For the backend deployment to work, you need to set up secrets in your GitHub repository:

1. Go to repository Settings → Secrets and variables → Actions
2. Add these secrets:
   - RENDER_SERVICE_ID: Your Render service ID
   - RENDER_API_KEY: Your Render API key

## Custom Domain (Optional)

To use a custom domain:

1. For GitHub Pages:
   - Add a CNAME file to the myntra/dist directory
   - Configure DNS with your domain provider

2. For Render:
   - In Render dashboard, go to your service settings
   - Navigate to "Custom Domains"
   - Add your domain and follow DNS instructions

## Monitoring and Updates

1. Check GitHub Actions for build status
2. Monitor Render dashboard for backend deployment status
3. Check MongoDB Atlas for database performance

## Troubleshooting

Common issues:

1. **Frontend not loading**:
   - Check that the .env file has the correct backend URL
   - Verify GitHub Pages is configured correctly

2. **Backend API errors**:
   - Check Render logs
   - Verify MongoDB connection string
   - Ensure environment variables are set

3. **Database connection issues**:
   - Check MongoDB Atlas network access settings
   - Verify database user credentials

Your Myntra Clone is now ready for GitHub deployment!
# Myntra Clone - Complete Deployment Guide

This guide provides step-by-step instructions to deploy your Myntra Clone application and make it accessible as a live website.

## Overview

Your application consists of:
1. **Backend**: Node.js/Express API with MongoDB
2. **Frontend**: React Native/Expo application (exported as web)

## Step 1: Deploy the Backend

Since the previously deployed backend may no longer be active, you'll need to deploy your own instance.

### Option A: Deploy to Render (Recommended)

1. **Prepare MongoDB Database**
   - Go to https://cloud.mongodb.com and sign up
   - Create a free cluster
   - Whitelist all IPs (0.0.0.0/0) for connection
   - Create a database user
   - Get your connection string (MONGO_URI)

2. **Deploy Backend to Render**
   - Go to https://render.com and sign up/sign in
   - Click "New" → "Web Service"
   - Connect your GitHub repository (or upload your code)
   - Configure settings:
     - Name: myntra-backend
     - Region: Choose the closest region
     - Branch: main (or your default branch)
     - Root directory: backend
     - Runtime: Node
     - Build command: `npm install`
     - Start command: `npm start`
   - Add environment variables:
     - Key: MONGO_URI, Value: your_mongodb_connection_string
     - Key: PORT, Value: 5000
   - Click "Create Web Service"

3. **Verify Deployment**
   - Wait for deployment to complete (5-10 minutes)
   - Note the URL provided by Render (e.g., https://myntra-backend-xyz1.onrender.com)

### Option B: Deploy to Railway

1. **Sign up at https://railway.app**
2. **Create a new project**
3. **Add MongoDB database** from templates
4. **Deploy your backend code**:
   - Add a new service
   - Connect your GitHub repo or upload code
   - Set root directory to `backend`
   - Add environment variables:
     - MONGO_URI: your MongoDB connection string
     - PORT: 5000

## Step 2: Update Frontend Configuration

1. **Update the API URL**
   - Edit [.env](file:///c%3A/Users/logas/Documents/myntra/myntra/.env) file in the `myntra` directory
   - Change the value to your new backend URL:
     ```
     EXPO_PUBLIC_API_URL=https://your-new-backend-url.onrender.com
     ```

## Step 3: Rebuild Frontend with New API URL

1. **Navigate to the frontend directory**
   ```bash
   cd c:\Users\logas\Documents\myntra\myntra
   ```

2. **Rebuild the web version**
   ```bash
   npx expo export --platform web
   ```

## Step 4: Deploy Frontend to Vercel

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   cd dist
   vercel
   ```

3. **Follow prompts**
   - Set up and deploy? Yes
   - Which scope? Select your account
   - Link to existing project? No
   - Project name: myntra-clone
   - In which directory is your code located? ./
   - Want to override settings? No

4. **Deploy to production**
   ```bash
   vercel --prod
   ```

## Alternative: Deploy Frontend to Netlify

1. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **Deploy**
   ```bash
   cd dist
   netlify deploy
   ```

3. **Follow prompts and deploy to production**
   ```bash
   netlify deploy --prod
   ```

## Testing Your Live Application

1. Visit your frontend URL provided by Vercel/Netlify
2. Test user registration and login
3. Browse products and categories
4. Add items to bag and wishlist
5. Place orders
6. Check theme switching functionality

## Updating Your Application

To make changes and redeploy:

1. **For Backend Changes**:
   - Push updates to your GitHub repository
   - Render/Railway will automatically redeploy

2. **For Frontend Changes**:
   - Make your changes
   - Re-export the web build:
     ```bash
     cd c:\Users\logas\Documents\myntra\myntra
     npx expo export --platform web
     ```
   - Redeploy to Vercel/Netlify:
     ```bash
     cd dist
     vercel --prod
     # or
     netlify deploy --prod
     ```

## Troubleshooting

1. **API Connection Issues**:
   - Verify your backend URL is correct in the [.env](file:///c%3A/Users/logas/Documents/myntra/myntra/.env) file
   - Check that your backend is running
   - Ensure CORS is properly configured (already done in server.js)

2. **Blank Pages**:
   - Ensure your hosting provider is configured for SPA routing
   - Vercel and Netlify handle this automatically

3. **Database Connection Issues**:
   - Verify your MONGO_URI environment variable
   - Check MongoDB IP whitelist settings

## Support Files

Refer to these documents for additional information:
- [DEPLOYMENT_CHECKLIST.md](file:///c%3A/Users/logas/Documents/myntra/DEPLOYMENT_CHECKLIST.md): Detailed checklist for deployment
- [HOSTING_GUIDE.md](file:///c%3A/Users/logas/Documents/myntra/HOSTING_GUIDE.md): Comprehensive hosting options
- [WEB_DEPLOYMENT_GUIDE.md](file:///c%3A/Users/logas/Documents/myntra/myntra/WEB_DEPLOYMENT_GUIDE.md): Specific instructions for web deployment

Your Myntra Clone application is now ready for deployment to production!
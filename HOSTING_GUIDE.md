# Hosting Guide for Myntra Clone

This guide explains how to deploy the Myntra Clone application to make it accessible as a live website.

## Architecture Overview

The application consists of:
1. **Backend**: Node.js/Express API server with MongoDB
2. **Frontend**: React Native/Expo mobile application (can be built for web)

## Deployment Options

### Option 1: Deploy Backend to Render (Free Tier)

1. **Create MongoDB Database**
   - Sign up for MongoDB Atlas: https://www.mongodb.com/cloud/atlas
   - Create a free cluster
   - Get your connection string (MONGO_URI)

2. **Deploy Backend to Render**
   - Go to https://render.com and sign up
   - Click "New" → "Web Service"
   - Connect your GitHub repository
   - Set the following:
     - Build command: `npm install`
     - Start command: `npm start`
     - Root directory: `/backend`
   - Add environment variables:
     - `MONGO_URI`: Your MongoDB connection string
     - `PORT`: 5000

3. **Update Frontend API URL**
   - The frontend is already configured to use `https://myntra-clone-xj36.onrender.com` as the default API URL
   - If you deploy to a different domain, update the `.env` file in the frontend directory

### Option 2: Deploy Frontend as Web App to Vercel

1. **Build the Web Version**
   ```bash
   cd myntra
   npx expo build:web
   ```

2. **Deploy to Vercel**
   - Sign up at https://vercel.com
   - Install Vercel CLI: `npm install -g vercel`
   - Run: `vercel` in the `myntra` directory
   - Follow the prompts to deploy

### Option 3: Deploy Both to Railway (Alternative Platform)

1. **Deploy Backend**
   - Sign up at https://railway.app
   - Create a new project
   - Add a MongoDB template
   - Add your backend code as a service
   - Set environment variables

2. **Deploy Frontend**
   - Create another service for the frontend
   - Set the output directory to `web-build`

## Current Deployment Status

The backend is already deployed and accessible at:
```
https://myntra-clone-xj36.onrender.com
```

API Endpoints:
- GET /category - Get all categories
- GET /product - Get all products
- POST /user/signup - User registration
- POST /user/login - User login
- And more (see DEPLOYMENT_CHECKLIST.md for full API)

## Custom Domain Setup

To use your own domain:

1. **For Backend (Render)**
   - In Render dashboard, go to your service settings
   - Navigate to "Custom Domains"
   - Add your domain and follow DNS instructions

2. **For Frontend (Vercel)**
   - In Vercel dashboard, go to your project settings
   - Navigate to "Domains"
   - Add your domain and follow DNS instructions

## Environment Variables

### Backend (.env in backend directory)
```
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

### Frontend (.env in myntra directory)
```
EXPO_PUBLIC_API_URL=https://your-backend-domain.com
```

## Monitoring and Maintenance

1. **Check Logs**
   - Render: Dashboard → Service → Logs
   - Vercel: Dashboard → Project → Functions

2. **Database Monitoring**
   - Use MongoDB Atlas dashboard for performance metrics

3. **Scaling**
   - Render: Free tier automatically sleeps after inactivity
   - Upgrade to paid plans for production usage

## Troubleshooting

Common issues:
1. **CORS errors**: Already configured in backend
2. **API connection failures**: Check environment variables
3. **Database connection**: Verify MONGO_URI in backend
4. **Build failures**: Check dependencies and build logs

For support, refer to DEPLOYMENT_CHECKLIST.md for detailed troubleshooting steps.
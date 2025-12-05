# Myntra Clone - Quick Demo Deployment

This guide will help you quickly deploy a working demo of your Myntra Clone application using free services.

## Option 1: Immediate Deployment (Using Existing Backend)

While we set up your permanent deployment, you can use a temporary solution:

1. **Use a temporary backend** (for testing only):
   - For immediate testing, we can use a placeholder API service
   - However, for full functionality, you'll need to deploy your own backend

## Option 2: Full Permanent Deployment

### Part 1: Deploy Your Own Backend

1. **Create a MongoDB Database**
   - Visit MongoDB Atlas: https://www.mongodb.com/cloud/atlas
   - Sign up for a free account
   - Create a new cluster (M0 free tier)
   - In "Network Access", add IP address 0.0.0.0/0 (temporary for testing)
   - In "Database Access", create a new user with read/write permissions
   - Click "Connect" and choose "Connect your application"
   - Copy the connection string

2. **Deploy Backend to Render**
   - Visit https://render.com and sign up
   - Click "New" → "Web Service"
   - If you have this code on GitHub:
     - Connect your GitHub account
     - Select your repository
   - If not, you can upload your code directly
   - Settings:
     - Name: myntra-backend
     - Region: Choose nearest
     - Branch: main
     - Root directory: backend
     - Runtime: Node
     - Build command: `npm install`
     - Start command: `npm start`
   - Environment variables:
     - MONGO_URI: (paste your MongoDB connection string, replacing <password>)
     - PORT: 5000
   - Click "Create Web Service"
   - Wait 5-10 minutes for deployment

### Part 2: Update Frontend Configuration

1. **Update API URL**
   - Edit [.env](file:///c%3A/Users/logas/Documents/myntra/myntra/.env) in the myntra directory
   - Replace with your new backend URL:
     ```
     EXPO_PUBLIC_API_URL=https://your-backend-on-render.onrender.com
     ```

### Part 3: Rebuild and Deploy Frontend

1. **Rebuild Frontend**
   ```bash
   cd c:\Users\logas\Documents\myntra\myntra
   npx expo export --platform web
   ```

2. **Deploy to Vercel**
   ```bash
   npm install -g vercel
   cd dist
   vercel
   ```
   
   Follow prompts:
   - Create account or login
   - Project name: myntra-clone
   - Directory: ./
   - Deploy to production: yes

### Part 4: Test Your Live Application

Visit your Vercel URL to see your live Myntra Clone application!

## Features Available in Your Live App

1. **User Authentication**
   - User registration
   - Login/logout functionality

2. **Product Browsing**
   - Category listings
   - Product details
   - Search functionality

3. **Shopping Features**
   - Add to bag
   - Wishlist management
   - Order placement

4. **User Profile**
   - Order history
   - Theme switching (light/dark mode)

## Next Steps

1. **Custom Domain**
   - In Vercel dashboard, add a custom domain
   - In Render dashboard, add a custom domain for backend

2. **Security Enhancements**
   - Restrict MongoDB IP access to only your backend service
   - Add SSL certificates (automatically provided by Render/Vercel)

3. **Monitoring**
   - Set up uptime monitoring
   - Configure error reporting

## Support

If you encounter any issues:

1. Check logs in Render dashboard for backend issues
2. Check logs in Vercel dashboard for frontend issues
3. Verify environment variables are correctly set
4. Ensure MongoDB connection string is properly formatted

Your Myntra Clone is now ready to be shared with the world!
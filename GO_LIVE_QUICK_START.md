# Myntra Clone - Go Live Quick Start

Get your Myntra Clone application online in 3 easy steps!

## Prerequisites

1. Free accounts at:
   - [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (database)
   - [Render](https://render.com) (backend hosting)
   - [Vercel](https://vercel.com) (frontend hosting)

## Step 1: Deploy Backend (API Server)

### 1.1 Set Up Database
1. Visit [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and create a free account
2. Create a new project and cluster (M0 Sandbox free tier)
3. In "Network Access", click "Add IP Address" and add `0.0.0.0/0` (allows connections from anywhere - temporary for setup)
4. In "Database Access", create a new user:
   - Username: `myntrauser`
   - Password: Create a strong password
   - Permissions: "Atlas Admin"
5. Click "Clusters" → "Connect" → "Connect your application"
6. Copy the connection string (looks like `mongodb+srv://myntrauser:<password>@cluster0.xxxxx.mongodb.net/myntra`)

### 1.2 Deploy to Render
1. Visit [Render](https://render.com) and create a free account
2. Click "New" → "Web Service"
3. Connect to your GitHub repository (or upload code manually)
4. Configure settings:
   - Name: `myntra-backend`
   - Root directory: `backend`
   - Runtime: Node
   - Build command: `npm install`
   - Start command: `npm start`
5. Add environment variables:
   - `MONGO_URI`: Paste your MongoDB connection string, replacing `<password>` with your actual password
   - `PORT`: `5000`
6. Click "Create Web Service"
7. Wait 5-10 minutes for deployment to complete
8. Note the URL (looks like `https://myntra-backend-xxxx.onrender.com`)

## Step 2: Update Frontend Configuration

1. Edit the [.env](file:///c%3A/Users/logas/Documents/myntra/myntra/.env) file in the `myntra` directory
2. Replace the URL with your new backend URL:
   ```
   EXPO_PUBLIC_API_URL=https://your-backend-url-here.onrender.com
   ```

## Step 3: Deploy Frontend (Web App)

### 3.1 Build Web Version
```bash
cd c:\Users\logas\Documents\myntra\myntra
npx expo export --platform web
```

### 3.2 Deploy to Vercel
1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```
2. Deploy:
   ```bash
   cd dist
   vercel
   ```
3. Follow prompts:
   - Create account or login
   - Project name: `myntra-clone`
   - Directory: `./`
   - Deploy to production: Yes

## You're Done! 🎉

Visit your Vercel URL to see your live Myntra Clone application!

## Common Issues & Fixes

1. **API Connection Errors**:
   - Double-check your backend URL in [.env](file:///c%3A/Users/logas/Documents/myntra/myntra/.env)
   - Ensure your backend is fully deployed (check Render dashboard)

2. **Blank Pages**:
   - This is normal for SPA routing - Vercel handles this automatically

3. **Database Connection Issues**:
   - Verify your MongoDB connection string
   - Ensure you replaced `<password>` with your actual password

## Next Steps (Optional)

1. **Add Custom Domains**:
   - In Vercel: Project Settings → Domains
   - In Render: Dashboard → Your Service → Settings → Custom Domains

2. **Improve Security**:
   - In MongoDB Atlas, restrict IP access to only your Render service IP

3. **Set Up Auto-Deployment**:
   - Both Render and Vercel can automatically deploy when you push to GitHub

Your Myntra Clone is now live on the internet!
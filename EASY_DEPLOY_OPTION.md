# Easy Deployment Option - Railway.app

If you want a simpler deployment process, you can use Railway.app which allows you to deploy both your frontend and backend in one place.

## Why Railway?

1. **Single Platform**: Deploy both frontend and backend in one place
2. **Easy Setup**: Simple GitHub integration
3. **Free Tier**: Generous free tier for small applications
4. **Automatic Builds**: Automatically builds and deploys when you push to GitHub

## Deployment Steps

### 1. Prepare Your Code
1. Create a GitHub repository with your code
2. Make sure your repository has the following structure:
   ```
   /                           <- Repository root
   ├── backend/                <- Backend code
   └── myntra/                 <- Frontend code
   ```

### 2. Deploy to Railway
1. Go to [Railway.app](https://railway.app) and create a free account
2. Click "New Project"
3. Select "Deploy from GitHub repo"
4. Connect your GitHub account and select your repository
5. Railway will automatically detect your project structure

### 3. Configure Services
Railway will create two services:
1. **Backend Service** (from the `backend` directory):
   - Set environment variables:
     - `MONGO_URI`: Your MongoDB connection string
     - `PORT`: 5000
   - Set root directory to `backend`

2. **Frontend Service** (from the `myntra` directory):
   - Set root directory to `myntra`
   - For web deployment, you'll need to configure the build settings:
     - Build command: `npx expo export --platform web`
     - Output directory: `dist`

### 4. Set Up MongoDB
1. In Railway, you can either:
   - Add a MongoDB template service, or
   - Use MongoDB Atlas (external database)

### 5. Update Environment Variables
1. Get your backend URL from Railway
2. Update the [.env](file:///c%3A/Users/logas/Documents/myntra/myntra/.env) file in your frontend:
   ```
   EXPO_PUBLIC_API_URL=https://your-backend-service-production.up.railway.app
   ```

### 6. Redeploy
After updating the environment variables, Railway will automatically redeploy your application.

## Benefits of Railway

- **Unified Dashboard**: Manage both frontend and backend from one place
- **Automatic SSL**: HTTPS is automatically configured
- **Easy Scaling**: Upgrade plans as your application grows
- **Built-in Monitoring**: View logs and metrics directly in the dashboard

## Next Steps

1. Create a GitHub repository with your code
2. Sign up for Railway.app
3. Deploy your application using the steps above
4. Update your frontend configuration with the backend URL
5. Your application will be live!

For more detailed instructions, refer to the [GO_LIVE_QUICK_START.md](file:///c%3A/Users/logas/Documents/myntra/GO_LIVE_QUICK_START.md) file.
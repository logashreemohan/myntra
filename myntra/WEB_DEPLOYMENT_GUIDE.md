# Deploying the Myntra Clone Web App

This guide explains how to deploy the exported web build to various hosting platforms.

## Prerequisites

1. You should have already run `npx expo export --platform web` which creates a `dist` folder
2. The `dist` folder contains all the static files needed for the web app

## Deployment Options

### Option 1: Vercel (Recommended)

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   cd dist
   vercel
   ```

3. **Follow the prompts**
   - Set up and deploy? Yes
   - Which scope? Select your account
   - Link to existing project? No (create new)
   - What's your project's name? myntra-clone
   - In which directory is your code located? ./
   - Want to override the settings? No

4. **Access your site**
   Vercel will provide a URL where your site is deployed

### Option 2: Netlify

1. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **Deploy**
   ```bash
   cd dist
   netlify deploy
   ```

3. **Follow the prompts**
   - Create & configure a new site? Yes
   - Team: Select your team
   - Site name: myntra-clone (or leave blank for auto-generated)
   - Publish directory: ./

4. **Deploy to production**
   ```bash
   netlify deploy --prod
   ```

### Option 3: Manual Deployment

You can manually upload the contents of the `dist` folder to any static hosting service:
- GitHub Pages
- Firebase Hosting
- AWS S3
- Google Cloud Storage
- Any other static file hosting service

## Configuration Notes

1. **API Endpoint**
   The app is configured to use `https://myntra-clone-xj36.onrender.com` as the backend API endpoint.
   This is set in the [.env](file:///c%3A/Users/logas/Documents/myntra/myntra/.env) file as `EXPO_PUBLIC_API_URL`.

2. **Routing**
   The app uses client-side routing. Make sure your hosting provider is configured to handle SPA routing by redirecting all requests to `index.html`.

   For Netlify, this is automatically handled.
   
   For Vercel, this is automatically handled.
   
   For other providers, you may need to add a redirect rule.

## Redeployment

To rebuild and redeploy after making changes:

1. Re-export the web build:
   ```bash
   cd ..
   npx expo export --platform web
   ```

2. Redeploy using your chosen method:
   ```bash
   cd dist
   vercel --prod
   # or
   netlify deploy --prod
   ```

## Troubleshooting

1. **Blank pages or 404 errors**
   - Ensure your hosting provider is configured for SPA routing
   - Check that all files were uploaded correctly

2. **API connection issues**
   - Verify the backend API is accessible
   - Check the `EXPO_PUBLIC_API_URL` environment variable

3. **Images not loading**
   - Check that all asset files were uploaded
   - Verify file permissions

For more detailed deployment instructions, refer to:
- Vercel documentation: https://vercel.com/docs
- Netlify documentation: https://docs.netlify.com/
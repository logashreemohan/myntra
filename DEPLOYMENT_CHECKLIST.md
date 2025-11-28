# Myntra Clone Deployment Checklist

## 1. Project Setup

### Backend Setup
1. Ensure MongoDB is installed and running
2. Create a `.env` file in the backend directory with the following variables:
   ```
   MONGO_URI=your_mongodb_connection_string
   PORT=5000
   ```
3. Install backend dependencies:
   ```bash
   cd backend
   npm install
   ```
4. Start the backend server:
   ```bash
   npm start
   # or for development with auto-restart:
   npm run dev
   ```

### Frontend Setup
1. Install frontend dependencies:
   ```bash
   cd myntra
   npm install
   ```
2. Start the Expo development server:
   ```bash
   npx expo start
   ```

## 2. Environment Variables

### Backend (.env file)
- `MONGO_URI`: MongoDB connection string
- `PORT`: Port for the backend server (default: 5000)

### Frontend
- The frontend uses hardcoded API URLs pointing to `https://myntra-clone-xj36.onrender.com`
- For local development, update API URLs in the frontend code to point to `http://localhost:5000`

## 3. Database Seeding

The project includes sample data in JSON files:
- `backend/product.json`: Sample products
- `backend/category.json`: Sample categories

To seed the database:
1. Create a seeding script or use a MongoDB GUI tool
2. Import the JSON data into your MongoDB collections

## 4. API Endpoints

### User Routes
- `POST /user/signup`: User registration
- `POST /user/login`: User login

### Category Routes
- `GET /category`: Get all categories with products

### Product Routes
- `GET /product`: Get all products
- `GET /product/:id`: Get a specific product by ID

### Bag Routes
- `POST /bag`: Add item to bag
- `GET /bag/:userid`: Get user's bag items
- `DELETE /bag/:itemid`: Remove item from bag

### Wishlist Routes
- `POST /wishlist`: Add item to wishlist
- `GET /wishlist/:userid`: Get user's wishlist items
- `DELETE /wishlist/:itemid`: Remove item from wishlist

### Order Routes
- `POST /order/create/:userId`: Create order from user's bag
- `GET /order/user/:userid`: Get user's orders

## 5. Deployment Steps

### Backend Deployment
1. Choose a hosting platform (e.g., Render, Heroku, AWS)
2. Set environment variables on the hosting platform
3. Deploy the backend code
4. Ensure MongoDB is accessible from the deployed backend

### Frontend Deployment
1. For web deployment:
   - Run `npx expo build:web` to create a production build
   - Deploy the build to a static hosting service (e.g., Netlify, Vercel)

2. For mobile deployment:
   - Configure app stores (Google Play, Apple App Store)
   - Run `npx expo build:android` or `npx expo build:ios`
   - Follow Expo's deployment guides

## 6. Testing

### Backend Testing
1. Test all API endpoints using tools like Postman or curl
2. Verify database connections and data retrieval
3. Test user authentication flows

### Frontend Testing
1. Test all navigation flows
2. Verify API integration on all screens
3. Test authentication flows (login, signup, logout)
4. Test theme switching functionality
5. Test recently viewed products feature

## 7. Common Issues and Solutions

### Backend Issues
- **MongoDB Connection**: Ensure `MONGO_URI` is correctly set
- **CORS Errors**: CORS is already configured in `server.js`
- **Port Conflicts**: Change the `PORT` environment variable

### Frontend Issues
- **API Connection**: Update API URLs in the frontend code for local development
- **Theme Issues**: Clear app data/cache if theme switching doesn't work
- **Authentication**: Ensure backend is running and accessible

## 8. Maintenance

### Regular Tasks
1. Monitor server logs for errors
2. Check database performance
3. Update dependencies regularly
4. Backup database periodically

### Updates
1. When updating the backend, ensure frontend API calls are still compatible
2. When updating the frontend, test on multiple devices and screen sizes
3. Update environment variables if needed

## 9. Scaling Considerations

### Backend
- Use a production MongoDB instance (e.g., MongoDB Atlas)
- Implement caching for frequently accessed data
- Use a load balancer for high traffic
- Implement rate limiting for API endpoints

### Frontend
- Optimize images and assets
- Implement lazy loading for lists and images
- Use code splitting for better performance
- Monitor app performance with tools like Expo Performance Monitor

## 10. Security Considerations

### Backend
- Use environment variables for sensitive data
- Implement proper authentication and authorization
- Sanitize user inputs
- Use HTTPS in production
- Regularly update dependencies

### Frontend
- Validate user inputs
- Sanitize data before displaying
- Use secure storage for sensitive user data
- Implement proper error handling
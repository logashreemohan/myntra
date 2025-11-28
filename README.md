# Myntra Clone - E-commerce Mobile Application

A full-featured e-commerce mobile application built with React Native and Expo, inspired by Myntra. This project includes a complete shopping experience with user authentication, product browsing, wishlist, shopping bag, and order management.

## Features

### User Authentication
- User registration and login
- Secure password storage with bcrypt
- Persistent user sessions

### Product Browsing
- Home screen with featured products and categories
- Category browsing with subcategories
- Product detail pages with image carousels
- Search functionality

### Shopping Features
- Wishlist management
- Shopping bag with quantity adjustment
- Recently viewed products tracking
- Product recommendations

### Order Management
- Checkout process with address and payment information
- Order history tracking
- Order status updates

### UI/UX Features
- Light and dark theme support
- Responsive design for all screen sizes
- Smooth animations and transitions
- Intuitive navigation

## Tech Stack

### Frontend
- **React Native** with **Expo**
- **TypeScript** for type safety
- **React Navigation** for routing
- **Axios** for API requests
- **AsyncStorage** for local data persistence
- **SecureStore** for sensitive data

### Backend
- **Node.js** with **Express**
- **MongoDB** with **Mongoose**
- **bcryptjs** for password hashing
- **CORS** for cross-origin resource sharing

## Project Structure

```
myntra-clone/
├── backend/
│   ├── models/          # MongoDB models
│   ├── routes/          # API routes
│   ├── server.js        # Express server
│   └── .env             # Environment variables
├── myntra/
│   ├── app/             # Screen components
│   │   ├── (auth)/      # Authentication screens
│   │   ├── (tabs)/      # Tab navigation screens
│   │   └── product/     # Product detail screens
│   ├── components/      # Reusable components
│   ├── context/         # React context providers
│   ├── hooks/           # Custom hooks
│   ├── utils/           # Utility functions
│   └── constants/       # Application constants
```

## Screens

1. **Home Screen** - Featured products, categories, and deals
2. **Category Screen** - Browse products by category
3. **Product Detail Screen** - Detailed product information
4. **Wishlist Screen** - Saved products
5. **Bag Screen** - Shopping cart with items
6. **Checkout Screen** - Order placement
7. **Orders Screen** - Order history
8. **Profile Screen** - User account management
9. **Login/Signup Screens** - Authentication

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB
- Expo CLI
- Android/iOS simulator or Expo Go app

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd myntra-clone
```

2. Install backend dependencies:
```bash
cd backend
npm install
```

3. Install frontend dependencies:
```bash
cd ../myntra
npm install
```

### Running the Application

1. Start the backend server:
```bash
cd backend
npm start
```

2. Start the frontend development server:
```bash
cd myntra
npx expo start
```

3. Scan the QR code with Expo Go app or run on simulator

## Environment Variables

Create a `.env` file in the backend directory:
```
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

## API Endpoints

### Authentication
- `POST /user/signup` - User registration
- `POST /user/login` - User login

### Products
- `GET /product` - Get all products
- `GET /product/:id` - Get product by ID

### Categories
- `GET /category` - Get all categories

### User Actions
- `POST /bag` - Add to bag
- `GET /bag/:userid` - Get user's bag
- `DELETE /bag/:itemid` - Remove from bag
- `POST /wishlist` - Add to wishlist
- `GET /wishlist/:userid` - Get user's wishlist
- `DELETE /wishlist/:itemid` - Remove from wishlist
- `POST /order/create/:userId` - Create order
- `GET /order/user/:userid` - Get user's orders

## Deployment

See [DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md) for detailed deployment instructions.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a pull request

## License

This project is licensed under the MIT License.

## Acknowledgments

- Inspired by Myntra's e-commerce platform
- Built with React Native and Expo
- UI components from Lucide React Native
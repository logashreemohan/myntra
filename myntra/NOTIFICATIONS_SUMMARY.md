# Push Notifications Implementation

This document describes the push notification system implemented for the Myntra Clone application.

## Features Implemented

### 1. Permission Management
- Users are prompted for notification permissions during login/signup
- Device tokens are registered with the backend
- Proper error handling for permission denials

### 2. Notification Types

#### Offer Notifications
- Alerts users about special offers and discounts
- Can be triggered manually or scheduled

#### Order Status Updates
- Notifies users when their order status changes
- Includes order ID and new status information

#### Cart Abandonment Notifications
- Sends reminders to users who leave items in their cart
- Triggered after 2 hours of inactivity
- Helps recover lost sales

### 3. App State Handling
- Proper handling of foreground, background, and killed app states
- Notification listeners for when notifications are received
- Response handlers for when users tap on notifications

### 4. Notification Scheduling
- Immediate notifications for real-time alerts
- Scheduled notifications with delays
- Notification cancellation capabilities

## Technical Implementation

### Services Created

1. **Notification Service** (`services/notificationService.ts`)
   - Initializes notification listeners
   - Provides functions for sending different notification types
   - Handles app state changes

2. **Cart Service** (`services/cartService.ts`)
   - Tracks cart activity timestamps
   - Checks for cart abandonment
   - Sends abandonment notifications

3. **Notification Trigger Service** (`services/notificationTriggerService.ts`)
   - Manages active user lists
   - Sets up periodic cart abandonment checks
   - Handles app state changes for cart tracking

### Integration Points

1. **Auth Context**
   - Registers users for notifications on login
   - Manages active user lists
   - Removes users on logout

2. **Cart Page**
   - Updates cart activity timestamps
   - Triggers notifications on cart modifications

3. **App Layout**
   - Initializes notification system on app start

### Backend Integration

1. **User Model**
   - Extended with `deviceTokens` array field
   - Stores multiple device tokens per user

2. **User Routes**
   - Added endpoint to save device tokens
   - Prevents duplicate token storage

## Usage Examples

### Sending an Offer Notification
```typescript
import { notifyUserOfOffer } from '@/services/notificationService';

// Send offer notification to user
await notifyUserOfOffer(
  userId, 
  "Flash Sale!", 
  "50% off on all summer wear for the next 24 hours!"
);
```

### Sending Order Status Update
```typescript
import { notifyOrderStatusUpdate } from '@/services/notificationService';

// Send order status update
await notifyOrderStatusUpdate(userId, orderId, "Shipped");
```

### Cart Abandonment Tracking
```typescript
import { updateCartActivity } from '@/services/cartService';

// Update cart activity when user interacts with cart
updateCartActivity(userId);
```

## Notification Flow

1. **User Registration**
   - User logs in or signs up
   - App requests notification permissions
   - Device token is generated and sent to backend
   - Token is stored in user's document

2. **Notification Triggering**
   - Events occur in the app (offers, order updates, cart abandonment)
   - App calls appropriate notification service function
   - Notification is sent to Expo's push notification service
   - Expo delivers notification to user's device

3. **Notification Handling**
   - Notification is received by device
   - User is alerted based on their notification settings
   - When user taps notification, app handles response

## Future Enhancements

1. **Backend Notification Service**
   - Move notification sending to backend
   - Send notifications to all user's devices
   - Better error handling and retry mechanisms

2. **Advanced Scheduling**
   - Recurring notifications
   - Location-based notifications
   - Personalized notification content

3. **Analytics**
   - Track notification open rates
   - Measure conversion from notifications
   - A/B test notification content

This implementation provides a solid foundation for push notifications in the Myntra Clone app without changing the existing code structure.
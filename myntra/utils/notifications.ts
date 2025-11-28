import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import Constants from 'expo-constants';
import axios from 'axios';

// Get API URL from environment variables or use default
const API_URL = process.env.EXPO_PUBLIC_API_URL || "http://localhost:5000";

// Configure notification handler
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

// Register for push notifications
export const registerForPushNotificationsAsync = async (userId?: string) => {
  let token;

  // Check if we're on web platform and handle accordingly
  if (typeof window !== 'undefined' && !Device.isDevice) {
    console.log('Running on web, push notifications may have limited functionality');
    // For web, we might not be able to get a real token, so we'll return early
    return null;
  }

  if (Device.isDevice) {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    if (finalStatus !== 'granted') {
      alert('Failed to get push token for push notification!');
      return;
    }
    token = (
      await Notifications.getExpoPushTokenAsync({
        projectId: Constants.expoConfig?.extra?.eas?.projectId,
      })
    ).data;
  } else {
    alert('Must use physical device for Push Notifications');
  }

  if (token && userId) {
    // Save token to backend
    try {
      await axios.post(`${API_URL}/user/save-token`, {
        userId,
        token,
      });
    } catch (error) {
      console.error('Error saving token:', error);
    }
  }

  return token;
};

// Schedule a notification
export const schedulePushNotification = async (title: string, body: string, delayInSeconds: number) => {
  return await Notifications.scheduleNotificationAsync({
    content: {
      title,
      body,
      sound: 'default',
    },
    trigger: delayInSeconds > 0 ? {
      seconds: delayInSeconds,
      repeats: false
    } as Notifications.NotificationTriggerInput : null,
  });
};

// Send immediate notification
export const sendImmediateNotification = async (title: string, body: string) => {
  return await Notifications.scheduleNotificationAsync({
    content: {
      title,
      body,
      sound: 'default',
    },
    trigger: null,
  });
};

// Handle notification response
export const handleNotificationResponse = (response: Notifications.NotificationResponse) => {
  console.log('Notification response:', response);
  // Handle notification tap here
};

// Send offer notification to user
export const sendOfferNotification = async (userId: string, offerTitle: string, offerDescription: string) => {
  try {
    // In a real implementation, you would fetch the user's device tokens from the backend
    // and send notifications to all of them
    await sendImmediateNotification(offerTitle, offerDescription);
  } catch (error) {
    console.error('Error sending offer notification:', error);
  }
};

// Send order status update notification
export const sendOrderStatusNotification = async (userId: string, orderId: string, status: string) => {
  try {
    const title = 'Order Status Update';
    const body = `Your order #${orderId} is now ${status}`;
    await sendImmediateNotification(title, body);
  } catch (error) {
    console.error('Error sending order status notification:', error);
  }
};

// Send cart abandonment notification
export const sendCartAbandonmentNotification = async (userId: string, timeSinceLastActivity: number) => {
  try {
    // Only send if cart has been abandoned for more than 2 hours
    if (timeSinceLastActivity > 2 * 60 * 60 * 1000) {
      const title = 'Complete Your Purchase';
      const body = 'You left items in your cart. Complete your purchase now!';
      await sendImmediateNotification(title, body);
    }
  } catch (error) {
    console.error('Error sending cart abandonment notification:', error);
  }
};

// Handle app state changes for notifications
export const setupNotificationListeners = () => {
  // Handle notifications when app is in foreground
  const foregroundSubscription = Notifications.addNotificationReceivedListener(notification => {
    console.log('Notification received in foreground:', notification);
  });

  // Handle notification responses (when user taps on notification)
  const responseSubscription = Notifications.addNotificationResponseReceivedListener(response => {
    console.log('Notification response received:', response);
    handleNotificationResponse(response);
  });

  return () => {
    foregroundSubscription.remove();
    responseSubscription.remove();
  };
};

// Get all notifications
export const getAllNotifications = async () => {
  return await Notifications.getAllScheduledNotificationsAsync();
};

// Cancel notification
export const cancelNotification = async (notificationId: string) => {
  return await Notifications.cancelScheduledNotificationAsync(notificationId);
};

// Cancel all notifications
export const cancelAllNotifications = async () => {
  return await Notifications.cancelAllScheduledNotificationsAsync();
};

export default {
  registerForPushNotificationsAsync,
  schedulePushNotification,
  sendImmediateNotification,
  handleNotificationResponse,
  sendOfferNotification,
  sendOrderStatusNotification,
  sendCartAbandonmentNotification,
  setupNotificationListeners,
  getAllNotifications,
  cancelNotification,
  cancelAllNotifications,
};
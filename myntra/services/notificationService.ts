import * as Notifications from 'expo-notifications';
import { sendOfferNotification, sendOrderStatusNotification, sendCartAbandonmentNotification, setupNotificationListeners } from '@/utils/notifications';

// Setup notification listeners when app starts
export const initializeNotifications = () => {
  setupNotificationListeners();
};

// Send offer notification to user
export const notifyUserOfOffer = async (userId: string, offerTitle: string, offerDescription: string) => {
  try {
    await sendOfferNotification(userId, offerTitle, offerDescription);
    console.log('Offer notification sent successfully');
  } catch (error) {
    console.error('Error sending offer notification:', error);
  }
};

// Send order status update notification
export const notifyOrderStatusUpdate = async (userId: string, orderId: string, status: string) => {
  try {
    await sendOrderStatusNotification(userId, orderId, status);
    console.log('Order status notification sent successfully');
  } catch (error) {
    console.error('Error sending order status notification:', error);
  }
};

// Send cart abandonment notification
export const notifyCartAbandonment = async (userId: string, timeSinceLastActivity: number) => {
  try {
    await sendCartAbandonmentNotification(userId, timeSinceLastActivity);
    console.log('Cart abandonment notification sent successfully');
  } catch (error) {
    console.error('Error sending cart abandonment notification:', error);
  }
};

// Handle app state changes for notifications
export const handleAppStateChange = (nextAppState: string) => {
  if (nextAppState === 'background') {
    console.log('App is in background');
    // Could trigger background tasks here
  } else if (nextAppState === 'active') {
    console.log('App is in foreground');
    // Could refresh data when app becomes active
  }
};

export default {
  initializeNotifications,
  notifyUserOfOffer,
  notifyOrderStatusUpdate,
  notifyCartAbandonment,
  handleAppStateChange,
};
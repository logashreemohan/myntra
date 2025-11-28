import * as Notifications from 'expo-notifications';
import { checkAllUsersForCartAbandonment } from '@/services/cartService';

// Store active user IDs (in a real app, this would come from your backend)
const activeUsers: string[] = [];

// Add user to active users list
export const addUserToActiveList = (userId: string) => {
  if (!activeUsers.includes(userId)) {
    activeUsers.push(userId);
  }
};

// Remove user from active users list
export const removeUserFromActiveList = (userId: string) => {
  const index = activeUsers.indexOf(userId);
  if (index > -1) {
    activeUsers.splice(index, 1);
  }
};

// Check all active users for cart abandonment
export const checkAllActiveUsersForCartAbandonment = async () => {
  await checkAllUsersForCartAbandonment(activeUsers);
};

// Set up periodic cart abandonment checks
export const setupCartAbandonmentChecks = () => {
  // Check for cart abandonment every hour
  const intervalId = setInterval(() => {
    checkAllActiveUsersForCartAbandonment();
  }, 60 * 60 * 1000); // 1 hour
  
  return () => clearInterval(intervalId);
};

// Handle app state changes for cart tracking
export const handleAppStateChangeForCart = (nextAppState: string) => {
  if (nextAppState === 'background') {
    console.log('App is in background, checking for cart abandonment');
    // Check for cart abandonment when app goes to background
    checkAllActiveUsersForCartAbandonment();
  }
};

export default {
  addUserToActiveList,
  removeUserFromActiveList,
  checkAllActiveUsersForCartAbandonment,
  setupCartAbandonmentChecks,
  handleAppStateChangeForCart,
};
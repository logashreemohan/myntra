import { notifyCartAbandonment } from '@/services/notificationService';

// Store cart activity in memory (in a real app, this would be stored in a database)
const cartActivity: Record<string, number> = {};

// Update cart activity timestamp for a user
export const updateCartActivity = (userId: string) => {
  cartActivity[userId] = Date.now();
};

// Check for cart abandonment and send notifications
export const checkCartAbandonment = async (userId: string) => {
  const lastActivity = cartActivity[userId];
  if (lastActivity) {
    const timeSinceLastActivity = Date.now() - lastActivity;
    // Send notification if cart has been abandoned for more than 2 hours
    if (timeSinceLastActivity > 2 * 60 * 60 * 1000) {
      await notifyCartAbandonment(userId, timeSinceLastActivity);
    }
  }
};

// Remove user from cart activity tracking (when they complete purchase or clear cart)
export const clearCartActivity = (userId: string) => {
  delete cartActivity[userId];
};

// Check all users for cart abandonment (this would be called periodically)
export const checkAllUsersForCartAbandonment = async (userIds: string[]) => {
  for (const userId of userIds) {
    await checkCartAbandonment(userId);
  }
};

export default {
  updateCartActivity,
  checkCartAbandonment,
  clearCartActivity,
  checkAllUsersForCartAbandonment,
};
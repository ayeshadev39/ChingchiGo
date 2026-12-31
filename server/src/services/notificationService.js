export const createNotification = (userId, message, type = 'info') => {
  return {
    userId,
    message,
    type,
    timestamp: new Date().toISOString(),
  };
};

export const formatNotification = (notification) => {
  return `[${notification.type.toUpperCase()}] ${notification.message}`;
};
import admin from 'firebase-admin';

// Check if Firebase is configured
const isConfigured = process.env.FIREBASE_PROJECT_ID && process.env.FIREBASE_PRIVATE_KEY && process.env.FIREBASE_CLIENT_EMAIL;

// Initialize Firebase Admin SDK
let firebaseApp;

if (isConfigured) {
  try {
    firebaseApp = admin.initializeApp({
      credential: admin.credential.cert({
        projectId: process.env.FIREBASE_PROJECT_ID,
        privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL
      })
    });
    console.log('✅ Firebase push notification service configured');
  } catch (error) {
    console.error('⚠️ Firebase Admin initialization error:', error.message);
  }
} else {
  console.warn('⚠️ Firebase not configured - Push notifications disabled');
}

// Send push notification to a single device
export const sendPushNotification = async (fcmToken, title, body, data = {}) => {
  if (!isConfigured || !firebaseApp) {
    console.log('⚠️ Push notification not sent (Firebase not configured):', title);
    return null;
  }

  try {
    if (!fcmToken) {
      console.log('No FCM token provided');
      return null;
    }

    const message = {
      notification: {
        title: title,
        body: body
      },
      data: data,
      token: fcmToken
    };

    const response = await admin.messaging().send(message);
    console.log('✅ Push notification sent:', response);
    return response;
  } catch (error) {
    console.error('Push notification error:', error.message);
    return null;
  }
};

// Send push notification to multiple devices
export const sendPushNotificationMultiple = async (fcmTokens, title, body, data = {}) => {
  if (!isConfigured || !firebaseApp) {
    console.log('⚠️ Push notifications not sent (Firebase not configured):', title);
    return null;
  }

  try {
    if (!fcmTokens || fcmTokens.length === 0) {
      console.log('No FCM tokens provided');
      return null;
    }

    const message = {
      notification: {
        title: title,
        body: body
      },
      data: data,
      tokens: fcmTokens
    };

    const response = await admin.messaging().sendMulticast(message);
    console.log(`✅ Push notifications sent: ${response.successCount}/${fcmTokens.length}`);
    return response;
  } catch (error) {
    console.error('Multiple push notification error:', error);
    throw error;
  }
};

// Send order confirmation push notification
export const sendOrderConfirmationPush = async (fcmToken, orderId, totalAmount) => {
  return await sendPushNotification(
    fcmToken,
    '🍕 Order Confirmed!',
    `Your order #${orderId} for ₹${totalAmount} has been confirmed. We're preparing your food!`,
    {
      type: 'order_confirmation',
      orderId: orderId.toString()
    }
  );
};

// Send order status update push notification
export const sendOrderStatusPush = async (fcmToken, orderId, status) => {
  const statusMessages = {
    confirmed: '✅ Order confirmed and being prepared!',
    preparing: '👨‍🍳 Your food is being prepared!',
    out_for_delivery: '🚚 Your order is out for delivery!',
    delivered: '🎉 Your order has been delivered!',
    cancelled: '❌ Your order has been cancelled.'
  };

  return await sendPushNotification(
    fcmToken,
    `Order #${orderId} Update`,
    statusMessages[status] || 'Order status updated',
    {
      type: 'order_status',
      orderId: orderId.toString(),
      status: status
    }
  );
};

// Send promotional push notification
export const sendPromotionalPush = async (fcmTokens, title, message, data = {}) => {
  return await sendPushNotificationMultiple(fcmTokens, title, message, {
    type: 'promotional',
    ...data
  });
};

export default admin;

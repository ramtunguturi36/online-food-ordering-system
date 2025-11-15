import twilio from 'twilio';

// Initialize Twilio client only if credentials are provided
let client = null;
const isConfigured = process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN && process.env.TWILIO_PHONE_NUMBER;

if (isConfigured) {
  try {
    client = twilio(
      process.env.TWILIO_ACCOUNT_SID,
      process.env.TWILIO_AUTH_TOKEN
    );
    console.log('✅ Twilio SMS service configured');
  } catch (error) {
    console.warn('⚠️ Twilio configuration error:', error.message);
  }
} else {
  console.warn('⚠️ Twilio not configured - SMS notifications disabled');
}

// Send SMS function
export const sendSMS = async (to, message) => {
  if (!isConfigured || !client) {
    console.log('⚠️ SMS not sent (Twilio not configured):', message.substring(0, 50));
    return null;
  }

  try {
    const result = await client.messages.create({
      body: message,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: to
    });

    console.log('✅ SMS sent:', result.sid);
    return result;
  } catch (error) {
    console.error('SMS sending error:', error);
    return null;
  }
};

// Send order confirmation SMS
export const sendOrderConfirmationSMS = async (phone, orderId, totalAmount) => {
  const message = `🍕 Order Confirmed!\n\nOrder ID: #${orderId}\nTotal: ₹${totalAmount}\n\nYour delicious food will be delivered in 30-45 minutes. Thank you for ordering!`;
  
  return await sendSMS(phone, message);
};

// Send order status update SMS
export const sendOrderStatusSMS = async (phone, orderId, status) => {
  const statusMessages = {
    confirmed: '✅ Your order has been confirmed and is being prepared!',
    preparing: '👨‍🍳 Your food is being prepared with love!',
    out_for_delivery: '🚚 Your order is out for delivery!',
    delivered: '🎉 Your order has been delivered! Enjoy your meal!',
    cancelled: '❌ Your order has been cancelled.'
  };

  const message = `Order #${orderId}\n\n${statusMessages[status]}`;
  
  return await sendSMS(phone, message);
};

// Send OTP
export const sendOTP = async (phone, otp) => {
  const message = `Your OTP for verification is: ${otp}\n\nThis OTP will expire in 10 minutes.\n\nDo not share this OTP with anyone.`;
  
  return await sendSMS(phone, message);
};

export default client;

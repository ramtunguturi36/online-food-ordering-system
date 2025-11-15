import Razorpay from 'razorpay';
import crypto from 'crypto';

// Check if Razorpay is configured
const isConfigured = process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET;

let razorpayInstance = null;

if (isConfigured) {
  // Initialize Razorpay instance
  razorpayInstance = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
  });
  console.log('✅ Razorpay payment service configured');
} else {
  console.warn('⚠️ Razorpay not configured - Online payments disabled (COD only)');
}

export { razorpayInstance };

// Create Razorpay order
export const createRazorpayOrder = async (amount, currency = 'INR') => {
  if (!isConfigured || !razorpayInstance) {
    throw new Error('Razorpay not configured. Please use Cash on Delivery.');
  }

  try {
    const options = {
      amount: amount * 100, // Convert to paise
      currency: currency,
      receipt: `receipt_${Date.now()}`,
      payment_capture: 1
    };

    const order = await razorpayInstance.orders.create(options);
    return order;
  } catch (error) {
    console.error('Razorpay order creation error:', error);
    throw new Error('Failed to create payment order');
  }
};

// Verify Razorpay payment signature
export const verifyRazorpaySignature = (orderId, paymentId, signature) => {
  if (!isConfigured) {
    return false;
  }

  try {
    const generatedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(`${orderId}|${paymentId}`)
      .digest('hex');

    return generatedSignature === signature;
  } catch (error) {
    console.error('Signature verification error:', error);
    return false;
  }
};

// Fetch payment details
export const fetchPaymentDetails = async (paymentId) => {
  if (!isConfigured || !razorpayInstance) {
    throw new Error('Razorpay not configured');
  }

  try {
    const payment = await razorpayInstance.payments.fetch(paymentId);
    return payment;
  } catch (error) {
    console.error('Payment fetch error:', error);
    throw error;
  }
};

// Initiate refund
export const initiateRefund = async (paymentId, amount) => {
  if (!isConfigured || !razorpayInstance) {
    throw new Error('Razorpay not configured');
  }

  try {
    const refund = await razorpayInstance.payments.refund(paymentId, {
      amount: amount * 100, // Convert to paise
      speed: 'normal'
    });
    return refund;
  } catch (error) {
    console.error('Refund initiation error:', error);
    throw error;
  }
};

import nodemailer from 'nodemailer';

// Check if email is configured
const isConfigured = process.env.EMAIL_HOST && process.env.EMAIL_USER && process.env.EMAIL_PASSWORD;

let transporter = null;

if (isConfigured) {
  // Create email transporter
  transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT || 587,
    secure: false, // true for 465, false for other ports
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD
    }
  });

  // Verify transporter connection
  transporter.verify((error, success) => {
    if (error) {
      console.error('⚠️ Email transporter error:', error.message);
    } else {
      console.log('✅ Email service configured');
    }
  });
} else {
  console.warn('⚠️ Email not configured - Email notifications disabled');
}

// Send email function
export const sendEmail = async (options) => {
  if (!isConfigured || !transporter) {
    console.log('⚠️ Email not sent (Email not configured):', options.subject);
    return null;
  }

  try {
    const mailOptions = {
      from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
      to: options.email,
      subject: options.subject,
      html: options.html || options.message
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('✅ Email sent:', info.messageId);
    return info;
  } catch (error) {
    console.error('Email sending error:', error.message);
    return null;
  }
};

// Order confirmation email template
export const sendOrderConfirmation = async (user, order) => {
  const itemsList = order.items.map(item => 
    `<li>${item.name} x ${item.quantity} - ₹${item.price * item.quantity}</li>`
  ).join('');

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: #f97316; color: white; padding: 20px; text-align: center; }
        .content { padding: 20px; background: #f9f9f9; }
        .order-details { background: white; padding: 15px; margin: 15px 0; border-radius: 5px; }
        .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
        ul { list-style: none; padding: 0; }
        li { padding: 5px 0; }
        .total { font-size: 18px; font-weight: bold; color: #f97316; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🍕 Order Confirmed!</h1>
        </div>
        <div class="content">
          <p>Hi ${user.name},</p>
          <p>Thank you for your order! We're preparing your delicious food.</p>
          
          <div class="order-details">
            <h3>Order Details</h3>
            <p><strong>Order ID:</strong> #${order._id}</p>
            <p><strong>Order Date:</strong> ${new Date(order.createdAt).toLocaleString()}</p>
            
            <h4>Items:</h4>
            <ul>${itemsList}</ul>
            
            <p class="total">Total Amount: ₹${order.totalAmount}</p>
            
            <h4>Delivery Address:</h4>
            <p>
              ${order.deliveryAddress.street}<br>
              ${order.deliveryAddress.city}, ${order.deliveryAddress.state}<br>
              ${order.deliveryAddress.zipCode}, ${order.deliveryAddress.country}
            </p>
            
            <p><strong>Status:</strong> ${order.status.toUpperCase()}</p>
          </div>
          
          <p>You will receive updates about your order via email and SMS.</p>
          <p>Estimated delivery time: 30-45 minutes</p>
        </div>
        <div class="footer">
          <p>Thank you for choosing our service!</p>
          <p>&copy; ${new Date().getFullYear()} Online Food Ordering System</p>
        </div>
      </div>
    </body>
    </html>
  `;

  await sendEmail({
    email: user.email,
    subject: `Order Confirmation - #${order._id}`,
    html
  });
};

// Order status update email
export const sendOrderStatusUpdate = async (user, order, newStatus) => {
  const statusMessages = {
    confirmed: 'Your order has been confirmed and is being prepared! 👨‍🍳',
    preparing: 'Your delicious food is being prepared with love! 🍳',
    out_for_delivery: 'Your order is out for delivery! 🚚',
    delivered: 'Your order has been delivered! Enjoy your meal! 🎉',
    cancelled: 'Your order has been cancelled. ❌'
  };

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: #f97316; color: white; padding: 20px; text-align: center; }
        .content { padding: 20px; background: #f9f9f9; }
        .status-box { background: white; padding: 20px; margin: 15px 0; border-radius: 5px; text-align: center; }
        .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>📦 Order Update</h1>
        </div>
        <div class="content">
          <p>Hi ${user.name},</p>
          
          <div class="status-box">
            <h2>${statusMessages[newStatus]}</h2>
            <p><strong>Order ID:</strong> #${order._id}</p>
            <p><strong>New Status:</strong> ${newStatus.toUpperCase().replace(/_/g, ' ')}</p>
          </div>
          
          <p>Thank you for your patience!</p>
        </div>
        <div class="footer">
          <p>&copy; ${new Date().getFullYear()} Online Food Ordering System</p>
        </div>
      </div>
    </body>
    </html>
  `;

  await sendEmail({
    email: user.email,
    subject: `Order Update - #${order._id}`,
    html
  });
};

// Password reset email
export const sendPasswordResetEmail = async (user, resetUrl) => {
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: #f97316; color: white; padding: 20px; text-align: center; }
        .content { padding: 20px; background: #f9f9f9; }
        .button { display: inline-block; padding: 12px 30px; background: #f97316; color: white; text-decoration: none; border-radius: 5px; margin: 20px 0; }
        .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🔐 Password Reset Request</h1>
        </div>
        <div class="content">
          <p>Hi ${user.name},</p>
          <p>You requested to reset your password. Click the button below to reset it:</p>
          <p style="text-align: center;">
            <a href="${resetUrl}" class="button">Reset Password</a>
          </p>
          <p>This link will expire in 10 minutes.</p>
          <p>If you didn't request this, please ignore this email.</p>
        </div>
        <div class="footer">
          <p>&copy; ${new Date().getFullYear()} Online Food Ordering System</p>
        </div>
      </div>
    </body>
    </html>
  `;

  await sendEmail({
    email: user.email,
    subject: 'Password Reset Request',
    html
  });
};

export default transporter;

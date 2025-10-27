// Email notification service using EmailJS

const EMAILJS_CONFIG = {
  serviceId: 'service_your_id', // Replace with your EmailJS service ID
  templateId: 'template_your_id', // Replace with your EmailJS template ID
  publicKey: 'your_public_key' // Replace with your EmailJS public key
};

// Initialize EmailJS (add this script to index.html: https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js)
const initEmailJS = () => {
  if (window.emailjs) {
    window.emailjs.init(EMAILJS_CONFIG.publicKey);
  }
};

export const sendOTPEmail = async (email, otp, type = 'verification') => {
  try {
    initEmailJS();
    
    const subjects = {
      verification: 'Email Verification - OTP Code',
      reset: 'Password Reset - OTP Code'
    };
    
    const messages = {
      verification: `🔐 Your Email Verification Code\n\nYour OTP: ${otp}\n\nThis code will expire in 10 minutes.\nDo not share this code with anyone.`,
      reset: `🔑 Password Reset Code\n\nYour OTP: ${otp}\n\nThis code will expire in 10 minutes.\nUse this code to reset your password.`
    };
    
    const templateParams = {
      to_email: email,
      subject: subjects[type],
      message: messages[type],
      otp_code: otp
    };

    if (window.emailjs) {
      await window.emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        templateParams
      );
      console.log(`${type} OTP email sent successfully`);
    } else {
      console.log('EmailJS not loaded, OTP simulation:', templateParams);
    }
  } catch (error) {
    console.error(`Failed to send ${type} OTP email:`, error);
    throw error;
  }
};

export const sendRegistrationEmail = async (userData) => {
  try {
    initEmailJS();
    
    const templateParams = {
      to_email: 'code2siddhi1@gmail.com',
      subject: 'New User Registration!',
      user_name: userData.name,
      user_email: userData.email,
      registration_time: new Date().toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      }),
      message: `📩 New User Registration!\nName: ${userData.name}\nEmail: ${userData.email}\nRegistered On: ${new Date().toLocaleString()}`
    };

    if (window.emailjs) {
      await window.emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        templateParams
      );
      console.log('Admin registration notification sent successfully');
    } else {
      console.log('EmailJS not loaded, admin notification simulation:', templateParams);
    }
  } catch (error) {
    console.error('Failed to send admin registration notification:', error);
  }
};

export const sendLoginEmail = async (userEmail) => {
  try {
    initEmailJS();
    
    const templateParams = {
      to_email: 'code2siddhi1@gmail.com',
      subject: 'Login Notification',
      user_email: userEmail,
      login_time: new Date().toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      }),
      message: `✅ Login Notification\nEmail: ${userEmail}\nLogged in at: ${new Date().toLocaleString()}`
    };

    if (window.emailjs) {
      await window.emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        templateParams
      );
      console.log('Login email sent successfully');
    } else {
      console.log('EmailJS not loaded, email simulation:', templateParams);
    }
  } catch (error) {
    console.error('Failed to send login email:', error);
  }
};
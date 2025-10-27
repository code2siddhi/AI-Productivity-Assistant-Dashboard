// OTP generation and verification utilities

export const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

export const storeOTP = (email, otp) => {
  const otpData = {
    otp,
    timestamp: Date.now(),
    expires: Date.now() + 10 * 60 * 1000 // 10 minutes
  };
  localStorage.setItem(`otp_${email}`, JSON.stringify(otpData));
};

export const verifyOTP = (email, inputOTP) => {
  const storedData = localStorage.getItem(`otp_${email}`);
  if (!storedData) {
    return { success: false, error: 'No OTP found. Please request a new one.' };
  }

  const { otp, expires } = JSON.parse(storedData);
  
  if (Date.now() > expires) {
    localStorage.removeItem(`otp_${email}`);
    return { success: false, error: 'OTP has expired. Please request a new one.' };
  }

  if (otp !== inputOTP) {
    return { success: false, error: 'Invalid OTP. Please try again.' };
  }

  localStorage.removeItem(`otp_${email}`);
  return { success: true };
};

export const clearOTP = (email) => {
  localStorage.removeItem(`otp_${email}`);
};
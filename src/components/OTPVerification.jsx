import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Shield, RefreshCw, CheckCircle, AlertCircle } from 'lucide-react';
import { verifyOTP, generateOTP, storeOTP } from '../utils/otpService';
import { sendOTPEmail } from '../utils/emailService';

function OTPVerification({ email, onVerify, onCancel, type = 'verification' }) {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          setMessage({ type: 'error', text: 'OTP has expired. Please request a new one.' });
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleOtpChange = (index, value) => {
    if (value.length > 1) return;
    
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      if (prevInput) prevInput.focus();
    }
  };

  const handleVerify = async () => {
    const otpString = otp.join('');
    if (otpString.length !== 6) {
      setMessage({ type: 'error', text: 'Please enter the complete 6-digit OTP.' });
      return;
    }

    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const result = verifyOTP(email, otpString);
      if (result.success) {
        setMessage({ type: 'success', text: 'OTP verified successfully!' });
        setTimeout(() => onVerify(), 1000);
      } else {
        setMessage({ type: 'error', text: result.error });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Verification failed. Please try again.' });
    }
    
    setLoading(false);
  };

  const handleResend = async () => {
    setResending(true);
    setMessage({ type: '', text: '' });

    try {
      const newOtp = generateOTP();
      storeOTP(email, newOtp);
      await sendOTPEmail(email, newOtp, type);
      
      setMessage({ type: 'success', text: 'New OTP sent to your email!' });
      setTimeLeft(600);
      setOtp(['', '', '', '', '', '']);
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to resend OTP. Please try again.' });
    }
    
    setResending(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 w-full max-w-md mx-auto"
    >
      <div className="text-center mb-8">
        <div className="flex items-center justify-center mb-4">
          <Shield className="h-12 w-12 text-blue-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          {type === 'verification' ? 'Verify Your Email' : 'Reset Password'}
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Enter the 6-digit code sent to
        </p>
        <p className="text-blue-600 dark:text-blue-400 font-medium">{email}</p>
      </div>

      {message.text && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`p-3 rounded-lg flex items-center space-x-2 mb-6 ${
            message.type === 'error' 
              ? 'bg-red-50 dark:bg-red-900 text-red-700 dark:text-red-200' 
              : 'bg-green-50 dark:bg-green-900 text-green-700 dark:text-green-200'
          }`}
        >
          {message.type === 'error' ? (
            <AlertCircle className="h-4 w-4" />
          ) : (
            <CheckCircle className="h-4 w-4" />
          )}
          <span className="text-sm">{message.text}</span>
        </motion.div>
      )}

      <div className="space-y-6">
        <div className="flex justify-center space-x-3">
          {otp.map((digit, index) => (
            <input
              key={index}
              id={`otp-${index}`}
              type="text"
              maxLength="1"
              value={digit}
              onChange={(e) => handleOtpChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              className="w-12 h-12 text-center text-xl font-bold border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          ))}
        </div>

        <div className="text-center">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Time remaining: <span className="font-mono text-blue-600 dark:text-blue-400">{formatTime(timeLeft)}</span>
          </p>
        </div>

        <button
          onClick={handleVerify}
          disabled={loading || otp.join('').length !== 6}
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium flex items-center justify-center"
        >
          {loading ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Verifying...
            </>
          ) : (
            'Verify OTP'
          )}
        </button>

        <div className="flex items-center justify-between">
          <button
            onClick={handleResend}
            disabled={resending || timeLeft > 540} // Allow resend after 1 minute
            className="flex items-center text-blue-600 hover:text-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm"
          >
            <RefreshCw className={`h-4 w-4 mr-1 ${resending ? 'animate-spin' : ''}`} />
            {resending ? 'Sending...' : 'Resend OTP'}
          </button>

          <button
            onClick={onCancel}
            className="text-gray-600 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200 transition-colors text-sm"
          >
            Cancel
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default OTPVerification;
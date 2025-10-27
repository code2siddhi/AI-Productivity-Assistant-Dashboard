# EmailJS Setup Guide

## 1. Create EmailJS Account
1. Go to [EmailJS.com](https://www.emailjs.com/)
2. Sign up for a free account
3. Verify your email address

## 2. Create Email Service
1. Go to **Email Services** in your dashboard
2. Click **Add New Service**
3. Choose **Gmail** (or your preferred email provider)
4. Connect your Gmail account (code2siddhi1@gmail.com)
5. Copy the **Service ID**

## 3. Create Email Template
1. Go to **Email Templates**
2. Click **Create New Template**
3. Use this template content:

```
Subject: {{subject}}

{{message}}

---
Sent from AI Productivity Dashboard
```

4. Copy the **Template ID**

## 4. Get Public Key
1. Go to **Account** → **General**
2. Copy your **Public Key**

## 5. Update Configuration
Replace the values in `src/utils/emailService.js`:

```javascript
const EMAILJS_CONFIG = {
  serviceId: 'your_service_id_here',     // From step 2
  templateId: 'your_template_id_here',   // From step 3
  publicKey: 'your_public_key_here'      // From step 4
};
```

## 6. Test Email Functionality
1. Register a new user
2. Check code2siddhi1@gmail.com for registration email
3. Login with the user
4. Check for login notification email

## Email Templates

### Registration Email
```
📩 New Registration Alert!
Name: [User Name]
Email: [User Email]
Registered On: [Date & Time]
```

### Login Email
```
✅ Login Notification
Email: [User Email]
Logged in at: [Date & Time]
```

## Troubleshooting
- Ensure Gmail allows less secure apps (if using Gmail)
- Check EmailJS dashboard for delivery status
- Verify all IDs are correctly copied
- Check browser console for error messages
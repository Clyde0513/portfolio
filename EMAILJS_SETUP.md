# EmailJS Setup Guide

## 1. Create an EmailJS Account
- Go to [https://www.emailjs.com/](https://www.emailjs.com/)
- Sign up for a free account

## 2. Create an Email Service
- Go to "Email Services" in your dashboard
- Click "Add New Service"
- Choose your email provider (Gmail, Outlook, etc.)
- Follow the setup instructions
- Note the **Service ID**

## 3. Create an Email Template
- Go to "Email Templates" in your dashboard
- Click "Create New Template"
- Use this template content:

```
Subject: New Contact Form Message from {{name}}

You got an email from: {{name}} and {{email}}!

Their message: {{message}}

---
Sent from your portfolio website
```

- Note the **Template ID**

## 4. Get Your Public Key
- Go to "Account" > "General"
- Find your **Public Key**

## 5. Update the Configuration
In your `mainCard.vue` file, update the `emailjsConfig` object:

```javascript
const emailjsConfig = {
  serviceId: 'YOUR_SERVICE_ID', // Replace with your Service ID
  templateId: 'YOUR_TEMPLATE_ID', // Replace with your Template ID
  publicKey: 'YOUR_PUBLIC_KEY' // Replace with your Public Key
};
```

Also update the `to_email` in the `submitContactForm` function:
```javascript
to_email: 'your-email@example.com' // Replace with your actual email
```

## 6. Test the Form
- Run your application
- Click "Get In Touch" to open the contact form
- Fill out the form and submit
- Check your email for the message

## Template Variables
The EmailJS template uses these variables:
- `{{name}}` - The sender's name
- `{{email}}` - The sender's email
- `{{message}}` - The sender's message

These are automatically populated from the contact form when someone submits it.

## Troubleshooting
- Make sure all IDs and keys are correctly copied
- Check the EmailJS dashboard for any errors
- Verify your email service is properly connected
- Test with a simple template first before customizing

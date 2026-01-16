# Email Setup Guide - Google SMTP

This guide explains how to configure email functionality using Google SMTP for local development and production.

## Prerequisites

1. A Google account (Gmail)
2. 2-Step Verification enabled on your Google account
3. A Google App Password (not your regular password)

## Step-by-Step Setup

### 1. Enable 2-Step Verification

1. Go to your Google Account: https://myaccount.google.com/
2. Navigate to **Security** → **2-Step Verification**
3. Follow the prompts to enable 2-Step Verification

### 2. Generate App Password

1. Go to: https://myaccount.google.com/apppasswords
2. Select **Mail** as the app
3. Select **Other (Custom name)** as the device
4. Enter a name like "NSCC SkillPath Server"
5. Click **Generate**
6. Copy the 16-character password (you'll see it only once!)

### 3. Configure Environment Variables

Add these variables to your `server/.env` file:

```env
# Email Configuration (Google SMTP)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-16-char-app-password
FROM_EMAIL=your-email@gmail.com
```

**Example:**
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=john.doe@gmail.com
SMTP_PASS=abcd efgh ijkl mnop
FROM_EMAIL=john.doe@gmail.com
```

**Important Notes:**
- Use the **16-character App Password**, not your regular Gmail password
- Remove spaces from the app password when adding to `.env`
- The `FROM_EMAIL` can be the same as `SMTP_USER` or a different email

### 4. Restart Your Server

After adding the environment variables, restart your development server:

```bash
cd server
pnpm run dev
```

## How It Works

### With SMTP Configured

When SMTP is properly configured:
- Emails are sent via Google SMTP
- Recipients receive actual emails in their inbox
- Email sending is logged for debugging

### Without SMTP Configured

If SMTP is not configured (missing env variables):
- Emails are logged to the console/logger instead
- No actual emails are sent
- This allows development without email setup

## Testing

### Test Email Sending

1. Create a handshake request via the API
2. Check the server logs for email sending confirmation
3. Check the recipient's inbox (and spam folder)

### Verify Configuration

Check server logs when creating a handshake:
- **Success**: `Email notification sent successfully` with `messageId`
- **Logged**: `Email notification (logged)` with note about SMTP not configured
- **Error**: `Failed to send email` with error details

## Troubleshooting

### Common Issues

#### 1. "Invalid login credentials"
- **Solution**: Make sure you're using the App Password, not your regular password
- Verify 2-Step Verification is enabled
- Regenerate the App Password if needed

#### 2. "Connection timeout"
- **Solution**: Check your firewall/network settings
- Verify port 587 is not blocked
- Try port 465 with `secure: true` (requires code change)

#### 3. "Email not received"
- **Solution**: Check spam/junk folder
- Verify recipient email is correct
- Check server logs for errors

#### 4. "SMTP not configured" message
- **Solution**: Verify all SMTP env variables are set in `.env`
- Restart the server after adding env variables
- Check for typos in variable names

### Gmail Sending Limits

- **Free Gmail accounts**: ~500 emails per day
- **Google Workspace**: Higher limits (varies by plan)

If you hit the limit, you'll see errors in the logs. Consider:
- Using a different email service for production
- Implementing email queuing
- Using a dedicated email service (SendGrid, Mailgun, etc.)

## Production Considerations

For production, consider:

1. **Dedicated Email Service**: Use services like SendGrid, Mailgun, or AWS SES
2. **Email Queuing**: Use a queue system (Bull, RabbitMQ) for reliable delivery
3. **Email Templates**: Use a templating engine for better email design
4. **Monitoring**: Set up monitoring for email delivery rates
5. **Rate Limiting**: Implement rate limiting to avoid hitting Gmail limits

## Security Best Practices

1. **Never commit `.env` file** to version control
2. **Use App Passwords** instead of regular passwords
3. **Rotate App Passwords** periodically
4. **Use environment-specific configurations** (dev, staging, prod)
5. **Monitor email logs** for suspicious activity

## Alternative: OAuth2 (Advanced)

For more secure production setups, consider using OAuth2 instead of App Passwords:

- More secure
- No password storage needed
- Better for production environments
- Requires additional setup

See [Nodemailer OAuth2 documentation](https://nodemailer.com/smtp/oauth2/) for details.


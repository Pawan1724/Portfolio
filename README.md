# Portfolio with SMTP Email Integration

A modern, responsive portfolio website built with React, TypeScript, and Tailwind CSS, featuring a fully functional contact form with SMTP email integration.

## Features

- 🎨 Modern, responsive design with dark/light theme
- 📧 SMTP email integration for contact form
- 🔄 Loading states and toast notifications
- 🔒 Environment variable configuration for security
- ✅ Form validation and error handling
- 📱 Mobile-first responsive design
- 🌙 Dark/Light theme toggle
- ⚡ Fast performance with Vite

## Email Configuration

### Environment Variables

Create a `.env` file in the root directory with your SMTP credentials:

```env
# SMTP Configuration
VITE_SMTP_HOST=smtp.gmail.com
VITE_SMTP_PORT=587
VITE_SMTP_USER=your-email@gmail.com
VITE_SMTP_PASS=your-app-password
VITE_SMTP_FROM=your-email@gmail.com
VITE_SMTP_TO=your-email@gmail.com
```

### Gmail Setup

1. **Enable 2-Factor Authentication** on your Gmail account
2. **Generate an App Password**:
   - Go to Google Account settings
   - Security → 2-Step Verification → App passwords
   - Generate a password for "Mail"
   - Use this password in `VITE_SMTP_PASS`

### Alternative SMTP Providers

#### SendGrid
```env
VITE_SMTP_HOST=smtp.sendgrid.net
VITE_SMTP_PORT=587
VITE_SMTP_USER=apikey
VITE_SMTP_PASS=your-sendgrid-api-key
```

#### Mailgun
```env
VITE_SMTP_HOST=smtp.mailgun.org
VITE_SMTP_PORT=587
VITE_SMTP_USER=your-mailgun-username
VITE_SMTP_PASS=your-mailgun-password
```

#### Custom SMTP Server
```env
VITE_SMTP_HOST=your-smtp-server.com
VITE_SMTP_PORT=587
VITE_SMTP_USER=your-username
VITE_SMTP_PASS=your-password
```

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your SMTP credentials
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Start email server** (for production)
   ```bash
   cd server
   npm install
   node emailServer.js
   ```

## Email Features

### Contact Form
- ✅ Real-time form validation
- 🔄 Loading spinner during submission
- 📬 Toast notifications for success/error
- 🎨 Beautiful error state styling
- 📧 HTML email templates

### Security Features
- 🔒 Environment variables for credentials
- ✅ Input sanitization
- 🛡️ CORS protection
- 📝 Rate limiting (recommended for production)

### Email Template
The system sends beautifully formatted HTML emails with:
- Professional styling
- Contact information
- Message content
- Reply-to functionality

## Development

### Project Structure
```
src/
├── components/
│   ├── Contact.tsx          # Contact form with SMTP
│   ├── LoadingSpinner.tsx   # Reusable loading component
│   └── ...
├── services/
│   └── emailService.ts      # Email sending logic
└── ...

server/
└── emailServer.js           # Backend SMTP server
```

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Deployment

### Frontend Deployment
Deploy to Vercel, Netlify, or any static hosting service:

```bash
npm run build
```

### Backend Deployment
Deploy the email server to:
- Heroku
- Railway
- DigitalOcean
- AWS Lambda
- Vercel Functions

### Environment Variables in Production
Make sure to set all environment variables in your hosting platform:
- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_USER`
- `SMTP_PASS`
- `SMTP_FROM`
- `SMTP_TO`

## Troubleshooting

### Common Issues

1. **Gmail Authentication Error**
   - Ensure 2FA is enabled
   - Use App Password, not regular password
   - Check "Less secure app access" if needed

2. **SMTP Connection Timeout**
   - Verify SMTP host and port
   - Check firewall settings
   - Try different ports (25, 465, 587)

3. **Email Not Sending**
   - Check environment variables
   - Verify SMTP credentials
   - Check spam folder
   - Review server logs

### Testing

Test the email functionality:
1. Fill out the contact form
2. Check for loading spinner
3. Verify toast notification
4. Check email delivery

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details.

## Support

For issues or questions:
- Create an issue on GitHub
- Check the troubleshooting section
- Review SMTP provider documentation
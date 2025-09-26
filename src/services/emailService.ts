import emailjs from '@emailjs/browser';

interface EmailData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface EmailResponse {
  success: boolean;
  message: string;
}

export const sendEmail = async (emailData: EmailData): Promise<EmailResponse> => {
  try {
    const templateParams = {
      name: emailData.name,
      email: emailData.email,
      subject: emailData.subject,
      message: emailData.message,
    };

    const result = await emailjs.send(
      'service_ywhyiws',       // Service ID
      'template_akd1b89',      // Template ID
      templateParams,
      'ZMJXO2-s11He6RMPL'      // Public Key
    );

    return {
      success: true,
      message: 'Your message was sent successfully!',
    };
  } catch (error: any) {
    console.error('EmailJS Error:', error);
    return {
      success: false,
      message: 'Failed to send message. Please try again later.',
    };
  }
};

// Email validation utility
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Form validation utility
export const validateContactForm = (data: EmailData): string[] => {
  const errors: string[] = [];

  if (!data.name.trim()) {
    errors.push('Name is required');
  }

  if (!data.email.trim()) {
    errors.push('Email is required');
  } else if (!validateEmail(data.email)) {
    errors.push('Please enter a valid email address');
  }

  if (!data.subject.trim()) {
    errors.push('Subject is required');
  }

  if (!data.message.trim()) {
    errors.push('Message is required');
  } else if (data.message.trim().length < 10) {
    errors.push('Message must be at least 10 characters long');
  }

  return errors;
};
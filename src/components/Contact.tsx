import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Linkedin, Github, Twitter, CheckCircle, AlertCircle } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';
import { sendEmail, validateContactForm } from '../services/emailService';
import LoadingSpinner from './LoadingSpinner';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Clear previous errors
    setErrors([]);
    
    // Validate form
    const validationErrors = validateContactForm(formData);
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      toast.error('Please fix the errors below');
      return;
    }

    setIsLoading(true);

    try {
      // Show loading toast
      const loadingToast = toast.loading('Sending your message...');
      
      const result = await sendEmail(formData);
      
      // Dismiss loading toast
      toast.dismiss(loadingToast);
      
      if (result.success) {
        // Success toast with custom styling
        toast.success(result.message, {
          duration: 5000,
          icon: '✉️',
          style: {
            background: '#10B981',
            color: '#fff',
            fontWeight: '500',
          },
        });
        
        // Reset form
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        toast.error(result.message, {
          duration: 4000,
          icon: '❌',
          style: {
            background: '#EF4444',
            color: '#fff',
            fontWeight: '500',
          },
        });
      }
    } catch (error) {
      toast.error('An unexpected error occurred. Please try again.', {
        duration: 4000,
        icon: '⚠️',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    
    // Clear errors when user starts typing
    if (errors.length > 0) {
      setErrors([]);
    }
  };

  const contactInfo = [
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'Email',
      details: 'pawansalikanti1729@gmail.com',
      link: 'mailto:pawansalikanti1729@gmail.com'
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'Phone',
      details: '+91 7989316376',
      link: 'tel:+91 7989316376'
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'Location',
      details: 'Hyderabad, Telangana',
      link: null
    }
  ];

  const socialLinks = [
    { icon: <Linkedin className="w-5 h-5" />, href: 'linkedin.com/in/pawan-kumar-salikanti-0b47a1302', label: 'LinkedIn' },
    { icon: <Github className="w-5 h-5" />, href: 'https://github.com/Pawan1724', label: 'GitHub' },
    { icon: <Twitter className="w-5 h-5" />, href: 'https://x.com/Star_Shadow_91', label: 'Twitter' }
  ];

  return (
    <section id="contact" className="py-20 pt-24 bg-white dark:bg-gray-900">
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#374151',
            color: '#fff',
            borderRadius: '12px',
            padding: '16px',
            fontSize: '14px',
            maxWidth: '400px',
          },
        }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Get In Touch
          </h2>
          <p className="text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
      
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Let's Connect
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-8">
                Whether you're looking for a machine learning expert, want to discuss a project, 
                or just want to say hello, I'd love to hear from you.
              </p>
            </div>

            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={info.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center space-x-4"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-teal-100 dark:bg-teal-900/30 rounded-lg flex items-center justify-center text-teal-600 dark:text-teal-400">
                    {info.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">
                      {info.title}
                    </h4>
                    {info.link ? (
                      <a
                        href={info.link}
                        className="text-gray-700 dark:text-gray-300 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
                      >
                        {info.details}
                      </a>
                    ) : (
                      <span className="text-gray-700 dark:text-gray-300">
                        {info.details}
                      </span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="pt-6">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-4">
                Follow Me
              </h4>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-slate-200 dark:bg-gray-700 rounded-lg flex items-center justify-center text-gray-700 dark:text-gray-400 hover:bg-teal-600 dark:hover:bg-teal-500 hover:text-white transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-slate-50 dark:bg-gray-800 rounded-2xl p-8"
          >
            {/* Error Messages */}
            {errors.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg"
              >
                <div className="flex items-center space-x-2 mb-2">
                  <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400" />
                  <h4 className="text-red-800 dark:text-red-300 font-semibold">Please fix the following errors:</h4>
                </div>
                <ul className="list-disc list-inside text-red-700 dark:text-red-300 text-sm space-y-1">
                  {errors.map((error, index) => (
                    <li key={index}>{error}</li>
                  ))}
                </ul>
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="relative">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 bg-white dark:bg-gray-900 border rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-colors peer placeholder-transparent ${
                      errors.some(e => e.includes('Name')) 
                        ? 'border-red-500 dark:border-red-400' 
                        : 'border-gray-300 dark:border-gray-600'
                    }`}
                    placeholder="Your Name"
                    required
                    disabled={isLoading}
                  />
                  <motion.label
                    htmlFor="name"
                    className="absolute left-4 -top-2.5 bg-white dark:bg-gray-800 px-2 text-sm text-gray-700 dark:text-gray-400 peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-400 peer-focus:-top-2.5 peer-focus:text-sm peer-focus:text-teal-600 dark:peer-focus:text-teal-400 transition-all"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    Your Name
                  </motion.label>
                </div>

                <div className="relative">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 bg-white dark:bg-gray-900 border rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-colors peer placeholder-transparent ${
                      errors.some(e => e.includes('Email') || e.includes('email')) 
                        ? 'border-red-500 dark:border-red-400' 
                        : 'border-gray-300 dark:border-gray-600'
                    }`}
                    placeholder="Your Email"
                    required
                    disabled={isLoading}
                  />
                  <motion.label
                    htmlFor="email"
                    className="absolute left-4 -top-2.5 bg-white dark:bg-gray-800 px-2 text-sm text-gray-700 dark:text-gray-400 peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-400 peer-focus:-top-2.5 peer-focus:text-sm peer-focus:text-teal-600 dark:peer-focus:text-teal-400 transition-all"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    Your Email
                  </motion.label>
                </div>
              </div>

              <div className="relative">
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 bg-white dark:bg-gray-900 border rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-colors peer placeholder-transparent ${
                    errors.some(e => e.includes('Subject')) 
                      ? 'border-red-500 dark:border-red-400' 
                      : 'border-gray-300 dark:border-gray-600'
                  }`}
                  placeholder="Subject"
                  required
                  disabled={isLoading}
                />
                <motion.label
                  htmlFor="subject"
                  className="absolute left-4 -top-2.5 bg-white dark:bg-gray-800 px-2 text-sm text-gray-700 dark:text-gray-400 peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-400 peer-focus:-top-2.5 peer-focus:text-sm peer-focus:text-teal-600 dark:peer-focus:text-teal-400 transition-all"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  Subject
                </motion.label>
              </div>

              <div className="relative">
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className={`w-full px-4 py-3 bg-white dark:bg-gray-900 border rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-colors peer placeholder-transparent resize-none ${
                    errors.some(e => e.includes('Message')) 
                      ? 'border-red-500 dark:border-red-400' 
                      : 'border-gray-300 dark:border-gray-600'
                  }`}
                  placeholder="Your Message"
                  required
                  disabled={isLoading}
                />
                <motion.label
                  htmlFor="message"
                  className="absolute left-4 -top-2.5 bg-white dark:bg-gray-800 px-2 text-sm text-gray-700 dark:text-gray-400 peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-400 peer-focus:-top-2.5 peer-focus:text-sm peer-focus:text-teal-600 dark:peer-focus:text-teal-400 transition-all"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  Your Message
                </motion.label>
              </div>

              <motion.button
                type="submit"
                disabled={isLoading}
                className={`w-full flex items-center justify-center space-x-2 px-8 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  isLoading
                    ? 'bg-gray-400 dark:bg-gray-600 cursor-not-allowed'
                    : 'bg-gradient-to-r from-teal-600 to-blue-700 dark:from-cyan-500 dark:to-emerald-500 hover:shadow-lg'
                } text-white`}
                whileHover={!isLoading ? { scale: 1.02 } : {}}
                whileTap={{ scale: 0.98 }}
              >
                {isLoading ? (
                  <>
                    <LoadingSpinner size="sm" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>Send Message</span>
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
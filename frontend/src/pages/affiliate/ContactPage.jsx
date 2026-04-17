import React, { useState } from 'react';
import { Send, Mail, Phone, MapPin, Clock, Facebook, Twitter, Linkedin, Instagram, CheckCircle, AlertCircle } from 'lucide-react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    affiliateId: '',
    preferredContact: 'email'
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' or 'error'

  // Company contact info
  const companyInfo = {
    email: 'affiliatepro@gmail.com',
    phone: '+1 (555) 123-4567',
    address: '123 Business Avenue, Suite 100, New York, NY 10001',
    supportHours: 'Mon-Fri: 9:00 AM - 6:00 PM EST',
    socialMedia: {
      facebook: 'https://facebook.com/affiliatepro',
      twitter: 'https://twitter.com/affiliatepro',
      linkedin: 'https://linkedin.com/company/affiliatepro',
      instagram: 'https://instagram.com/affiliatepro'
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required';
    } else if (formData.name.length < 3) {
      newErrors.name = 'Name must be at least 3 characters';
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        newErrors.email = 'Please enter a valid email address';
      }
    }

    // Phone validation (optional but validate if provided)
    if (formData.phone && !/^[\d+\-\s\(\)]{10,}$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    // Subject validation
    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    } else if (formData.subject.length < 5) {
      newErrors.subject = 'Subject must be at least 5 characters';
    }

    // Message validation
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.length < 20) {
      newErrors.message = 'Please provide more details (minimum 20 characters)';
    } else if (formData.message.length > 2000) {
      newErrors.message = 'Message cannot exceed 2000 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
    
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      // Scroll to first error
      const firstError = Object.keys(errors)[0];
      const errorElement = document.querySelector(`[name="${firstError}"]`);
      if (errorElement) {
        errorElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        errorElement.focus();
      }
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // Replace with your actual API endpoint
      const response = await fetch('/api/contact/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          to: companyInfo.email,
          timestamp: new Date().toISOString()
        }),
      });

      if (response.ok) {
        setSubmitStatus('success');
        // Reset form
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: '',
          affiliateId: '',
          preferredContact: 'email'
        });
      } else {
        throw new Error('Submission failed');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      
      // Clear success/error message after 5 seconds
      setTimeout(() => {
        setSubmitStatus(null);
      }, 5000);
    }
  };

  // Quick message templates
  const quickTemplates = [
    { subject: 'Affiliate Program Application', message: 'I am interested in joining your affiliate program. Please send me more information about the application process and requirements.' },
    { subject: 'Commission Inquiry', message: 'I would like to inquire about the commission structure for your affiliate program. Could you please provide detailed information about payment terms and rates?' },
    { subject: 'Technical Support', message: 'I am experiencing technical issues with my affiliate dashboard. Please assist me with the following problem:' },
    { subject: 'Payment Issue', message: 'I have not received my affiliate payment for this month. Please check and update me on the status.' },
    { subject: 'Promotional Materials', message: 'Could you please provide me with updated promotional banners, links, and marketing materials for your offers?' }
  ];

  const applyTemplate = (template) => {
    setFormData(prev => ({
      ...prev,
      subject: template.subject,
      message: template.message
    }));
    
    // Clear errors for these fields
    if (errors.subject) setErrors(prev => ({ ...prev, subject: '' }));
    if (errors.message) setErrors(prev => ({ ...prev, message: '' }));
  };

  return (
    <div className="min-h-screen ">
      <div className="container px-4 py-12 mx-auto max-w-7xl">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-blue-700 text-black mb-4">
            Contact Our Support Team
          </h1>
          <p className="text-lg text-gray-600 text-black max-w-2xl mx-auto">
            Have questions about our affiliate program? We're here to help! Reach out to us and we'll get back to you within 24 hours.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Information Cards */}
          <div className="lg:col-span-1 space-y-6">
            {/* Email Card */}
            <div className="bg-white text-black rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl mb-4">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-black text-black mb-2">Email Us</h3>
              <a 
                href={`mailto:${companyInfo.email}`}
                className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
              >
                {companyInfo.email}
              </a>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">We respond within 24 hours</p>
            </div>

            {/* Phone Card */}
            <div className="bg-white text-black rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-xl mb-4">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-black text-black mb-2">Call Us</h3>
              <a 
                href={`tel:${companyInfo.phone}`}
                className="text-gray-700 text-black hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                {companyInfo.phone}
              </a>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">Toll-free support available</p>
            </div>

            {/* Office Hours Card */}
            <div className="bg-white text-black rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl mb-4">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-black text-black mb-2">Office Hours</h3>
              <p className="text-gray-600 text-black">{companyInfo.supportHours}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">24/7 emergency support available</p>
            </div>

            {/* Address Card */}
            <div className="bg-white text-black rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-red-500 to-red-600 rounded-xl mb-4">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-black text-black mb-2">Our Office</h3>
              <p className="text-gray-600 text-black">{companyInfo.address}</p>
            </div>

            {/* Social Media Links */}
            <div className="bg-white text-black rounded-2xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-black text-black mb-4 text-center">
                Connect With Us
              </h3>
              <div className="flex justify-center space-x-4">
                <a 
                  href={companyInfo.socialMedia.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-gray-100 dark:bg-gray-700 rounded-full hover:bg-blue-500 hover:text-white transition-all duration-300"
                >
                  <Facebook className="w-5 h-5 text-gray-600 text-black" />
                </a>
                <a 
                  href={companyInfo.socialMedia.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-gray-100 dark:bg-gray-700 rounded-full hover:bg-blue-400 hover:text-white transition-all duration-300"
                >
                  <Twitter className="w-5 h-5 text-gray-600 text-black" />
                </a>
                <a 
                  href={companyInfo.socialMedia.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-gray-100 dark:bg-gray-700 rounded-full hover:bg-blue-700 hover:text-white transition-all duration-300"
                >
                  <Linkedin className="w-5 h-5 text-gray-600 text-black" />
                </a>
                <a 
                  href={companyInfo.socialMedia.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-gray-100 dark:bg-gray-700 rounded-full hover:bg-pink-600 hover:text-white transition-all duration-300"
                >
                  <Instagram className="w-5 h-5 text-gray-600 text-black" />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white text-black rounded-2xl shadow-lg overflow-hidden">
              {/* Form Header */}
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-6">
                <h2 className="text-2xl font-bold text-white mb-2">Send us a Message</h2>
                <p className="text-blue-100">Fill out the form below and we'll get back to you shortly</p>
              </div>

              {/* Success/Error Messages */}
              {submitStatus === 'success' && (
                <div className="mx-8 mt-6 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-green-800 dark:text-green-300">Message Sent Successfully!</h4>
                    <p className="text-sm text-green-700 dark:text-green-400">Thank you for reaching out. Our team will respond within 24 hours.</p>
                  </div>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="mx-8 mt-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-red-800 dark:text-red-300">Submission Failed</h4>
                    <p className="text-sm text-red-700 dark:text-red-400">Please try again or contact us directly at {companyInfo.email}</p>
                  </div>
                </div>
              )}

              {/* Quick Templates */}
              <div className="px-8 pt-6">
                <label className="block text-sm font-medium  text-black mb-2">
                  Quick Message Templates
                </label>
                <div className="flex flex-wrap gap-2">
                  {quickTemplates.map((template, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => applyTemplate(template)}
                      className="px-3 py-1.5 text-xs   text-gray-700 text-black rounded-full hover:bg-blue-700 dark:hover:bg-blue-900 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
                    >
                      {template.subject}
                    </button>
                  ))}
                </div>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="p-8 space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 text-black mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 transition-all ${
                        errors.name
                          ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                          : 'border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-blue-200'
                      } dark:bg-gray-700 text-black`}
                      placeholder="John Doe"
                      disabled={isSubmitting}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 text-black mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 transition-all ${
                        errors.email
                          ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                          : 'border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-blue-200'
                      } dark:bg-gray-700 text-black`}
                      placeholder="john@example.com"
                      disabled={isSubmitting}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 text-black mb-2">
                      Phone Number (Optional)
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className={`w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 transition-all ${
                        errors.phone
                          ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                          : 'border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-blue-200'
                      } dark:bg-gray-700 text-black`}
                      placeholder="+1 (555) 123-4567"
                      disabled={isSubmitting}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                    )}
                  </div>

                  {/* Affiliate ID */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 text-black mb-2">
                      Affiliate ID (If applicable)
                    </label>
                    <input
                      type="text"
                      name="affiliateId"
                      value={formData.affiliateId}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all dark:bg-gray-700 text-black"
                      placeholder="AFF-12345"
                      disabled={isSubmitting}
                    />
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 text-black mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className={`w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 transition-all ${
                      errors.subject
                        ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                        : 'border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-blue-200'
                    } dark:bg-gray-700 text-black`}
                    placeholder="How can we help you?"
                    disabled={isSubmitting}
                  />
                  {errors.subject && (
                    <p className="mt-1 text-xs text-red-600">{errors.subject}</p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 text-black mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="6"
                    className={`w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 transition-all resize-none ${
                      errors.message
                        ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                        : 'border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-blue-200'
                    } dark:bg-gray-700 text-black`}
                    placeholder="Please provide detailed information about your inquiry..."
                    disabled={isSubmitting}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-600">{errors.message}</p>
                  )}
                  <p className="mt-1 text-xs text-gray-500 dark:text-gray-400 text-right">
                    {formData.message.length}/2000 characters
                  </p>
                </div>

                {/* Preferred Contact Method */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 text-black mb-2">
                    Preferred Contact Method
                  </label>
                  <div className="flex gap-4">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="preferredContact"
                        value="email"
                        checked={formData.preferredContact === 'email'}
                        onChange={handleChange}
                        className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                      />
                      <span className="ml-2 text-sm text-gray-700 text-black">Email</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="preferredContact"
                        value="phone"
                        checked={formData.preferredContact === 'phone'}
                        onChange={handleChange}
                        className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                      />
                      <span className="ml-2 text-sm text-gray-700 text-black">Phone</span>
                    </label>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 px-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Send Message
                    </>
                  )}
                </button>

                <p className="text-xs text-center text-gray-500 dark:text-gray-400">
                  By submitting this form, you agree to our privacy policy and terms of service.
                  We'll never share your information with third parties.
                </p>
              </form>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-black text-black text-center mb-8">
            Frequently Asked Questions
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white text-black rounded-xl p-6 shadow-md">
              <h3 className="font-semibold text-black text-black mb-2">How long does it take to get a response?</h3>
              <p className="text-gray-600 text-black">We typically respond to all inquiries within 24 hours during business days.</p>
            </div>
            <div className="bg-white text-black rounded-xl p-6 shadow-md">
              <h3 className="font-semibold text-black text-black mb-2">Can I apply for the affiliate program?</h3>
              <p className="text-gray-600 text-black">Yes! Use our contact form to express interest, and our team will guide you through the application process.</p>
            </div>
            <div className="bg-white text-black rounded-xl p-6 shadow-md">
              <h3 className="font-semibold text-black text-black mb-2">How do I check my commission status?</h3>
              <p className="text-gray-600 text-black">Login to your affiliate dashboard or contact our support team with your affiliate ID.</p>
            </div>
            <div className="bg-white text-black rounded-xl p-6 shadow-md">
              <h3 className="font-semibold text-black text-black mb-2">Do you offer dedicated affiliate support?</h3>
              <p className="text-gray-600 text-black">Yes, top-performing affiliates get dedicated account managers for personalized support.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
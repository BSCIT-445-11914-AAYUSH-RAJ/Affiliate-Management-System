import React, { useState, useMemo, useCallback } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import {toast} from "react-hot-toast"
const BACKEND_API = import.meta.env.VITE_BACKEND_API_URL;
const Signup = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    telegramId: '1054794932',
    paymentMethod: 'Paytm / UPI',
    agreeToPrivacy: false
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = useCallback(() => {
    const newErrors = {};
    
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }
    
    if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      newErrors.email = 'Valid email is required';
    }
    
    if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    if (!formData.telegramId.trim()) {
      newErrors.telegramId = 'Telegram ID is required';
    }
    
    if (!formData.agreeToPrivacy) {
      newErrors.agreeToPrivacy = 'You must agree to the privacy policy';
    }
    
    return newErrors;
  }, [formData]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const validationErrors = validateForm();
    setErrors(validationErrors);
    
    if (Object.keys(validationErrors).length === 0) {
      setIsSubmitting(true);
      try {
        // Simulate API call
        const response = await axios.post(`${BACKEND_API}/api/auth/register`,formData)
        toast.success(response.data.message)
    
        // Handle successful signup (redirect, show success message, etc.)
      } catch (error) {
        console.error('Signup error:', error);
        setErrors({ submit: `${error.response.data.message}` });
       
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const handleChange = useCallback((e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  }, [errors]);

  const openTelegram = () => {
    window.open('https://t.me/userinfobot', '_blank');
  };

  const formConfig = useMemo(() => [
    { 
      label: 'Full Name', 
      name: 'fullName', 
      type: 'text', 
      placeholder: 'Enter your full name',
      required: true
    },
    { 
      label: 'Email', 
      name: 'email', 
      type: 'email', 
      placeholder: 'example@gmail.com',
      required: true
    },
    { 
      label: 'Password', 
      name: 'password', 
      type: 'password', 
      placeholder: '••••••••',
      required: true,
      autoComplete: 'new-password'
    },
    { 
      label: 'Confirm Password', 
      name: 'confirmPassword', 
      type: 'password', 
      placeholder: '••••••••',
      required: true,
      autoComplete: 'new-password'
    }
  ], []);

  const paymentOptions = useMemo(() => [
    'Paytm / UPI',
    'Credit Card',
    'PayPal',
    'Bank Transfer',
    'Google Pay',
    'PhonePe'
  ], []);

  const InputField = useCallback(({ field }) => (
    <div className="mb-6">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {field.label} {field.required && <span className="text-red-500">*</span>}
      </label>
      <input
        type={field.type}
        name={field.name}
        value={formData[field.name]}
        onChange={handleChange}
        placeholder={field.placeholder}
        className={`w-full px-4 py-3.5 text-base border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 ${
          errors[field.name] 
            ? 'border-red-500 bg-red-50' 
            : 'border-gray-300 hover:border-gray-400'
        }`}
        required={field.required}
        autoComplete={field.autoComplete || 'off'}
        disabled={isSubmitting}
      />
      {errors[field.name] && (
        <p className="mt-2 text-sm text-red-600 flex items-center">
          <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd"/>
          </svg>
          {errors[field.name]}
        </p>
      )}
    </div>
  ), [formData, errors, handleChange, isSubmitting]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200 flex items-center justify-center p-3 md:p-6">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl flex overflow-hidden">
        {/* Left Side - Illustration/Info (Visible on laptop+) */}
        <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-purple-600 to-indigo-700 p-8 md:p-12 flex-col justify-between">
          <div>
            <div className="flex items-center mb-8">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mr-3">
                <span className="text-white text-2xl font-bold">🤝</span>
              </div>
              <h2 className="text-2xl font-bold text-white">OfferHubs</h2>
            </div>
            
            <h3 className="text-3xl font-bold text-white mb-6">
              Join Thousands of Happy Users
            </h3>
            
            <div className="space-y-6">
              {[
                { icon: '🚀', text: 'Exclusive offers and deals' },
                { icon: '💰', text: 'Save money with smart shopping' },
                { icon: '🔒', text: 'Secure and private platform' },
                { icon: '⚡', text: 'Instant notifications on best deals' }
              ].map((feature, index) => (
                <div key={index} className="flex items-center">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center mr-4">
                    <span className="text-xl">{feature.icon}</span>
                  </div>
                  <p className="text-white/90 text-lg">{feature.text}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="text-white/80 text-sm mt-8">
            <p>© 2026 OfferHubs. All rights reserved.</p>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="w-full lg:w-1/2 p-6 md:p-8 lg:p-12">
          <div className="max-w-md mx-auto">
            {/* Mobile Logo */}
            <div className="lg:hidden flex items-center justify-center mb-8">
              <div className="w-14 h-14 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl flex items-center justify-center mr-3">
                <span className="text-white text-2xl font-bold">🤝</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">OfferHubs</h2>
            </div>

            <div className="text-center mb-10">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Create Account</h1>
              <p className="text-gray-600 mt-3 text-base md:text-lg">
                Start your journey with us
              </p>
            </div>

            {errors.submit && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl">
                <div className="flex items-center">
                  <svg className="w-5 h-5 text-red-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd"/>
                  </svg>
                  <p className="text-red-700 font-medium">{errors.submit}</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-2">
              {/* Responsive Grid for Name and Email on laptop+ */}
              <div className="lg:grid lg:grid-cols-2 lg:gap-6">
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className={`w-full px-4 py-3.5 text-base border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 ${
                      errors.fullName 
                        ? 'border-red-500 bg-red-50' 
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                    required
                    disabled={isSubmitting}
                  />
                  {errors.fullName && (
                    <p className="mt-2 text-sm text-red-600">{errors.fullName}</p>
                  )}
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className={`w-full px-4 py-3.5 text-base border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 ${
                      errors.email 
                        ? 'border-red-500 bg-red-50' 
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                    required
                    disabled={isSubmitting}
                  />
                  {errors.email && (
                    <p className="mt-2 text-sm text-red-600">{errors.email}</p>
                  )}
                </div>
              </div>

              {/* Responsive Grid for Passwords on laptop+ */}
              <div className="lg:grid lg:grid-cols-2 lg:gap-6">
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Password <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    className={`w-full px-4 py-3.5 text-base border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 ${
                      errors.password 
                        ? 'border-red-500 bg-red-50' 
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                    required
                    autoComplete="new-password"
                    disabled={isSubmitting}
                  />
                  {errors.password && (
                    <p className="mt-2 text-sm text-red-600">{errors.password}</p>
                  )}
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Confirm Password <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="••••••••"
                    className={`w-full px-4 py-3.5 text-base border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 ${
                      errors.confirmPassword 
                        ? 'border-red-500 bg-red-50' 
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                    required
                    autoComplete="new-password"
                    disabled={isSubmitting}
                  />
                  {errors.confirmPassword && (
                    <p className="mt-2 text-sm text-red-600">{errors.confirmPassword}</p>
                  )}
                </div>
              </div>

              {/* Telegram ID */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Telegram ID <span className="text-red-500">*</span>
                </label>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={openTelegram}
                    disabled={isSubmitting}
                    className="px-5 py-3.5 bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white font-medium rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap text-sm md:text-base shadow-md hover:shadow-lg"
                  >
                    Get Telegram ID
                  </button>
                  <input
                    type="text"
                    name="telegramId"
                    value={formData.telegramId}
                    onChange={handleChange}
                    className={`flex-1 px-4 py-3.5 text-base border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 ${
                      errors.telegramId 
                        ? 'border-red-500 bg-red-50' 
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                    required
                    disabled={isSubmitting}
                  />
                </div>
                {errors.telegramId && (
                  <p className="mt-2 text-sm text-red-600">{errors.telegramId}</p>
                )}
                <p className="mt-2 text-xs text-gray-500">
                  Click "Get Telegram ID" to get your Telegram user ID from the bot
                </p>
              </div>

              {/* Payment Method */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Preferred Payment Method <span className="text-red-500">*</span>
                </label>
                <select
                  name="paymentMethod"
                  value={formData.paymentMethod}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className="w-full px-4 py-3.5 text-base border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 hover:border-gray-400 cursor-pointer appearance-none bg-white"
                >
                  {paymentOptions.map(option => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>

              {/* Privacy Policy */}
              <div className="mb-8">
                <label className="flex items-start cursor-pointer">
                  <input
                    type="checkbox"
                    name="agreeToPrivacy"
                    checked={formData.agreeToPrivacy}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    className="mt-1 h-5 w-5 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
                  />
                  <span className="ml-3 text-sm text-gray-700">
                    I agree to the{' '}
                    <button type="button" className="text-purple-600 hover:text-purple-800 hover:underline font-medium">
                      Terms of Service
                    </button>{' '}
                    and{' '}
                    <button type="button" className="text-purple-600 hover:text-purple-800 hover:underline font-medium">
                      Privacy Policy
                    </button>
                  </span>
                </label>
                {errors.agreeToPrivacy && (
                  <p className="mt-2 text-sm text-red-600">{errors.agreeToPrivacy}</p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting || !formData.agreeToPrivacy}
                className={`w-full py-4 text-lg font-semibold text-white rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl active:scale-[0.99] ${
                  isSubmitting
                    ? 'bg-purple-400 cursor-not-allowed'
                    : 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700'
                }`}
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin h-6 w-6 mr-3 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                    </svg>
                    Creating Your Account...
                  </span>
                ) : (
                  'Create Account'
                )}
              </button>
            </form>

            {/* Login Link */}
            <div className="mt-10 pt-8 border-t border-gray-200 text-center">
              <p className="text-gray-600">
                Already have an account?{' '}
                <Link 
                  to="/publisher/login"
                  className="font-semibold text-purple-600 hover:text-purple-800 hover:underline transition-colors duration-200"
                >
                  Sign In Here
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
import React, { useState, useEffect } from 'react';
import api from '../../api';
import { useNavigate } from 'react-router-dom';
const BACKEND_API = import.meta.env.VITE_BACKEND_API_URL;
import axios from 'axios';

const CreateOfferPage = () => {
  const navigate = useNavigate();

  const [advertisers, setAdvertisers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  // Event options
  const eventOptions = [
    { value: '', label: 'None' },
    { value: 'install', label: 'Install' },
    { value: 'register', label: 'Register' },
    { value: 'purchased', label: 'Purchased' },
    { value: 'order-placed', label: 'Order Placed' },
    { value: 'kyc', label: 'KYC' },
    { value: 'trade', label: 'Trade' },
    { value: 'subscription', label: 'Subscription' }
  ];

  const [formData, setFormData] = useState({
    name: '',
    model: 'CPI',
    link: '',
    category: 'Banking',
    payout: '',
    payment_time: '',
    event: '',
    event2: '',
    event3: '',
    auto_approve: 'yes',
    caps: '',
    discr: '',
    advertiser: '',
    singlepay: false,
    singleip: true,
    selfrefer: true
  });

  // Fetch advertisers ONCE
  useEffect(() => {
    fetchAdvertisers();
  }, []);

  const fetchAdvertisers = async () => {
    try {
      const { data } = await axios.get(`${BACKEND_API}/api/advertisers/all`);
      setAdvertisers(data.advertisers || data);
      if ((data.advertisers || data).length > 0) {
        setFormData(prev => ({
          ...prev,
          advertiser: (data.advertisers || data)[0].advertiser
        }));
      }
    } catch (error) {
      console.error('Error fetching advertisers:', error);
    }
  };

  // Get available event options excluding 'install' if needed
  const getAvailableEvents = (excludeInstall = false) => {
    if (excludeInstall) {
      return eventOptions.filter(option => option.value !== 'install');
    }
    return eventOptions;
  };

  // Handle event change with dependency logic
  const handleEventChange = (eventName, value) => {
    // Clear errors for this field
    if (errors[eventName]) {
      setErrors(prev => ({ ...prev, [eventName]: '' }));
    }

    setFormData(prev => ({
      ...prev,
      [eventName]: value
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    // Offer Name validation
    const name = formData.name?.trim();
    if (!name) {
      newErrors.name = 'Offer name is required';
    } else if (name.length < 3) {
      newErrors.name = 'Offer name must be at least 3 characters long';
    } else if (name.length > 100) {
      newErrors.name = 'Offer name must be less than 100 characters';
    } else if (/^\d+$/.test(name)) {
      newErrors.name = 'Offer name cannot be only numbers';
    }

    // Payout validation
    const payoutNum = parseFloat(formData.payout);
    if (!formData.payout || isNaN(payoutNum)) {
      newErrors.payout = 'Payout amount is required';
    } else if (payoutNum <= 0) {
      newErrors.payout = 'Payout amount must be greater than 0';
    } else if (payoutNum > 1000000) {
      newErrors.payout = 'Payout amount cannot exceed 1,000,000';
    }

    // Offer Link validation
    if (!formData.link || formData.link.trim() === '') {
      newErrors.link = 'Offer link is required';
    } else {
      try {
        const url = new URL(formData.link.trim());
        if (!['http:', 'https:'].includes(url.protocol)) {
          newErrors.link = 'Offer link must start with http:// or https://';
        }
      } catch (err) {
        newErrors.link = 'Please enter a valid URL (e.g., https://example.com/offer)';
      }
    }

    // Offer Caps validation
    const capsNum = parseInt(formData.caps);
    if (!formData.caps || isNaN(capsNum)) {
      newErrors.caps = 'Offer caps are required';
    } else if (capsNum <= 0) {
      newErrors.caps = 'Offer caps must be greater than 0';
    } else if (capsNum > 9999999) {
      newErrors.caps = 'Offer caps cannot exceed 9,999,999';
    }

    // Payment Time validation
    if (!formData.payment_time || typeof formData.payment_time !== 'string' || formData.payment_time.trim() === '') {
      newErrors.payment_time = 'Payment time is required';
    } else {
      const paymentTimeLower = formData.payment_time.toLowerCase();
      const hasTimeUnit = paymentTimeLower.includes('day') || 
                         paymentTimeLower.includes('days') || 
                         paymentTimeLower.includes('month') || 
                         paymentTimeLower.includes('months') || 
                         paymentTimeLower.includes('year') || 
                         paymentTimeLower.includes('years') ||
                         paymentTimeLower.includes('hour') ||
                         paymentTimeLower.includes('hours');
      
      if (!hasTimeUnit) {
        newErrors.payment_time = 'Payment time must include time unit (e.g., days, months, years)';
      }
      
      const hasNumber = /\d/.test(formData.payment_time);
      if (!hasNumber) {
        newErrors.payment_time = 'Payment time must specify duration (e.g., "24 hours", "7 days", "30 days")';
      }
    }

    // Description validation
    if (!formData.discr || typeof formData.discr !== 'string' || formData.discr.trim() === '') {
      newErrors.discr = 'Offer description is required';
    } else if (formData.discr.length < 20) {
      newErrors.discr = 'Please provide a detailed description (minimum 20 characters)';
    } else if (formData.discr.length > 2000) {
      newErrors.discr = 'Description must be less than 2000 characters';
    }

    // Event validation - Check if event is selected
    if (!formData.event || formData.event.trim() === '') {
      newErrors.event = 'Event is required';
    }

    // Advertiser validation
    if (!formData.advertiser) {
      newErrors.advertiser = 'Please select an advertiser';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
    
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      const firstError = Object.keys(errors)[0];
      if (firstError) {
        const errorElement = document.querySelector(`[name="${firstError}"]`);
        if (errorElement) {
          errorElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
          errorElement.focus();
        }
      }
      return;
    }
    
    setLoading(true);

    try {
      const submitData = {
        ...formData,
        name: formData.name.trim(),
        payout: parseFloat(formData.payout),
        caps: parseInt(formData.caps),
        payment_time: formData.payment_time.trim(),
        discr: formData.discr.trim(),
        event: formData.event.trim(),
        event2: formData.event2 ? formData.event2.trim() : '',
        event3: formData.event3 ? formData.event3.trim() : '',
        singlepay: formData.singlepay ? "on" : "off",
        singleip: formData.singleip ? "on" : "off",
        selfrefer: formData.selfrefer ? "on" : "off"
      };

      await axios.post(`${BACKEND_API}/api/admin/offers/create`, submitData);
      alert('Offer Added Successfully');
      navigate('/admin/offers');
    } catch (error) {
      console.error('Error creating offer:', error);
      alert(error.response?.data?.message || 'Failed to create offer');
    } finally {
      setLoading(false);
    }
  };

  const renderError = (fieldName) => {
    if (errors[fieldName]) {
      return <p className="mt-1 text-xs text-red-600">{errors[fieldName]}</p>;
    }
    return null;
  };

  // Helper to get info text about event restrictions
  const getEventInfoText = () => {
    if (formData.event === 'install') {
      return (
        <p className="mt-1 text-xs text-amber-600">
          ⚠️ Note: Since "Install" is selected as Event 1, you cannot select "Install" again in Event 2 or Event 3
        </p>
      );
    }
    return null;
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <div className="flex flex-col flex-1 w-full">
        <main className="h-full pb-16 overflow-y-auto">
          <div className="container px-6 mx-auto grid">
            <h2 className="my-6 text-2xl font-semibold text-gray-800">
              Add Offer
            </h2>

            <form onSubmit={handleSubmit} noValidate>
              <div className="px-6 py-6 mb-8 bg-white rounded-lg shadow-md border border-gray-200">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Offer Name */}
                  <div>
                    <label className="block text-sm mb-2">
                      <span className="text-gray-700 font-medium">Offer Name</span>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={`block w-full mt-1 px-4 py-2.5 text-sm border rounded-lg focus:outline-none transition-all ${
                          errors.name 
                            ? 'border-red-500 focus:border-red-500 focus:ring-red-200' 
                            : 'border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200'
                        }`}
                        placeholder="Enter Offer Name (e.g., 'Summer Banking Campaign')"
                        required
                        disabled={loading}
                      />
                      {renderError('name')}
                    </label>
                  </div>

                  {/* Offer Model */}
                  <div>
                    <label className="block text-sm mb-2">
                      <span className="text-gray-700 font-medium">Offer Model</span>
                      <select
                        name="model"
                        value={formData.model}
                        onChange={handleChange}
                        className="block w-full mt-1 px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none transition-all bg-white"
                        required
                        disabled={loading}
                      >
                        <option value="CPI">CPI</option>
                        <option value="CPR">CPR</option>
                        <option value="CPL">CPL</option>
                        <option value="CPA">CPA</option>
                        <option value="CPD">CPD</option>
                        <option value="CPS">CPS</option>
                        <option value="KPI">KPI</option>
                      </select>
                    </label>
                  </div>

                  {/* Offer Link */}
                  <div>
                    <label className="block text-sm mb-2">
                      <span className="text-gray-700 font-medium">Offer Link</span>
                      <input
                        type="url"
                        name="link"
                        value={formData.link}
                        onChange={handleChange}
                        className={`block w-full mt-1 px-4 py-2.5 text-sm border rounded-lg focus:outline-none transition-all ${
                          errors.link 
                            ? 'border-red-500 focus:border-red-500 focus:ring-red-200' 
                            : 'border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200'
                        }`}
                        placeholder="https://example.com/offer"
                        required
                        disabled={loading}
                      />
                      {renderError('link')}
                    </label>
                  </div>

                  {/* Offer Category */}
                  <div>
                    <label className="block text-sm mb-2">
                      <span className="text-gray-700 font-medium">Offer Category</span>
                      <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        className="block w-full mt-1 px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none transition-all bg-white"
                        required
                        disabled={loading}
                      >
                        <option value="Banking">Banking</option>
                        <option value="Finance">Finance</option>
                        <option value="Insurance">Insurance</option>
                        <option value="Gaming">Gaming</option>
                        <option value="Video">Video</option>
                        <option value="Audio">Audio</option>
                        <option value="Website">Website</option>
                        <option value="Registration">Registration</option>
                      </select>
                    </label>
                  </div>

                  {/* Payout Amount */}
                  <div>
                    <label className="block text-sm mb-2">
                      <span className="text-gray-700 font-medium">Payout Amount</span>
                      <div className="relative mt-1">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <span className="text-gray-500">₹</span>
                        </div>
                        <input
                          type="number"
                          name="payout"
                          value={formData.payout}
                          onChange={handleChange}
                          className={`block w-full pl-8 pr-4 py-2.5 text-sm border rounded-lg focus:outline-none transition-all ${
                            errors.payout 
                              ? 'border-red-500 focus:border-red-500 focus:ring-red-200' 
                              : 'border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200'
                          }`}
                          placeholder="0.00"
                          step="0.01"
                          min="0.01"
                          required
                          disabled={loading}
                        />
                      </div>
                      {renderError('payout')}
                    </label>
                  </div>

                  {/* Payment Time */}
                  <div>
                    <label className="block text-sm mb-2">
                      <span className="text-gray-700 font-medium">Payment Time</span>
                      <input
                        type="text"
                        name="payment_time"
                        value={formData.payment_time}
                        onChange={handleChange}
                        className={`block w-full mt-1 px-4 py-2.5 text-sm border rounded-lg focus:outline-none transition-all ${
                          errors.payment_time 
                            ? 'border-red-500 focus:border-red-500 focus:ring-red-200' 
                            : 'border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200'
                        }`}
                        placeholder="e.g., 24-48 hours, 7 days, 30 days"
                        required
                        disabled={loading}
                      />
                      {renderError('payment_time')}
                    </label>
                  </div>

                  {/* Event 1 - Required */}
                  <div>
                    <label className="block text-sm mb-2">
                      <span className="text-gray-700 font-medium">Event 1 (Required)</span>
                      <select
                        name="event"
                        value={formData.event}
                        onChange={(e) => handleEventChange('event', e.target.value)}
                        className={`block w-full mt-1 px-4 py-2.5 text-sm border rounded-lg focus:outline-none transition-all bg-white ${
                          errors.event 
                            ? 'border-red-500 focus:border-red-500 focus:ring-red-200' 
                            : 'border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200'
                        }`}
                        required
                        disabled={loading}
                      >
                        {eventOptions.map(option => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                      {renderError('event')}
                    </label>
                  </div>

                  {/* Event 2 - Exclude Install if Event 1 is Install */}
                  <div>
                    <label className="block text-sm mb-2">
                      <span className="text-gray-700 font-medium">
                        Event 2 (Optional)
                        {formData.event === 'install' && (
                          <span className="ml-2 text-xs text-amber-600">(Install option removed)</span>
                        )}
                      </span>
                      <select
                        name="event2"
                        value={formData.event2}
                        onChange={(e) => handleEventChange('event2', e.target.value)}
                        className="block w-full mt-1 px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none transition-all bg-white"
                        disabled={loading || !formData.event}
                      >
                        {getAvailableEvents(formData.event === 'install').map(option => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  {/* Event 3 - Exclude Install if Event 1 is Install */}
                  <div>
                    <label className="block text-sm mb-2">
                      <span className="text-gray-700 font-medium">
                        Event 3 (Optional)
                        {formData.event === 'install' && (
                          <span className="ml-2 text-xs text-amber-600">(Install option removed)</span>
                        )}
                      </span>
                      <select
                        name="event3"
                        value={formData.event3}
                        onChange={(e) => handleEventChange('event3', e.target.value)}
                        className="block w-full mt-1 px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none transition-all bg-white"
                        disabled={loading || !formData.event}
                      >
                        {getAvailableEvents(formData.event === 'install').map(option => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                      {getEventInfoText()}
                    </label>
                  </div>

                  {/* Auto Approval */}
                  <div>
                    <label className="block text-sm mb-2">
                      <span className="text-gray-700 font-medium">Auto Approval</span>
                      <select
                        name="auto_approve"
                        value={formData.auto_approve}
                        onChange={handleChange}
                        className="block w-full mt-1 px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none transition-all bg-white"
                        required
                        disabled={loading}
                      >
                        <option value="yes">Yes</option>
                        <option value="no">No</option>
                      </select>
                    </label>
                  </div>

                  {/* Offer Caps */}
                  <div>
                    <label className="block text-sm mb-2">
                      <span className="text-gray-700 font-medium">Offer Caps</span>
                      <input
                        type="number"
                        name="caps"
                        value={formData.caps}
                        onChange={handleChange}
                        className={`block w-full mt-1 px-4 py-2.5 text-sm border rounded-lg focus:outline-none transition-all ${
                          errors.caps 
                            ? 'border-red-500 focus:border-red-500 focus:ring-red-200' 
                            : 'border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200'
                        }`}
                        placeholder="Enter maximum conversions"
                        min="1"
                        required
                        disabled={loading}
                      />
                      {renderError('caps')}
                    </label>
                  </div>

                  {/* Select Advertiser */}
                  <div>
                    <label className="block text-sm mb-2">
                      <span className="text-gray-700 font-medium">Select Advertiser</span>
                      <select
                        name="advertiser"
                        value={formData.advertiser}
                        onChange={handleChange}
                        className={`block w-full mt-1 px-4 py-2.5 text-sm border rounded-lg focus:outline-none transition-all bg-white ${
                          errors.advertiser 
                            ? 'border-red-500 focus:border-red-500 focus:ring-red-200' 
                            : 'border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200'
                        }`}
                        required
                        disabled={loading || advertisers.length === 0}
                      >
                        <option value="">Select an advertiser</option>
                        {advertisers.map((adv) => (
                          <option key={adv.id} value={adv.advertiser}>
                            {adv.advertiser}
                          </option>
                        ))}
                      </select>
                      {renderError('advertiser')}
                    </label>
                  </div>

                  {/* Offer Description - Full Width */}
                  <div className="md:col-span-2">
                    <label className="block text-sm mb-2">
                      <span className="text-gray-700 font-medium">Offer Description</span>
                      <textarea
                        name="discr"
                        value={formData.discr}
                        onChange={handleChange}
                        className={`block w-full mt-1 px-4 py-3 text-sm border rounded-lg focus:outline-none transition-all resize-none ${
                          errors.discr 
                            ? 'border-red-500 focus:border-red-500 focus:ring-red-200' 
                            : 'border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200'
                        }`}
                        required
                        disabled={loading}
                        rows="4"
                        placeholder="Describe the offer details, requirements, and any special instructions in detail..."
                      />
                      {renderError('discr')}
                    </label>
                  </div>

                  {/* Checkbox Section */}
                  <div className="md:col-span-2">
                    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <label className="flex items-center">
                          <input
                            type="checkbox"
                            name="singlepay"
                            checked={formData.singlepay}
                            onChange={handleChange}
                            className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 disabled:opacity-50"
                            disabled={loading}
                          />
                          <span className="ml-2 text-sm text-gray-700">One PayTm One Time</span>
                        </label>

                        <label className="flex items-center">
                          <input
                            type="checkbox"
                            name="singleip"
                            checked={formData.singleip}
                            onChange={handleChange}
                            className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 disabled:opacity-50"
                            disabled={loading}
                          />
                          <span className="ml-2 text-sm text-gray-700">One IP One Time</span>
                        </label>

                        <label className="flex items-center">
                          <input
                            type="checkbox"
                            name="selfrefer"
                            checked={formData.selfrefer}
                            onChange={handleChange}
                            className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 disabled:opacity-50"
                            disabled={loading}
                          />
                          <span className="ml-2 text-sm text-gray-700">Self Refer</span>
                        </label>
                      </div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="md:col-span-2 pt-4">
                    <button
                      type="submit"
                      disabled={loading}
                      className="px-6 py-3 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all w-full md:w-auto"
                    >
                      {loading ? (
                        <span className="flex items-center justify-center">
                          <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          Submitting...
                        </span>
                      ) : (
                        'Submit Offer'
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
};

export default CreateOfferPage;
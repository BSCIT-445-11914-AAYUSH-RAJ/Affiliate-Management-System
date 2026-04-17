// TrackingLinkPage.jsx
import React, { useState, useEffect } from 'react';
import { useParams } from "react-router-dom";
import api from '../../../api';
const TrackingLinkPage = () => {
    const { id } = useParams();
  const [record, setRecord] = useState({
    id: '',
    offer_name: '',
    offer_model: '',
    offer_category: '',
    payout_amount: '',
    payment_time: '',
    event: '',
    event2: '',
    event3: '',
    offer_caps: '',
    description: ''
  });
  const [trackingLink, setTrackingLink] = useState('');
  const [copiedField, setCopiedField] = useState(null);
  const [showCopyToast, setShowCopyToast] = useState(false);
  
  // Domain and user ID would typically come from props or context
const domain = "http://localhost:3000";
const user = JSON.parse(localStorage.getItem("user"));
const userId = user?.id;

 



useEffect(() => {
  const fetchOffer = async () => {
    try {
      const res = await api.get(`/api/publisher/offers/${id}`);

      const data = res.data; // ✅ axios gives data directly

      console.log("Fetched Offer Data:", data);

      setRecord(data);

      // ✅ your required format
      setTrackingLink(`${domain}/c?o=${data.id}&a=${userId}`);

    } catch (error) {
      console.error("Failed to fetch offer:", error);
    }
  };

  fetchOffer();
}, [id, userId]);
console.log("Tracking Link:", trackingLink);
  const handleCopy = (field, value) => {
    navigator.clipboard.writeText(value)
      .then(() => {
        setCopiedField(field);
        setShowCopyToast(true);
        
        // Auto hide toast after 2 seconds
        setTimeout(() => {
          setShowCopyToast(false);
          setCopiedField(null);
        }, 2000);
      })
      .catch(err => {
        console.error('Failed to copy: ', err);
      });
  };
  
  const renderField = (label, field, value, isTextarea = false) => (
    <div className="mb-6">
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <div className="relative">
        {isTextarea ? (
          <textarea
            className="w-full px-4 py-3 text-gray-700 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 resize-none"
            value={value}
            rows="4"
            readOnly
          />
        ) : (
          <input
            type="text"
            className="w-full px-4 py-3 text-gray-700 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
            value={value}
            readOnly
          />
        )}
        <button
          onClick={() => handleCopy(field, value)}
          className={`absolute right-3 top-3 p-2 rounded-md transition-all duration-200 ${
            copiedField === field 
              ? 'bg-green-100 text-green-600' 
              : 'bg-gray-100 text-gray-500 hover:bg-gray-200 hover:text-purple-600'
          }`}
          title="Copy to clipboard"
        >
          {copiedField === field ? (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
            </svg>
          ) : (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            Offer Tracking Details
          </h1>
          <p className="text-gray-600">
            View and copy your offer tracking information
          </p>
        </div>

        {/* Main Form Card */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="p-6 md:p-8">
            {/* Offer Information Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {renderField('Offer ID', 'offer_id', record.id)}
              {renderField('Offer Name', 'offer_name', record.offer_name)}
              {renderField('Offer Model', 'offer_model', record.offer_model)}
              {renderField('Offer Category', 'offer_category', record.offer_category)}
              {renderField('Payout Amount', 'payout_amount', record.payout_amount)}
              {renderField('Payment Time', 'payment_time', record.payment_time)}
              {renderField('Event', 'event', record.event)}
            </div>

            {/* Conditional Event Fields */}
            {record.event2 && (
              <div className="mb-6">
                {renderField('Event 2', 'event2', record.event2)}
              </div>
            )}
            
            {record.event3 && (
              <div className="mb-6">
                {renderField('Event 3', 'event3', record.event3)}
              </div>
            )}

            {/* Offer Caps */}
            {renderField('Offer Caps', 'offer_caps', record.offer_caps)}

            {/* Description */}
            {renderField('Offer Description', 'description', record.description, true)}

            {/* Tracking Link Section with Highlight */}
            <div className="mt-8 pt-8 border-t border-gray-200">
              <div className="mb-6">
                <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                  <svg className="w-5 h-5 mr-2 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                  </svg>
                  Tracking Link
                </h2>
                <div className="relative">
                  <input
                    type="text"
                    className="w-full px-4 py-4 pr-16 bg-purple-50 text-purple-700 border-2 border-purple-300 rounded-lg font-mono text-sm focus:outline-none focus:border-purple-500 transition-colors duration-200"
                    value={trackingLink}
                    readOnly
                  />
                  <button
                    onClick={() => handleCopy('tracking_link', trackingLink)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-md transition-colors duration-200 flex items-center"
                  >
                    {copiedField === 'tracking_link' ? (
                      <>
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                        Copied
                      </>
                    ) : (
                      <>
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                        Copy Link
                      </>
                    )}
                  </button>
                </div>
                <p className="mt-2 text-sm text-gray-500">
                  Use this link to track conversions for this offer
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Copy Success Toast */}
        {showCopyToast && (
          <div className="fixed bottom-4 right-4 animate-fade-in-up">
            <div className="bg-green-500 text-white px-4 py-3 rounded-lg shadow-lg flex items-center">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
              <span>Copied to clipboard!</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TrackingLinkPage;
import React, { useState, useEffect } from "react";

const Postback = () => {
  const [advertisers, setAdvertisers] = useState([
    { id: 1, name: "aayush", email: "aayush@example.com", status: "active" },
    { id: 2, name: "Google Ads", email: "ads@google.com", status: "active" },
    { id: 3, name: "Facebook Ads", email: "ads@facebook.com", status: "inactive" },
    { id: 4, name: "Amazon Ads", email: "ads@amazon.com", status: "active" },
    { id: 5, name: "Microsoft Ads", email: "ads@microsoft.com", status: "active" },
  ]);

  const [selectedAdvertiser, setSelectedAdvertiser] = useState("");
  const [postbackData, setPostbackData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  // Sample postback URLs structure
  const postbackTemplates = {
    "aayush@example.com": {
      clickPostback: "http://yourdomain.com/postback?cid={click_id}&payout={payout}",
      conversionPostback: "http://yourdomain.com/conversion?cid={click_id}&status={status}",
      impressionPostback: "http://yourdomain.com/impression?aid={affiliate_id}&cid={campaign_id}",
      token: "aayush_secure_token_2026",
      parameters: ["click_id", "payout", "status", "affiliate_id", "campaign_id"]
    },
    "ads@google.com": {
      clickPostback: "https://google.com/track?click={click_id}&value={amount}",
      conversionPostback: "https://google.com/conv?click={click_id}&status={conversion_status}",
      impressionPostback: null,
      token: "google_token_xyz123",
      parameters: ["click_id", "amount", "conversion_status"]
    },
    "ads@facebook.com": {
      clickPostback: "https://facebook.com/pixel?event=click&id={click_id}",
      conversionPostback: "https://facebook.com/pixel?event=conversion&value={value}",
      impressionPostback: "https://facebook.com/pixel?event=view&id={impression_id}",
      token: "fb_token_abc456",
      parameters: ["click_id", "value", "impression_id"]
    }
  };

  const filteredAdvertisers = advertisers.filter(advertiser =>
    advertiser.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    advertiser.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedAdvertiser) {
      alert("Please select an advertiser");
      return;
    }

    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const selectedEmail = selectedAdvertiser;
      const data = postbackTemplates[selectedEmail];
      
      if (data) {
        setPostbackData({
          ...data,
          advertiserEmail: selectedEmail,
          advertiserName: advertisers.find(a => a.email === selectedEmail)?.name || "Unknown"
        });
      } else {
        setPostbackData({
          advertiserEmail: selectedEmail,
          advertiserName: advertisers.find(a => a.email === selectedEmail)?.name || "Unknown",
          clickPostback: "No postback URL configured",
          conversionPostback: "No postback URL configured",
          impressionPostback: null,
          token: "Not configured",
          parameters: []
        });
      }
      
      setIsLoading(false);
    }, 500);
  };

  const handleCopyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
      .then(() => {
        alert("Copied to clipboard!");
      })
      .catch(err => {
        console.error('Failed to copy:', err);
      });
  };

  const handleTestPostback = (url) => {
    if (url && !url.includes("No postback")) {
      alert(`Testing postback URL:\n${url}\n\nIn a real scenario, this would send a test request to verify the endpoint.`);
    } else {
      alert("No valid postback URL to test");
    }
  };

  const formatPostbackUrl = (url) => {
    if (!url || url.includes("No postback")) return url;
    
    // Replace parameters with colored spans for better visibility
    const parts = url.split(/({.*?})/);
    return parts.map((part, index) => {
      if (part.startsWith('{') && part.endsWith('}')) {
        return <span key={index} className="text-blue-600 font-medium">{part}</span>;
      }
      return part;
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="p-4 md:p-6">
        {/* Header Section */}
        <div className="mb-6 md:mb-8">
          <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">Postback Management</h1>
          <p className="text-gray-600 mt-1">Retrieve and manage advertiser postback URLs</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Advertisers</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{advertisers.length}</p>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">
                  {advertisers.filter(a => a.status === 'active').length}
                </p>
              </div>
              <div className="p-3 bg-green-50 rounded-lg">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Configured</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">
                  {Object.keys(postbackTemplates).length}
                </p>
              </div>
              <div className="p-3 bg-purple-50 rounded-lg">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending Setup</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">
                  {advertisers.length - Object.keys(postbackTemplates).length}
                </p>
              </div>
              <div className="p-3 bg-yellow-50 rounded-lg">
                <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Select Advertiser Form */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-6">
          <div className="p-5 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900">Get Postback URLs</h2>
            <p className="text-sm text-gray-600 mt-1">Select an advertiser to retrieve their postback configuration</p>
          </div>
          
          <form onSubmit={handleSubmit} className="p-5">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Left Column - Search and Select */}
              <div>
                <div className="mb-4">
                  <label className="block mb-2 text-sm font-medium text-gray-700">
                    Search Advertisers
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Search by name or email..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                    <svg className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                </div>

                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-700">
                    Select Advertiser <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={selectedAdvertiser}
                    onChange={(e) => setSelectedAdvertiser(e.target.value)}
                    className="w-full px-4 py-3 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                    required
                  >
                    <option value="">Choose an advertiser...</option>
                    {filteredAdvertisers.map(advertiser => (
                      <option key={advertiser.id} value={advertiser.email}>
                        {advertiser.name} ({advertiser.email}) - {advertiser.status}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mt-6">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="px-5 py-3 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      <div className="flex items-center">
                        <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Loading...
                      </div>
                    ) : (
                      "Get Postback URLs"
                    )}
                  </button>
                </div>
              </div>

              {/* Right Column - Quick Help */}
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-start">
                  <svg className="w-5 h-5 text-blue-600 mt-0.5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <h4 className="text-sm font-medium text-blue-800">What are Postback URLs?</h4>
                    <ul className="mt-2 text-sm text-blue-700 space-y-2">
                      <li className="flex items-start">
                        <span className="text-blue-600 mr-2">•</span>
                        <span>Postback URLs allow advertisers to send conversion data back to your system</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-blue-600 mr-2">•</span>
                        <span>Click postback: Tracks when users click on affiliate links</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-blue-600 mr-2">•</span>
                        <span>Conversion postback: Tracks successful conversions/sales</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-blue-600 mr-2">•</span>
                        <span>Impression postback: Tracks ad views (if applicable)</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </form>
        </div>

        {/* Postback Results */}
        {postbackData && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-6">
            <div className="p-5 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">
                    Postback Configuration for {postbackData.advertiserName}
                  </h2>
                  <p className="text-sm text-gray-600 mt-1">{postbackData.advertiserEmail}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleCopyToClipboard(JSON.stringify(postbackData, null, 2))}
                    className="px-4 py-2 text-sm font-medium text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition duration-150"
                  >
                    Copy All
                  </button>
                </div>
              </div>
            </div>

            <div className="p-5 space-y-6">
              {/* Security Token */}
              <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center">
                      <svg className="w-5 h-5 text-yellow-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                      <span className="text-sm font-medium text-yellow-800">Security Token</span>
                    </div>
                    <div className="mt-2 font-mono text-sm bg-yellow-100 p-3 rounded border border-yellow-200">
                      {postbackData.token}
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopyToClipboard(postbackData.token)}
                    className="px-3 py-1.5 text-xs font-medium text-yellow-700 border border-yellow-300 rounded-lg hover:bg-yellow-100 transition duration-150"
                  >
                    Copy Token
                  </button>
                </div>
              </div>

              {/* Postback URLs */}
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-semibold text-gray-900 flex items-center">
                      <svg className="w-4 h-4 text-green-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
                      </svg>
                      Click Postback URL
                    </h3>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleCopyToClipboard(postbackData.clickPostback)}
                        className="px-3 py-1 text-xs font-medium text-blue-600 border border-blue-300 rounded-lg hover:bg-blue-50 transition duration-150"
                      >
                        Copy URL
                      </button>
                      <button
                        onClick={() => handleTestPostback(postbackData.clickPostback)}
                        className="px-3 py-1 text-xs font-medium text-green-600 border border-green-300 rounded-lg hover:bg-green-50 transition duration-150"
                      >
                        Test
                      </button>
                    </div>
                  </div>
                  <div className="font-mono text-sm bg-gray-50 p-3 rounded border border-gray-200 overflow-x-auto">
                    {formatPostbackUrl(postbackData.clickPostback)}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-semibold text-gray-900 flex items-center">
                      <svg className="w-4 h-4 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Conversion Postback URL
                    </h3>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleCopyToClipboard(postbackData.conversionPostback)}
                        className="px-3 py-1 text-xs font-medium text-blue-600 border border-blue-300 rounded-lg hover:bg-blue-50 transition duration-150"
                      >
                        Copy URL
                      </button>
                      <button
                        onClick={() => handleTestPostback(postbackData.conversionPostback)}
                        className="px-3 py-1 text-xs font-medium text-green-600 border border-green-300 rounded-lg hover:bg-green-50 transition duration-150"
                      >
                        Test
                      </button>
                    </div>
                  </div>
                  <div className="font-mono text-sm bg-gray-50 p-3 rounded border border-gray-200 overflow-x-auto">
                    {formatPostbackUrl(postbackData.conversionPostback)}
                  </div>
                </div>

                {postbackData.impressionPostback && (
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-sm font-semibold text-gray-900 flex items-center">
                        <svg className="w-4 h-4 text-purple-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                        Impression Postback URL
                      </h3>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleCopyToClipboard(postbackData.impressionPostback)}
                          className="px-3 py-1 text-xs font-medium text-blue-600 border border-blue-300 rounded-lg hover:bg-blue-50 transition duration-150"
                        >
                          Copy URL
                        </button>
                        <button
                          onClick={() => handleTestPostback(postbackData.impressionPostback)}
                          className="px-3 py-1 text-xs font-medium text-green-600 border border-green-300 rounded-lg hover:bg-green-50 transition duration-150"
                        >
                          Test
                        </button>
                      </div>
                    </div>
                    <div className="font-mono text-sm bg-gray-50 p-3 rounded border border-gray-200 overflow-x-auto">
                      {formatPostbackUrl(postbackData.impressionPostback)}
                    </div>
                  </div>
                )}
              </div>

              {/* Available Parameters */}
              <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center">
                  <svg className="w-4 h-4 text-gray-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  Available Parameters
                </h3>
                <div className="flex flex-wrap gap-2">
                  {postbackData.parameters.map((param, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full"
                    >
                      {param}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-gray-600 mt-3">
                  Wrap parameters in curly braces: {'{parameter_name}'}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition duration-150 group">
              <div className="p-3 bg-blue-100 rounded-lg mb-3 group-hover:bg-blue-200">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </div>
              <span className="text-sm font-medium text-gray-900">Add New Advertiser</span>
              <span className="text-xs text-gray-500 mt-1">Setup postback</span>
            </button>

            <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:border-green-300 hover:bg-green-50 transition duration-150 group">
              <div className="p-3 bg-green-100 rounded-lg mb-3 group-hover:bg-green-200">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                </svg>
              </div>
              <span className="text-sm font-medium text-gray-900">Bulk Configuration</span>
              <span className="text-xs text-gray-500 mt-1">Multiple advertisers</span>
            </button>

            <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 transition duration-150 group">
              <div className="p-3 bg-purple-100 rounded-lg mb-3 group-hover:bg-purple-200">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span className="text-sm font-medium text-gray-900">Test All URLs</span>
              <span className="text-xs text-gray-500 mt-1">Validate endpoints</span>
            </button>

            <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:border-orange-300 hover:bg-orange-50 transition duration-150 group">
              <div className="p-3 bg-orange-100 rounded-lg mb-3 group-hover:bg-orange-200">
                <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </div>
              <span className="text-sm font-medium text-gray-900">Generate Report</span>
              <span className="text-xs text-gray-500 mt-1">Postback analytics</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Postback;
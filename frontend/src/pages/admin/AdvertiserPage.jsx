// AdvertiserPage.jsx
import React, { useState } from 'react';
import axios from "axios";
import { useEffect } from 'react';

const BACKEND_API = import.meta.env.VITE_BACKEND_API_URL;

function AdvertiserPage() {
  const [advertisers, setAdvertisers] = useState([]);
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [editingAdvertiser, setEditingAdvertiser] = useState(null);
  const [editFormData, setEditFormData] = useState({
    advertiser: '',
    email: ''
  });

  const [newAdvertiser, setNewAdvertiser] = useState({
    advertiser: '',
    email: ''
  });

  // Fetch offers from API
  useEffect(() => {
    fetchOffers();
  }, []);


  console.log('Advertisers', advertisers)
  const fetchOffers = async () => {
    try {
      const response = await axios.get(`${BACKEND_API}/api/admin/offers`);
      console.log(response.data);
      setOffers(response.data.offers);
    } catch (error) {
      console.error('Error fetching offers:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdvertisers();
  }, []);

  const fetchAdvertisers = async () => {
    try {
      const response = await axios.get(`${BACKEND_API}/api/advertisers/all`);
      setAdvertisers(response.data);
    } catch (err) {
      console.error("Error fetching advertisers:", err);
    }
  };

  // Validation function for advertiser form
  const validateAdvertiser = (advertiserData, isEdit = false) => {
    const newErrors = {};

// Advertiser Name validation
if (!advertiserData.advertiser || advertiserData.advertiser.trim() === '') {
  newErrors.advertiser = 'Advertiser name is required';
} else if (advertiserData.advertiser.length < 2) {
  newErrors.advertiser = 'Advertiser name must be at least 2 characters long';
} else if (advertiserData.advertiser.length > 100) {
  newErrors.advertiser = 'Advertiser name must be less than 100 characters';
} else if (!/^[A-Za-z\s]+$/.test(advertiserData.advertiser)) {
  newErrors.advertiser = 'Advertiser name must contain only letters (no numbers or special characters)';
}
    // Email validation
    if (!advertiserData.email || advertiserData.email.trim() === '') {
      newErrors.email = 'Email address is required';
    } else {
      const emailRegex = /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/;
      if (!emailRegex.test(advertiserData.email)) {
        newErrors.email = 'Please enter a valid email address (e.g., name@company.com)';
      } else if (advertiserData.email.length > 255) {
        newErrors.email = 'Email address must be less than 255 characters';
      }
      
      // Check for duplicate email (excluding current editing advertiser)
      const isDuplicate = advertisers.some(adv => 
        adv.email.toLowerCase() === advertiserData.email.toLowerCase() && 
        (!isEdit || adv.id !== editingAdvertiser?.id)
      );
      
      if (isDuplicate) {
        newErrors.email = 'This email address is already registered';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateAdvertiser(newAdvertiser)) {
      // Scroll to first error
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
      const { data } = await axios.post(
        `${BACKEND_API}/api/advertisers`,
        {
          advertiser: newAdvertiser.advertiser.trim(),
          email: newAdvertiser.email.trim().toLowerCase(),
        },
      );

      setAdvertisers((prev) => [...prev, data.advertiser]);
      alert("Advertiser Added Successfully");
      setNewAdvertiser({ advertiser: "", email: "" });
      setErrors({});
    } catch (err) {
      const errorMessage = err.response?.data?.message || "Failed to add advertiser";
      alert(errorMessage);
      
      // Handle duplicate email error
      if (err.response?.data?.message?.includes('duplicate') || 
          err.response?.data?.message?.includes('email')) {
        setErrors({ email: 'This email address is already registered' });
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, advertiserName) => {
    if (window.confirm(`Are you sure you want to delete "${advertiserName}"? This action cannot be undone.`)) {
      try {
        await axios.delete(`${BACKEND_API}/api/advertisers/${id}`);
        const updatedAdvertisers = advertisers.filter(adv => adv.id !== id);
        setAdvertisers(updatedAdvertisers);
        alert('Advertiser Deleted Successfully');
      } catch (error) {
        console.error('Error deleting advertiser:', error);
        alert(error.response?.data?.message || 'Failed to delete advertiser');
      }
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      // Update status in backend
      await axios.put(`${BACKEND_API}/api/advertisers/status/${id}`, { status: newStatus });
      
      const updatedAdvertisers = advertisers.map(adv => 
        adv.id === id ? { ...adv, status: newStatus } : adv
      );
      setAdvertisers(updatedAdvertisers);
      alert(`Status updated to ${newStatus}`);
    } catch (error) {
      console.error('Error updating status:', error);
      alert('Failed to update status');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
    
    setNewAdvertiser(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleEditClick = (advertiser) => {
    setEditingAdvertiser(advertiser);
    setEditFormData({
      advertiser: advertiser.advertiser,
      email: advertiser.email
    });
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateAdvertiser(editFormData, true)) {
      const firstError = Object.keys(errors)[0];
      if (firstError) {
        const errorElement = document.querySelector(`[name="edit_${firstError}"]`);
        if (errorElement) {
          errorElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
          errorElement.focus();
        }
      }
      return;
    }

    try {
      await axios.put(`${BACKEND_API}/api/advertisers/${editingAdvertiser.id}`, {
        advertiser: editFormData.advertiser.trim(),
        email: editFormData.email.trim().toLowerCase()
      });

      const updatedAdvertisers = advertisers.map(adv =>
        adv.id === editingAdvertiser.id
          ? { ...adv, advertiser: editFormData.advertiser.trim(), email: editFormData.email.trim().toLowerCase() }
          : adv
      );
      setAdvertisers(updatedAdvertisers);
      setEditingAdvertiser(null);
      setErrors({});
      alert('Advertiser Updated Successfully');
    } catch (error) {
      console.error('Error updating advertiser:', error);
      alert(error.response?.data?.message || 'Failed to update advertiser');
    }
  };

  // Filter advertisers based on search and status
  const filteredAdvertisers = advertisers.filter(adv => {
    const matchesSearch = adv.advertiser.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         adv.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All Status' || adv.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Stats calculation
  const totalAdvertisers = advertisers.length;
  const activeAdvertisers = advertisers.filter(adv => adv.status === 'Active').length;
  const totalCampaigns = offers.length;

  // Helper function to render error message
  const renderError = (fieldName, isEdit = false) => {
    if (errors[fieldName]) {
      return <p className="mt-1 text-xs text-red-600">{errors[fieldName]}</p>;
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="p-4 md:p-6">
        {/* Header Section */}
        <div className="mb-6 md:mb-8">
          <h1 className="text-2xl font-bold md:text-3xl">Advertiser Management</h1>
          <p className="text-gray-600 mt-1">Manage and track all your advertising partners</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 gap-4 mb-6 md:grid-cols-3 md:gap-6 md:mb-8">
          <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Advertisers</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{totalAdvertisers}</p>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Advertisers</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{activeAdvertisers}</p>
              </div>
              <div className="p-3 bg-green-50 rounded-lg">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Campaigns</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{totalCampaigns}</p>
              </div>
              <div className="p-3 bg-purple-50 rounded-lg">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Add Advertiser Form */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-6 md:mb-8">
          <div className="p-5 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900">Add New Advertiser</h2>
          </div>
          <form onSubmit={handleSubmit} className="p-5">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">
                  Advertiser Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  className={`w-full px-4 py-3 text-sm border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200 ${
                    errors.advertiser ? 'border-red-500' : 'border-gray-300'
                  }`}
                  name="advertiser"
                  placeholder="Enter advertiser name"
                  value={newAdvertiser.advertiser}
                  onChange={handleInputChange}
                  disabled={loading}
                />
                {renderError('advertiser')}
              </div>
              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  className={`w-full px-4 py-3 text-sm border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200 ${
                    errors.email ? 'border-red-500' : 'border-gray-300'
                  }`}
                  name="email"
                  placeholder="advertiser@company.com"
                  value={newAdvertiser.email}
                  onChange={handleInputChange}
                  disabled={loading}
                />
                {renderError('email')}
              </div>
            </div>
            <div className="mt-6">
              <button
                type="submit"
                disabled={loading}
                className="px-5 py-3 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <div className="flex items-center">
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Adding...
                  </div>
                ) : (
                  <div className="flex items-center">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    Add Advertiser
                  </div>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Edit Advertiser Modal */}
        {editingAdvertiser && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">Edit Advertiser</h3>
              </div>
              <form onSubmit={handleEditSubmit} className="p-6">
                <div className="space-y-4">
                  <div>
                    <label className="block mb-2 text-sm font-medium text-gray-700">
                      Advertiser Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      className={`w-full px-4 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                        errors.advertiser ? 'border-red-500' : 'border-gray-300'
                      }`}
                      name="edit_advertiser"
                      value={editFormData.advertiser}
                      onChange={(e) => {
                        setEditFormData({ ...editFormData, advertiser: e.target.value });
                        if (errors.advertiser) setErrors({ ...errors, advertiser: '' });
                      }}
                    />
                    {renderError('advertiser')}
                  </div>
                  <div>
                    <label className="block mb-2 text-sm font-medium text-gray-700">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      className={`w-full px-4 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                        errors.email ? 'border-red-500' : 'border-gray-300'
                      }`}
                      name="edit_email"
                      value={editFormData.email}
                      onChange={(e) => {
                        setEditFormData({ ...editFormData, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: '' });
                      }}
                    />
                    {renderError('email')}
                  </div>
                </div>
                <div className="mt-6 flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingAdvertiser(null);
                      setErrors({});
                    }}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700"
                  >
                    Update
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Advertisers Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-5 border-b border-gray-100">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <h2 className="text-lg font-semibold text-gray-900 mb-2 md:mb-0">Advertisers List</h2>
              <div className="flex items-center space-x-2">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search advertisers..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                  <svg className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <select 
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-4 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option>All Status</option>
                  <option>Active</option>
                  <option>Pending</option>
                  <option>Inactive</option>
                </select>
              </div>
            </div>
          </div>



          {filteredAdvertisers.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Advertiser
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Email
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Campaigns
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredAdvertisers.map((record) => (
                    <tr key={record.id} className="hover:bg-gray-50 transition duration-150">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                            <span className="text-white font-semibold">
                              {record.advertiser.charAt(0).toUpperCase()}
                            </span>
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">
                              {record.advertiser}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{record.email}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <select
  value={record.status}
  onChange={(e) => handleStatusChange(record.id, e.target.value)}
  className={`text-xs font-medium px-3 py-1 rounded-full border focus:outline-none focus:ring-1 focus:ring-blue-500 ${
    record.status === '1'
      ? 'bg-green-50 text-green-700 border-green-200'
      : 'bg-gray-50 text-gray-700 border-gray-200'
  }`}
>
  <option value="1">Active</option>
  <option value="0">Inactive</option>
</select>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          {offers.filter(offer => offer.advertiser === record.advertiser).length}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex items-center space-x-2">
                          <button 
                            onClick={() => handleEditClick(record)}
                            className="text-blue-600 hover:text-blue-900 px-3 py-1 text-sm border border-blue-200 rounded-lg hover:bg-blue-50 transition duration-150"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(record.id, record.advertiser)}
                            className="text-red-600 hover:text-red-900 px-3 py-1 text-sm border border-red-200 rounded-lg hover:bg-red-50 transition duration-150"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-12">
              <svg className="w-16 h-16 mx-auto text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
              <h3 className="mt-4 text-lg font-medium text-gray-900">No advertisers found</h3>
              <p className="mt-1 text-gray-500">
                {searchTerm || statusFilter !== 'All Status' 
                  ? 'No matching advertisers found. Try adjusting your filters.'
                  : 'Get started by adding your first advertiser.'}
              </p>
            </div>
          )}
        </div>

        {/* Footer Note */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500">
            Showing {filteredAdvertisers.length} of {advertisers.length} advertisers
          </p>
        </div>
      </div>
    </div>
  );
}

export default AdvertiserPage;
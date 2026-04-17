// PublisherOffersPage.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import api from '../../../api';


const NewAssignedPage = () => {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [applyingOffer, setApplyingOffer] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All Categories');
  const [modelFilter, setModelFilter] = useState('All Models');
  const [sortBy, setSortBy] = useState('newest');

  useEffect(() => {
    fetchOffers();
  }, []);


  console.log("Applying Offer:", applyingOffer);
  const fetchOffers = async () => {
    try {
     const response = await api.get(
  `/api/publisher/offers/new/assigned`
);

      console.log('Fetched offers:', response.data);
      setOffers(response.data.offers || []);
    } catch (error) {
      console.error('Error fetching offers:', error);
    } finally {
      setLoading(false);
    }
  };


  console.log("Offers",offers)
const handleApply = async (offer) => {
  setApplyingOffer(offer.id);


  try {
   
    const response = await api.post(
      `/api/publisher/offers/apply/${offer.id}`,
      {
        // send full offer data
        offerData: {
          name: offer.name,
          category: offer.category,
          model: offer.model,
          payout: offer.payout,
          event: offer.event,
          event2: offer.event2,
          event3: offer.event3,
          status: "approved"
        }
      }
    );

    if (response.data.success) {
      setOffers(prev =>
        prev.map(o =>
          o.id === offer.id
            ? { ...o, approval_status: response.data.status }
            : o
        )
      );

      alert(response.data.message);
    }
  } catch (error) {
    console.error('Error applying for offer:', error);
    alert(error.response?.data?.message || 'Failed to apply for offer');
  } finally {
    setApplyingOffer(null);
  }
};



 const getStatusButton = (offer) => {
  const status = offer.status; // ✅ use one field only

  if (!status || status === "not_apply") {
    return (
      <button
        onClick={() => handleApply(offer)}
        disabled={applyingOffer === offer.id}
        className="px-4 py-2 text-sm font-medium text-white bg-purple-600 rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {applyingOffer === offer.id ? "Applying..." : "Apply Now"}
      </button>
    );
  }

  if (status === "approved") {
    return (
      <button
        disabled
        className="px-2 py-1 text-green-700 bg-green-100 rounded-full cursor-default"
      >
        Approved
      </button>
    );
  }

  if (status === "rejected") {
    return (
      <button
        disabled
        className="px-2 py-1 text-red-700 bg-red-100 rounded-full cursor-default"
      >
        Rejected
      </button>
    );
  }

  if (status === "pending") {
    return (
      <button
        disabled
        className="px-2 py-1 text-red-700 bg-red-100 rounded-full cursor-default"
      >
        Pending
      </button>
    );
  }

  return null;
};

  // Get unique categories and models for filters
  const categories = ['All Categories', ...new Set(offers.map(offer => offer.category).filter(Boolean))];
  const models = ['All Models', ...new Set(offers.map(offer => offer.model).filter(Boolean))];

  // Filter and sort offers
  const filteredOffers = offers
    .filter(offer => {
      const matchesSearch = 
        offer.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        offer.description?.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = 
        categoryFilter === 'All Categories' || offer.category === categoryFilter;
      
      const matchesModel = 
        modelFilter === 'All Models' || offer.model === modelFilter;
      
      return matchesSearch && matchesCategory && matchesModel;
    })
    .sort((a, b) => {
      switch(sortBy) {
        case 'payout_high':
          return (b.payout || 0) - (a.payout || 0);
        case 'payout_low':
          return (a.payout || 0) - (b.payout || 0);
        case 'name':
          return (a.name || '').localeCompare(b.name || '');
        case 'newest':
          return new Date(b.created_at || 0) - new Date(a.created_at || 0);
        default:
          return 0;
      }
    });

  // Calculate stats
  const totalOffers = offers.length;
  const availableOffers = offers.filter(offer => !offer.approval_status || offer.approval_status === 'not_applied').length;
  const appliedOffers = offers.filter(offer => offer.approval_status === 'not_apply' || offer.approval_status === 'approved').length;

  // Format currency
  const formatCurrency = (amount, currency = 'INR') => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: currency
    }).format(amount);
  };

  // Get category badge color
  const getCategoryColor = (category) => {
    switch(category?.toLowerCase()) {
      case 'finance':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-700 dark:text-blue-100';
      case 'gaming':
        return 'bg-green-100 text-green-800 dark:bg-green-700 dark:text-green-100';
      case 'ecommerce':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-700 dark:text-yellow-100';
      case 'education':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-700 dark:text-purple-100';
      case 'health':
        return 'bg-red-100 text-red-800 dark:bg-red-700 dark:text-red-100';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-100';
    }
  };

  return (
    <div className="flex h-screen  ">
      <main className="h-full pb-16 overflow-y-auto w-full">
        <div className="container grid px-6 mx-auto">
          <h2 className="my-6 text-2xl font-semibold text-gray-700 ">
            Available Offers
          </h2>

          {/* Stats Cards */}
          <div className="grid gap-6 mb-8 md:grid-cols-3">
            <div className="flex items-center p-4  rounded-lg shadow-xs ">
              <div className="p-3 mr-4 text-blue-500 bg-blue-100 rounded-full dark:text-blue-100 dark:bg-blue-500">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <div>
                <p className="mb-2 text-sm font-medium ">
                  Total Offers
                </p>
                <p className="text-lg font-semibold">
                  {totalOffers}
                </p>
              </div>
            </div>

            <div className="flex items-center p-4  rounded-lg shadow-xs ">
              <div className="p-3 mr-4 text-green-500 bg-green-100 rounded-full dark:text-green-100 dark:bg-green-500">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <p className="mb-2 text-sm font-medium ">
                  Available Offers
                </p>
                <p className="text-lg font-semibold ">
                  {availableOffers}
                </p>
              </div>
            </div>

            <div className="flex items-center p-4  rounded-lg shadow-xs ">
              <div className="p-3 mr-4 text-purple-500 bg-purple-100 rounded-full dark:text-purple-100 dark:bg-purple-500">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="mb-2 text-sm font-medium ">
                  Applied Offers
                </p>
                <p className="text-lg font-semibold">
                  {appliedOffers}
                </p>
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="w-full mb-6 rounded-xl bg-white shadow-sm border">
  <div className="p-5">
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

      {/* Search */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Search Offers
        </label>
        <div className="relative">
          <input
            type="text"
            placeholder="Search offers..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full h-10 rounded-lg border pl-10 text-sm focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
          />
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
              clipRule="evenodd"
            />
          </svg>
        </div>
      </div>

      {/* Category */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Category
        </label>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="w-full h-10 rounded-lg border text-sm focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      {/* Model */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Model
        </label>
        <select
          value={modelFilter}
          onChange={(e) => setModelFilter(e.target.value)}
          className="w-full h-10 rounded-lg border text-sm focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
        >
          {models.map((model) => (
            <option key={model} value={model}>
              {model}
            </option>
          ))}
        </select>
      </div>

      {/* Sort */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Sort By
        </label>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="w-full h-10 rounded-lg border text-sm focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
        >
          <option value="newest">Newest First</option>
          <option value="payout_high">Payout (High → Low)</option>
          <option value="payout_low">Payout (Low → High)</option>
          <option value="name">Name A–Z</option>
        </select>
      </div>
    </div>

    {/* Actions */}
    <div className="flex justify-end mt-4">
      <button
        onClick={() => {
          setSearchTerm('');
          setCategoryFilter('All');
          setModelFilter('All');
          setSortBy('newest');
        }}
        className="text-sm text-purple-600 hover:underline"
      >
        Reset Filters
      </button>
    </div>
  </div>
</div>


          {/* Offers Table */}
         <div className="w-full mb-6 rounded-xl border bg-white shadow-sm  dark:border-gray-700">
  <div className="overflow-x-auto">
    <table className="min-w-full text-sm">
      
      {/* TABLE HEADER */}
      <thead className="sticky top-0 z-10  ">
        <tr className="text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400 border-b dark:border-gray-700">
          <th className="px-4 py-3">Offer</th>
          <th className="px-4 py-3">Description</th>
          <th className="px-4 py-3">Category</th>
          <th className="px-4 py-3">Model</th>
          <th className="px-4 py-3">Payout</th>
          <th className="px-4 py-3 text-center">Status</th>
        </tr>
      </thead>

      {/* TABLE BODY */}
      <tbody className="divide-y dark:divide-gray-700">

        {/* LOADING STATE */}
        {loading && (
          <tr>
            <td colSpan="6" className="py-10 text-center">
              <div className="flex justify-center items-center gap-2 text-purple-600">
                <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                </svg>
                <span className="text-sm font-medium">Loading offers...</span>
              </div>
            </td>
          </tr>
        )}

        {/* EMPTY STATE */}
        {!loading && filteredOffers.length === 0 && (
          <tr>
            <td colSpan="6" className="py-14 text-center">
              <div className="flex flex-col items-center gap-2 text-gray-500 dark:text-gray-400">
                <svg className="w-14 h-14 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <p className="font-semibold text-gray-700 dark:text-gray-300">
                  No offers found
                </p>
                <p className="text-xs">
                  Try changing filters or search keywords
                </p>
              </div>
            </td>
          </tr>
        )}

        {/* DATA ROWS */}
        {!loading && filteredOffers.map((offer) => (
          <tr
            key={offer.id}
            className="hover:bg-gray-50 dark:hover:bg-gray-900 hover:text-white transition"
          >
            {/* OFFER */}
            <td className="px-4 py-3">
              <p className="font-semibold ">
                {offer.name}
              </p>
              <p className="text-xs ">
                Advertiser: {offer.advertiser || 'Unknown'}
              </p>
            </td>

            {/* DESCRIPTION */}
            <td className="px-4 py-3 max-w-xs">
              <p className="truncate  ">
                {offer.description}
              </p>
            </td>

            {/* CATEGORY */}
            <td className="px-4 py-3">
              <span className={`inline-flex px-2 py-1 rounded-full text-xs font-semibold ${getCategoryColor(offer.category)}`}>
                {offer.category || 'Uncategorized'}
              </span>
            </td>

            {/* MODEL */}
            <td className="px-4 py-3">
              {offer.model || 'N/A'}
            </td>

            {/* PAYOUT */}
            <td className="px-4 py-3">
              <p className="font-semibold 0">
                {formatCurrency(offer.payout || 0, offer.currency)}
              </p>
              <p className="text-xs ">
                {offer.payout_type || 'Per Conversion'}
              </p>
            </td>

            {/* STATUS */}
            <td className="px-4 py-3 text-center">
              {getStatusButton(offer)}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
</div>


          {/* Footer Note */}
          <div className="text-center">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Showing {filteredOffers.length} of {offers.length} offers
            </p>
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
              Apply for offers that match your audience. Approval typically takes 24-48 hours.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default NewAssignedPage;
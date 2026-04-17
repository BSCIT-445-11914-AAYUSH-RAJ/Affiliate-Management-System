// OffersPage.jsx
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate } from "react-router-dom";
import api from '../../../api';
import { 
  Search, 
  Filter, 
  ChevronDown, 
  ChevronUp, 
  ExternalLink,
  CheckCircle,
  Clock,
  XCircle,
  BarChart3
} from 'lucide-react';

const BACKEND_API = import.meta.env.VITE_BACKEND_API_URL;

const MyOffersPage = () => {
  const [sortField, setSortField] = useState('offer_id');
  const [sortDirection, setSortDirection] = useState('asc');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [expandedRow, setExpandedRow] = useState(null);
  const [approvedOffer, setApprovedOffer] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const navigate = useNavigate();


  // Get unique categories for filter
  const categories = ['all', ...new Set(approvedOffer.map(item => item.offer_category))];

  const fetchApprovedOffers = async () => {
    try {
      setIsLoading(true);
      const response = await api.get(`${BACKEND_API}/api/publisher/offers/approved`);
      const data = response.data;
      console.log("Approved Offers Data:", data);
      if (data.success) {
        setApprovedOffer(data.offers);
      }
    } catch (error) {
      console.error('Error fetching approved offers:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchApprovedOffers();
  }, []);

  // Filter and sort data
  const filteredOffers = approvedOffer
    .filter(item => {
      if (!item) return false;
      
      const matchesSearch = 
        (item.offer_name && item.offer_name.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (item.offer_id && item.offer_id.toString().includes(searchQuery)) ||
        (item.offer_category && item.offer_category.toLowerCase().includes(searchQuery.toLowerCase()));
      
      const matchesCategory = selectedCategory === 'all' || item.offer_category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      const aValue = a[sortField];
      const bValue = b[sortField];
      
      if (aValue === undefined || bValue === undefined) return 0;
      
      if (sortDirection === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case 'approved':
        return <CheckCircle className="w-4 h-4 mr-1" />;
      case 'pending':
        return <Clock className="w-4 h-4 mr-1" />;
      case 'rejected':
      case 'apply now':
        return <XCircle className="w-4 h-4 mr-1" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'approved':
        return 'bg-green-100 text-green-800 border border-green-200';
      case 'apply now':
        return 'bg-blue-100 text-blue-800 border border-blue-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border border-yellow-200';
      case 'rejected':
        return 'bg-red-100 text-red-800 border border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border border-gray-200';
    }
  };

  const formatCurrency = (amount) => {
    if (!amount) return '0.00';
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  };

  const handleCopyTracking = (trackingLink) => {
    navigator.clipboard.writeText(trackingLink)
      .then(() => {
        alert('Tracking link copied to clipboard!');
      })
      .catch(err => {
        console.error('Failed to copy: ', err);
      });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-8 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading offers...</p>
        </div>
      </div>
    );
  }

  return (
  <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-8">
    <div className="max-w-7xl mx-auto">

      {/* HEADER */}
      <div className="mb-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
              New Offers
            </h1>
            <p className="text-gray-600 mt-2">
              Manage and track your affiliate offers in one place
            </p>
          </div>

          <span className="px-3 py-1.5 bg-blue-100 text-blue-800 rounded-full text-sm font-medium flex items-center w-fit">
            <BarChart3 className="w-4 h-4 mr-1" />
            Total Offers: {approvedOffer.length}
          </span>
        </div>

        {/* FILTERS */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search offers by name, ID, or category..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="flex gap-3">
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <select
                  className="appearance-none pl-10 pr-10 py-3 border border-gray-300 rounded-xl bg-white"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  {categories.filter(Boolean).map((cat) => (
                    <option key={cat} value={cat}>
                      {cat === 'all' ? 'All Categories' : cat}
                    </option>
                  ))}
                </select>
              </div>

              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="px-4 py-3 border border-gray-300 rounded-xl hover:bg-gray-50"
              >
                Clear
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-100 sticky top-0 z-10">
              <tr>
                {[
                  { key: 'offer_id', label: 'ID' },
                  { key: 'offer_name', label: 'OFFER' },
                  { key: 'offer_model', label: 'MODEL' },
                  { key: 'payout_amount', label: 'PAYOUT' },
                  { key: 'offer_category', label: 'CATEGORY' },
                  { key: 'approval_status', label: 'STATUS' },
                ].map((col) => (
                  <th
                    key={col.key}
                    className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase cursor-pointer"
                    onClick={() => handleSort(col.key)}
                  >
                    <div className="flex items-center gap-1">
                      {col.label}
                      {sortField === col.key &&
                        (sortDirection === 'asc' ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        ))}
                    </div>
                  </th>
                ))}
                <th className="px-6 py-4 text-xs font-semibold text-gray-700 uppercase">
                  ACTIONS
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {isLoading && (
                <tr>
                  <td colSpan="7" className="py-12 text-center text-gray-500">
                    Loading offers...
                  </td>
                </tr>
              )}

              {!isLoading && filteredOffers.map((item) => (
                <tr key={item.offer_id} className="hover:bg-blue-50 transition">
                  <td className="px-6 py-4 font-bold text-blue-700">
                    #{item.offer_id}
                  </td>

                  <td className="px-6 py-4">
                    <div className="font-semibold">{item.offer_name}</div>
                    {item.created_date && (
                      <div className="text-xs text-gray-500">
                        Created: {item.created_date}
                      </div>
                    )}
                  </td>

                  <td className="px-6 py-4">
                    {item.offer_model || 'CPA'}
                  </td>

                  <td className="px-6 py-4">
                    <div className="font-bold">
                      {formatCurrency(item.payout_amount)}
                    </div>
                    <div className="text-xs text-gray-500">
                      per conversion
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <span className="px-3 py-1.5 text-xs font-semibold rounded-full bg-blue-50 text-blue-700">
                      {item.offer_category || 'Uncategorized'}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    {item.approval_status?.toLowerCase() === 'approved' &&
                    item.tracking_link ? (
                      <a
                        href={item.tracking_link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center px-4 py-2 text-sm font-semibold text-white bg-green-600 rounded-lg hover:bg-green-700"
                      >
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Tracking Link
                      </a>
                    ) : (
                      <span className={getStatusColor(item.approval_status)}>
                        {item.approval_status || 'Unknown'}
                      </span>
                    )}
                  </td>

                  <td className="px-6 py-4">
                    <button
                      onClick={() =>
                        navigate(`/publisher/offers/tracking-link/${item.offer_id}`)
                      }
                      className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                      Track
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* EMPTY STATE */}
        {!isLoading && filteredOffers.length === 0 && (
          <div className="text-center py-16">
            <h3 className="text-xl font-semibold text-gray-700">
              No offers found
            </h3>
            <p className="text-gray-500 mt-2">
              Try adjusting your search or filters.
            </p>
          </div>
        )}
      </div>
    </div>
  </div>
);

};

export default MyOffersPage;
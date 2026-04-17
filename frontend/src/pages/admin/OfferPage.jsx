import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api';
import { useNavigate } from 'react-router-dom';
const BACKEND_API = import.meta.env.VITE_BACKEND_API_URL;
import axios from 'axios';
const OffersPage = () => {

  const navigate = useNavigate();
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch offers from API
  useEffect(() => {
    fetchOffers();
  }, []);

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


const handleDeleteOffer = async (offerId) => {
  if (!window.confirm('Are you sure you want to delete this offer?')) return;

  try {
    await axios.delete(
      `${BACKEND_API}/api/admin/offers/${offerId}`
    );

    alert('Offer deleted successfully');

    // Refresh offers list

  } catch (error) {
    console.error('Delete failed:', error);
    alert(error.response?.data?.message || 'Failed to delete offer');
  }
};



  // Function to calculate conversion rate
  const calculateCR = (conversions, clicks) => {
    if (clicks === 0) return '0%';
    const cr = (conversions / clicks) * 100;
    return `${cr.toFixed(2)}%`;
  };

  return (
    <div className="container grid px-6 mx-auto">
      <h2 className="my-6 text-2xl font-semibold  dark:text-white-200">
        Offers
      </h2>

      {/* Add Offer Button */}
      <Link
        to="/admin/offers/create"
        className="mb-4 px-4 py-2 text-sm font-medium text-white bg-purple-600 rounded-lg hover:bg-purple-700 inline-block"
      >
        Add Offer
      </Link>

      <div className="w-full mb-8 overflow-hidden rounded-lg shadow-xs">
        <div className="w-full overflow-x-auto">
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
            </div>
          ) : (
            <table className="w-full whitespace-no-wrap">
              <thead>
                <tr className="text-xs font-semibold tracking-wide text-left text-gray-500 uppercase border-b bg-gray-50 dark:bg-gray-800 dark:text-gray-400">
                   <th className="px-4 py-3">Id</th>
                  <th className="px-4 py-3">Offer</th>
                  <th className="px-4 py-3">Model</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Payout</th>
                  <th className="px-4 py-3">CR</th>
                  <th className="px-4 py-3">Conversions</th>
                  <th className="px-4 py-3">Clicks</th>
                  <th className="px-4 py-3">Reports</th>
                  <th className="px-4 py-3">Aff Reports</th>
                  <th className="px-4 py-3">Edit</th>
                  <th className="px-4 py-3">Over</th>
                  <th className="px-4 py-3">Delete</th>
                </tr>
              </thead>

              <tbody className="bg-white divide-y  dark:bg-white-800">
                {offers.map((offer) => (
                  <tr key={offer.id} className=" ">
                     <td className="px-4 py-3 text-sm">{offer.id}</td>
                    <td className="px-4 py-3 font-semibold">
                      {offer.offer_name}
                    </td>
                    <td className="px-4 py-3 text-sm">{offer.offer_model}</td>
                    <td className="px-4 py-3 text-sm">{offer.offer_category}</td>
                    <td className="px-4 py-3 text-sm">Inr {offer.payout_amount}</td>
                    <td className="px-4 py-3 text-sm">
                      {calculateCR(offer.conversions || 0, offer.clicks || 0)}
                    </td>
                    <td className="px-4 py-3 text-sm">
                      {offer.conversions || 0}
                    </td>
                    <td className="px-4 py-3 text-sm">
                      {offer.clicks || 0}
                    </td>

                    <td className="px-4 py-3 text-sm">
                      <button className="px-2 py-1 font-semibold text-green-700 bg-green-100 rounded-full dark:bg-green-700 dark:text-green-100 hover:bg-green-200 dark:hover:bg-green-600">
                        Reports
                      </button>
                    </td>

                    <td className="px-4 py-3 text-sm">
                      <button className="px-2 py-1 font-semibold text-blue-700 bg-blue-100 rounded-full dark:bg-blue-700 dark:text-blue-100 hover:bg-blue-200 dark:hover:bg-blue-600">
                        Aff Report
                      </button>
                    </td>

                    <td className="px-4 py-3 text-sm">

                      <button onClick={() => navigate(`/admin/offers/edit/${offer.id}`)} className="px-2 py-1 font-semibold text-gray-700 bg-gray-100 rounded-full dark:bg-gray-700 dark:text-gray-100 hover:bg-gray-200 dark:hover:bg-gray-600">
                        Edit
                      </button>
                    </td>

                    <td className="px-4 py-3 text-sm">
                      <button className="px-2 py-1 font-semibold text-orange-700 bg-orange-100 rounded-full dark:bg-orange-700 dark:text-orange-100 hover:bg-orange-200 dark:hover:bg-orange-600">
                        {offer.offer_caps > 0 ? 'Active' : 'Over'}
                      </button>
                    </td>

                    <td className="px-4 py-3 text-sm">
                     <button
  onClick={() => handleDeleteOffer(offer.id)}
  className="px-2 py-1 font-semibold text-red-700 bg-red-100 rounded-full hover:bg-red-200"
>
  Delete
</button>

                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default OffersPage;
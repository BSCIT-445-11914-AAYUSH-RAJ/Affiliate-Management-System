import React, { useState, useEffect } from "react";
import axios from "axios";
import { CheckCircle, XCircle, Eye, Filter } from "lucide-react";
import api from "../../api";
const OfferApprovalPage = () => {
  const [offers, setOffers] = useState([]);
  const [filter, setFilter] = useState("All");
  const [selectedOffer, setSelectedOffer] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchOffers();
  }, []);

  const capitalize = (str) =>
    str ? str.charAt(0).toUpperCase() + str.slice(1) : "";

  const fetchOffers = async () => {
    try {
      setLoading(true);
      const res = await api.get(
        "/api/admin/approvals?status=pending"
      );

      const formatted = res.data.approvals.map((item) => ({
        id: item.id,
        offerName: item.offer_name,
        affiliate: item.full_name,
        category: item.offer_model,
        submissionDate: new Date().toISOString(),
        status: capitalize(item.approval_status),
        commission: `₹${item.payout_amount}`,
        budget: "-",
        description: item.offer_name,
      }));

      setOffers(formatted);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id) => {
    try {
      console.log("Id",id)
      await api.post(`/api/admin/approve/${id}`);
      fetchOffers();
    } catch (err) {
      console.error(err);
    }
  };

  const handleReject = async (id) => {
    try {
      await axios.post(`/api/admin/reject/${id}`);
      fetchOffers();
    } catch (err) {
      console.error(err);
    }
  };

  const handleViewDetails = (offer) => {
    setSelectedOffer(offer);
    setShowModal(true);
  };

  const filteredOffers =
    filter === "All"
      ? offers
      : offers.filter((offer) => offer.status === filter);

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-100 text-yellow-800";
      case "Approved":
        return "bg-green-100 text-green-800";
      case "Rejected":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusCount = (status) =>
    offers.filter((offer) => offer.status === status).length;

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Offer Approvals</h1>
          <span className="text-sm text-gray-500">
            {getStatusCount("Pending")} pending
          </span>
        </div>

        {/* Filters */}
        <div className="flex space-x-2 mb-4">
          {["All", "Pending", "Approved", "Rejected"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded ${
                filter === f
                  ? "bg-blue-500 text-white"
                  : "bg-gray-200 text-gray-700"
              }`}
            >
              {f} ({f === "All" ? offers.length : getStatusCount(f)})
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="bg-white rounded shadow overflow-x-auto">
          {loading ? (
            <div className="p-6 text-center">Loading...</div>
          ) : (
            <table className="min-w-full">
              <thead className="bg-gray-100 text-left">
                <tr>
                  <th className="p-3">Offer</th>
                  <th className="p-3">Affiliate</th>
                  <th className="p-3">Model</th>
                  <th className="p-3">Payout</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredOffers.map((offer) => (
                  <tr key={offer.id} className="border-t">
                    <td className="p-3">{offer.offerName}</td>
                    <td className="p-3">{offer.affiliate}</td>
                    <td className="p-3">{offer.category}</td>
                    <td className="p-3">{offer.commission}</td>
                    <td className="p-3">
                      <span
                        className={`px-2 py-1 rounded text-xs ${getStatusBadgeClass(
                          offer.status
                        )}`}
                      >
                        {offer.status}
                      </span>
                    </td>
                    <td className="p-3 flex gap-2">
                      <button
                        onClick={() => handleViewDetails(offer)}
                        className="text-blue-500"
                      >
                        <Eye size={18} />
                      </button>

                      {offer.status === "Pending" && (
                        <>
                          <button
                            onClick={() => handleApprove(offer.id)}
                            className="text-green-600"
                          >
                            <CheckCircle size={18} />
                          </button>

                          <button
                            onClick={() => handleReject(offer.id)}
                            className="text-red-600"
                          >
                            <XCircle size={18} />
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {!loading && filteredOffers.length === 0 && (
            <div className="p-6 text-center text-gray-500">
              No offers found
            </div>
          )}
        </div>

        {/* Modal */}
        {showModal && selectedOffer && (
          <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
            <div className="bg-white p-6 rounded w-[400px]">
              <h2 className="text-xl font-bold mb-2">
                {selectedOffer.offerName}
              </h2>
              <p className="mb-2">
                <b>Affiliate:</b> {selectedOffer.affiliate}
              </p>
              <p className="mb-2">
                <b>Payout:</b> {selectedOffer.commission}
              </p>
              <p className="mb-4">{selectedOffer.description}</p>

              <div className="flex justify-end gap-2">
                <button onClick={() => setShowModal(false)}>
                  Close
                </button>

                {selectedOffer.status === "Pending" && (
                  <>
                    <button
                      onClick={() => {
                        handleReject(selectedOffer.id);
                        setShowModal(false);
                      }}
                      className="text-red-600"
                    >
                      Reject
                    </button>

                    <button
                      onClick={() => {
                        handleApprove(selectedOffer.id);
                        setShowModal(false);
                      }}
                      className="text-green-600"
                    >
                      Approve
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default OfferApprovalPage;
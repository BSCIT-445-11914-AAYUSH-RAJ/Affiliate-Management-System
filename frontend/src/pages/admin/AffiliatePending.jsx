


import { useEffect, useState } from "react";
import axios from "axios";

const BACKEND_API = import.meta.env.VITE_BACKEND_API_URL;
const AffiliatePending = () => {
  const [pendingAffiliates, setPendingAffiliates] = useState([]);

  const [selectedAffiliates, setSelectedAffiliates] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");


  useEffect(() => {
  const fetchPendingAffiliates = async () => {
    try {
      const res = await axios.get(
        `${BACKEND_API}/api/admin/pending-affiliates`
      );

      setPendingAffiliates(res.data.affiliates);
    } catch (error) {
      console.error("Failed to fetch affiliates", error);
    }
  };

  fetchPendingAffiliates();
}, []);



console.log("Pending Affiliates:", pendingAffiliates);
  // Filter affiliates based on search and status
 const filteredAffiliates = pendingAffiliates.filter((aff) => {
  const search = searchTerm.toLowerCase();

  const matchesSearch =
    aff.full_name?.toLowerCase().includes(search) ||
    aff.email?.toLowerCase().includes(search);

  const matchesStatus =
    statusFilter === "all" ||
    (statusFilter === "pending" && aff.status === 0) ||
    (statusFilter === "approved" && aff.status === 1) ||
    (statusFilter === "rejected" && aff.status === 2);

  return matchesSearch && matchesStatus;
});

const handleApprove = async (id) => {
  if (!window.confirm("Approve this affiliate?")) return;

  try {
    await axios.get(`${BACKEND_API}/api/admin/approve-aff/${id}`);

    setPendingAffiliates(prev =>
      prev.filter(aff => aff.id !== id)
    );

    alert("Affiliate approved");
  } catch (error) {
    alert("Approval failed");
  }
};


  const handleReject = async (id) => {
  if (!window.confirm("Reject this affiliate?")) return;

  try {
    await axios.get(`${BACKEND_API}/api/admin/reject-aff/${id}`);

    setPendingAffiliates(prev =>
      prev.filter(aff => aff.id !== id)
    );

    alert("Affiliate rejected");
  } catch (error) {
    alert("Rejection failed");
  }
};


  const handleApproveAll = () => {
    if (window.confirm(`Approve all ${pendingAffiliates.length} pending affiliates?`)) {
      setPendingAffiliates([]);
      alert("All affiliates approved successfully!");
    }
  };

  const handleRejectAll = () => {
    if (window.confirm(`Reject all ${pendingAffiliates.length} pending affiliates?`)) {
      setPendingAffiliates([]);
      alert("All affiliates rejected!");
    }
  };

  const handleSelectAll = () => {
    if (selectedAffiliates.length === filteredAffiliates.length) {
      setSelectedAffiliates([]);
    } else {
      setSelectedAffiliates(filteredAffiliates.map(aff => aff.id));
    }
  };

  const handleSelectAffiliate = (id) => {
    setSelectedAffiliates(prev =>
      prev.includes(id)
        ? prev.filter(affId => affId !== id)
        : [...prev, id]
    );
  };

  const getStatusText = (status) => {
  if (status === 0) return "Pending";
  if (status === 1) return "Approved";
  if (status === 2) return "Rejected";
  return "Unknown";
};

const getStatusColor = (status) => {
  if (status === 0) return "bg-yellow-100 text-yellow-800";
  if (status === 1) return "bg-green-100 text-green-800";
  if (status === 2) return "bg-red-100 text-red-800";
  return "bg-gray-100 text-gray-800";
};


const stats = {
  total: pendingAffiliates.length,
  pending: pendingAffiliates.filter(a => a.status === 0).length,
  approved: pendingAffiliates.filter(a => a.status === 1).length,
  rejected: pendingAffiliates.filter(a => a.status === 2).length,
};

console.log("Stats", stats)

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="p-4 md:p-6">
        {/* Header Section */}
        <div className="mb-6 md:mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">Pending Affiliates</h1>
              <p className="text-gray-600 mt-1">Review and manage affiliate applications</p>
            </div>
            <div className="mt-4 md:mt-0">
              <button
                onClick={handleApproveAll}
                className="px-4 py-2.5 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 mr-2"
              >
                Approve All
              </button>
              <button
                onClick={handleRejectAll}
                className="px-4 py-2.5 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700"
              >
                Reject All
              </button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 md:mb-8">
          <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Applications</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stats.total}</p>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Reject</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stats.rejected}</p>
              </div>
              <div className="p-3 bg-yellow-50 rounded-lg">
                <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Approved</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stats.approved}</p>
              </div>
              <div className="p-3 bg-green-50 rounded-lg">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filter Bar */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-6 border border-gray-100">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex-1">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search by name, email, or country..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                <svg className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <select
  value={statusFilter}
  onChange={(e) => setStatusFilter(e.target.value)}
>
  <option value="all">All Status</option>
  <option value="pending">Pending</option>
  <option value="approved">Approved</option>
  <option value="rejected">Rejected</option>
</select>
              
              {selectedAffiliates.length > 0 && (
                <span className="text-sm text-gray-600">
                  {selectedAffiliates.length} selected
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Affiliates Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left">
                    <input
                      type="checkbox"
                      checked={selectedAffiliates.length === filteredAffiliates.length && filteredAffiliates.length > 0}
                      onChange={handleSelectAll}
                      className="h-4 w-4 text-blue-600 rounded focus:ring-blue-500"
                    />
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    ID
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Affiliate
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Contact
                  </th>
               
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredAffiliates.length > 0 ? (
                  filteredAffiliates.map((aff) => (
                    <tr key={aff.id} className="hover:bg-gray-50 transition duration-150">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <input
                          type="checkbox"
                          checked={selectedAffiliates.includes(aff.id)}
                          onChange={() => handleSelectAffiliate(aff.id)}
                          className="h-4 w-4 text-blue-600 rounded focus:ring-blue-500"
                        />
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">#{aff.id}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                            <span className="text-white font-semibold">
                              {aff.full_name.charAt(0)}
                            </span>
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">{aff.full_name}</div>
                            <div className="text-sm text-gray-500">{aff.country}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{aff.email}</div>
                        <div className="text-sm text-gray-500">{aff.phone}</div>
                      </td>
                    
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 text-xs font-medium rounded-full ${getStatusColor(aff.status)}`}>
                          {getStatusText(aff.status)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center space-x-2">
  {aff.status === 1 ? (
    <button
      onClick={() => handleReject(aff.id)}
      className="px-3 py-1.5 text-xs font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 transition duration-150"
    >
      Reject
    </button>
  ) : (
    <button
      onClick={() => handleApprove(aff.id)}
      className="px-3 py-1.5 text-xs font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 transition duration-150"
    >
      Approve
    </button>
  )}


</div>

                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="px-6 py-12 text-center">
                      <svg className="w-16 h-16 mx-auto text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                      <h3 className="mt-4 text-lg font-medium text-gray-900">No pending applications</h3>
                      <p className="mt-1 text-gray-500">All affiliate applications have been processed.</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Table Footer */}
          {filteredAffiliates.length > 0 && (
            <div className="px-6 py-3 bg-gray-50 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-600">
                  Showing {filteredAffiliates.length} of {pendingAffiliates.length} applications
                </div>
                <div className="flex items-center space-x-4">
                  {selectedAffiliates.length > 0 && (
                    <>
                      <button
                        onClick={() => {
                          if (window.confirm(`Approve ${selectedAffiliates.length} selected affiliates?`)) {
                            setPendingAffiliates(prev => 
                              prev.filter(aff => !selectedAffiliates.includes(aff.id))
                            );
                            setSelectedAffiliates([]);
                            alert("Selected affiliates approved!");
                          }
                        }}
                        className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700"
                      >
                        Approve Selected
                      </button>
                      <button
                        onClick={() => {
                          if (window.confirm(`Reject ${selectedAffiliates.length} selected affiliates?`)) {
                            setPendingAffiliates(prev => 
                              prev.filter(aff => !selectedAffiliates.includes(aff.id))
                            );
                            setSelectedAffiliates([]);
                            alert("Selected affiliates rejected!");
                          }
                        }}
                        className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700"
                      >
                        Reject Selected
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Quick Tips */}
        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-xl">
          <div className="flex items-start">
            <svg className="w-5 h-5 text-blue-600 mt-0.5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <h4 className="text-sm font-medium text-blue-800">Review Guidelines</h4>
              <ul className="mt-1 text-sm text-blue-700 space-y-1">
                <li>• Check application completeness before approval</li>
                <li>• Verify contact information is valid</li>
                <li>• Review source quality for better conversion rates</li>
                <li>• Process applications within 48 hours for best results</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AffiliatePending;
import React, { useState } from "react";

const Trash = () => {
  const [deletedOffers, setDeletedOffers] = useState([
    {
      id: 1,
      offer: "SportBazzi March(2025)",
      model: "CPI",
      payout: "7",
      deletedDate: "2025-03-01",
      category: "Sports",
      advertiser: "SportBazzi",
      status: "trash"
    },
    {
      id: 2,
      offer: "Licious Cpft",
      model: "CPA",
      payout: "100",
      deletedDate: "2025-02-28",
      category: "Food",
      advertiser: "Licious",
      status: "trash"
    },
    {
      id: 3,
      offer: "pi42 April Cpa",
      model: "CPL",
      payout: "50",
      deletedDate: "2025-02-25",
      category: "Finance",
      advertiser: "pi42",
      status: "trash"
    },
    {
      id: 4,
      offer: "Amazon Shopping App",
      model: "CPA",
      payout: "85",
      deletedDate: "2025-02-20",
      category: "Shopping",
      advertiser: "Amazon",
      status: "trash"
    },
    {
      id: 5,
      offer: "Zomato Gold",
      model: "CPI",
      payout: "15",
      deletedDate: "2025-02-15",
      category: "Food",
      advertiser: "Zomato",
      status: "trash"
    },
    {
      id: 6,
      offer: "Swiggy One",
      model: "CPA",
      payout: "120",
      deletedDate: "2025-02-10",
      category: "Food",
      advertiser: "Swiggy",
      status: "trash"
    }
  ]);

  const [selectedOffers, setSelectedOffers] = useState([]);

  // Calculate totals
  const totalOffers = deletedOffers.length;
  const totalPayout = deletedOffers.reduce((sum, offer) => sum + parseFloat(offer.payout), 0);

  // Restore single offer
  const handleRestore = (id) => {
    const offer = deletedOffers.find(o => o.id === id);
    if (window.confirm(`Restore "${offer.offer}" from trash?`)) {
      setDeletedOffers(prev => prev.filter(offer => offer.id !== id));
      setSelectedOffers(prev => prev.filter(offerId => offerId !== id));
      alert(`Offer "${offer.offer}" has been restored!`);
    }
  };

  // Restore all selected offers
  const handleRestoreAll = () => {
    if (selectedOffers.length === 0) {
      alert("Please select offers to restore");
      return;
    }
    
    if (window.confirm(`Restore ${selectedOffers.length} selected offers?`)) {
      const offerNames = deletedOffers
        .filter(offer => selectedOffers.includes(offer.id))
        .map(offer => offer.offer);
      
      setDeletedOffers(prev => prev.filter(offer => !selectedOffers.includes(offer.id)));
      setSelectedOffers([]);
      alert(`Restored ${selectedOffers.length} offers:\n${offerNames.join("\n")}`);
    }
  };

  // Select/Deselect all
  const handleSelectAll = () => {
    if (selectedOffers.length === deletedOffers.length) {
      setSelectedOffers([]);
    } else {
      setSelectedOffers(deletedOffers.map(offer => offer.id));
    }
  };

  // Handle individual selection
  const handleSelectOffer = (id) => {
    setSelectedOffers(prev =>
      prev.includes(id)
        ? prev.filter(offerId => offerId !== id)
        : [...prev, id]
    );
  };

  // Empty trash
  const handleEmptyTrash = () => {
    if (deletedOffers.length === 0) {
      alert("Trash is already empty");
      return;
    }
    
    if (window.confirm("Permanently delete ALL offers in trash? This action cannot be undone!")) {
      setDeletedOffers([]);
      setSelectedOffers([]);
      alert("Trash has been emptied!");
    }
  };

  // Get model color
  const getModelColor = (model) => {
    switch(model) {
      case 'CPI': return 'bg-blue-100 text-blue-800';
      case 'CPA': return 'bg-green-100 text-green-800';
      case 'CPL': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="p-4 md:p-6">
        {/* Header */}
        <div className="mb-6 md:mb-8">
          <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">Recycle Bin</h1>
          <p className="text-gray-600 mt-1">Restore deleted offers or empty trash</p>
        </div>

        {/* Summary Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
          <div className="flex items-center space-x-4 mb-4 md:mb-0">
            <div className="text-sm text-gray-600">
              <span className="font-medium">{totalOffers}</span> offers in trash
            </div>
            <div className="text-sm text-gray-600">
              Total Payout: <span className="font-medium">${totalPayout}</span>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            {selectedOffers.length > 0 && (
              <button
                onClick={handleRestoreAll}
                className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700"
              >
                Restore Selected ({selectedOffers.length})
              </button>
            )}
            <button
              onClick={handleEmptyTrash}
              disabled={deletedOffers.length === 0}
              className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Empty Trash
            </button>
          </div>
        </div>

        {/* Trash Table */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="px-6 py-3 text-left">
                    <input
                      type="checkbox"
                      checked={selectedOffers.length === deletedOffers.length && deletedOffers.length > 0}
                      onChange={handleSelectAll}
                      className="h-4 w-4 text-blue-600 rounded focus:ring-blue-500"
                    />
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    OFFER
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    MODEL
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    PAYOUT
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    ACTION
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {deletedOffers.length > 0 ? (
                  deletedOffers.map((offer) => (
                    <tr key={offer.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <input
                          type="checkbox"
                          checked={selectedOffers.includes(offer.id)}
                          onChange={() => handleSelectOffer(offer.id)}
                          className="h-4 w-4 text-blue-600 rounded focus:ring-blue-500"
                        />
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10 bg-gradient-to-r from-gray-300 to-gray-400 rounded-lg flex items-center justify-center">
                            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">{offer.offer}</div>
                            <div className="text-xs text-gray-500">{offer.category} • {offer.advertiser}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 text-xs font-medium rounded-full ${getModelColor(offer.model)}`}>
                          {offer.model}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-semibold text-gray-900">${offer.payout}</div>
                        <div className="text-xs text-gray-500">per action</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <button
                          onClick={() => handleRestore(offer.id)}
                          className="px-4 py-2 text-xs font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 transition-colors"
                        >
                          Restore
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="px-6 py-12 text-center">
                      <svg className="w-16 h-16 mx-auto text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                      <h3 className="mt-4 text-lg font-medium text-gray-900">Trash is empty</h3>
                      <p className="mt-1 text-gray-500">No deleted offers to display</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Table Footer */}
          {deletedOffers.length > 0 && (
            <div className="px-6 py-3 bg-gray-50 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-600">
                  Showing {deletedOffers.length} offers in trash
                </div>
                <div className="text-sm text-gray-600">
                  {selectedOffers.length > 0 && (
                    <span className="mr-4">{selectedOffers.length} selected</span>
                  )}
                  <button
                    onClick={() => setSelectedOffers([])}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    Clear Selection
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Information Box */}
        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-start">
            <svg className="w-5 h-5 text-blue-600 mt-0.5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <h4 className="text-sm font-medium text-blue-800">About the Recycle Bin</h4>
              <ul className="mt-1 text-sm text-blue-700 space-y-1">
                <li>• Offers stay in trash for 30 days before automatic permanent deletion</li>
                <li>• Restored offers return to their original location</li>
                <li>• "Empty Trash" permanently deletes all items immediately</li>
                <li>• Use checkboxes to restore multiple offers at once</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <div className="text-2xl font-bold text-gray-900">{totalOffers}</div>
            <div className="text-sm text-gray-600">Total Offers</div>
          </div>
          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <div className="text-2xl font-bold text-gray-900">
              {deletedOffers.filter(o => o.model === 'CPA').length}
            </div>
            <div className="text-sm text-gray-600">CPA Offers</div>
          </div>
          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <div className="text-2xl font-bold text-gray-900">
              {deletedOffers.filter(o => o.model === 'CPI').length}
            </div>
            <div className="text-sm text-gray-600">CPI Offers</div>
          </div>
          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <div className="text-2xl font-bold text-gray-900">
              {deletedOffers.filter(o => o.model === 'CPL').length}
            </div>
            <div className="text-sm text-gray-600">CPL Offers</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Trash;
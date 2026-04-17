import React, { useState } from 'react';

const PaymentPage = () => {
  const [paymentRequests, setPaymentRequests] = useState([
    { id: 1, affId: 14, offerName: 'Zepto App oct', totalLeads: 0, amount: '₦0', status: 'Success', action: 'Paid' },
    { id: 2, affId: 14, offerName: 'Zepto App oct', totalLeads: 0, amount: '₦0', status: '', action: '' },
    { id: 3, affId: 14, offerName: 'Zepto App oct', totalLeads: 0, amount: '₦0', status: '', action: '' },
    { id: 4, affId: 18, offerName: 'Zepto New', totalLeads: 0, amount: '₦0', status: 'Success', action: 'Paid' },
    { id: 5, affId: 8, offerName: 'Zepto', totalLeads: 0, amount: '₦0', status: 'Success', action: 'Paid' },
    { id: 6, affId: 30, offerName: 'Bournville', totalLeads: 150, amount: '₦300', status: 'Pending', action: 'Pay' },
    { id: 7, affId: 30, offerName: 'Colgate', totalLeads: 0, amount: '₦0', status: 'Pending', action: 'Pay' },
    { id: 8, affId: 30, offerName: 'Colgate New', totalLeads: 37, amount: '₦74', status: 'Pending', action: 'Pay' },
    { id: 9, affId: 30, offerName: 'Bournville', totalLeads: 51, amount: '₦102', status: 'Pending', action: 'Pay' },
  ]);

  const handlePayClick = (id) => {
    console.log(`Processing payment for request ID: ${id}`);
    // Add your payment processing logic here
    alert(`Payment would be processed for request ID: ${id}`);
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'Success':
        return 'bg-green-100 text-green-800';
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getActionButtonClass = (action) => {
    switch (action) {
      case 'Pay':
        return 'bg-blue-500 hover:bg-blue-600 text-white';
      case 'Paid':
        return 'bg-gray-300 text-gray-600 cursor-not-allowed';
      default:
        return 'bg-gray-200 text-gray-500';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Payment Requests</h1>
          <p className="text-gray-600 mt-2">View and manage your payment requests</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    AFF ID
                  </th>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    OFFER NAME
                  </th>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    TOTAL LEADS
                  </th>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    AMOUNT
                  </th>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    STATUS
                  </th>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    ACTION
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {paymentRequests.map((request) => (
                  <tr key={request.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm font-medium text-gray-900">{request.affId}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-900">{request.offerName}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-900">{request.totalLeads.toLocaleString()}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm font-semibold text-gray-900">{request.amount}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {request.status ? (
                        <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusBadgeClass(request.status)}`}>
                          {request.status}
                        </span>
                      ) : (
                        <span className="text-sm text-gray-400">—</span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {request.action ? (
                        <button
                          onClick={() => request.action === 'Pay' && handlePayClick(request.id)}
                          disabled={request.action !== 'Pay'}
                          className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${getActionButtonClass(request.action)}`}
                        >
                          {request.action}
                        </button>
                      ) : (
                        <span className="text-sm text-gray-400">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Summary Section */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Total Pending</h3>
            <p className="text-2xl font-bold text-yellow-600">
              ₦{paymentRequests
                .filter(r => r.status === 'Pending')
                .reduce((sum, r) => sum + parseInt(r.amount.replace('₦', '') || 0), 0)}
            </p>
            <p className="text-sm text-gray-600 mt-2">
              {paymentRequests.filter(r => r.status === 'Pending').length} requests pending
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Total Paid</h3>
            <p className="text-2xl font-bold text-green-600">
              ₦{paymentRequests
                .filter(r => r.status === 'Success')
                .reduce((sum, r) => sum + parseInt(r.amount.replace('₦', '') || 0), 0)}
            </p>
            <p className="text-sm text-gray-600 mt-2">
              {paymentRequests.filter(r => r.status === 'Success').length} requests completed
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Total Leads</h3>
            <p className="text-2xl font-bold text-blue-600">
              {paymentRequests.reduce((sum, r) => sum + r.totalLeads, 0).toLocaleString()}
            </p>
            <p className="text-sm text-gray-600 mt-2">Across all offers</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;
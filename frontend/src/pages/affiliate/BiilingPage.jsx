import React, { useState } from "react";

const mockOffers = [
  { offer_id: 101, offer_name: "Flipkart CPA" },
  { offer_id: 102, offer_name: "Amazon CPL" },
  { offer_id: 103, offer_name: "Meesho Signup" },
];

const mockInvoices = [
  {
    id: 1,
    offer_name: "Flipkart CPA",
    leads: 120,
    amount: 3000,
    status: "pending",
  },
  {
    id: 2,
    offer_name: "Amazon CPL",
    leads: 80,
    amount: 2000,
    status: "paid",
  },
];

const BillingPage = () => {
  const [offerId, setOfferId] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // mock submit
    console.log({
      offerId,
      fromDate,
      toDate,
      paymentMethod,
    });

    alert("Billing request sent (mock)");
  };

  return (
    <main className="h-full pb-16 overflow-y-auto">
      <div className="container grid px-6 mx-auto">

        {/* PAGE TITLE */}
        <h2 className="my-6 text-2xl font-semibold text-gray-700">
          Billing
        </h2>

        {/* BILLING FORM */}
        <form onSubmit={handleSubmit}>
          <div className="px-4 py-3 mb-8 bg-white rounded-lg shadow-md">

            {/* OFFER SELECT */}
            <label className="block text-sm">
              <span className="text-gray-700">Select Offer</span>
              <select
                required
                value={offerId}
                onChange={(e) => setOfferId(e.target.value)}
                className="block w-full mt-1 text-sm border border-gray-300 rounded-lg"
              >
                <option value="">Select an offer</option>
                {mockOffers.map((offer) => (
                  <option key={offer.offer_id} value={offer.offer_id}>
                    {offer.offer_name}
                  </option>
                ))}
              </select>
            </label>

            <br />

            {/* FROM DATE */}
            <label className="block text-sm">
              <span className="text-gray-700">From</span>
              <input
                type="date"
                required
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                className="block w-full mt-1 text-sm border border-gray-300 rounded-lg"
              />
            </label>

            <br />

            {/* TO DATE */}
            <label className="block text-sm">
              <span className="text-gray-700">To</span>
              <input
                type="date"
                required
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                className="block w-full mt-1 text-sm border border-gray-300 rounded-lg"
              />
            </label>

            <br />

            {/* PAYMENT METHOD */}
            <label className="block text-sm">
              <span className="text-gray-700">Payment Method</span>
              <input
                type="text"
                required
                placeholder="Paytm / UPI"
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="block w-full mt-1 text-sm border border-gray-300 rounded-lg"
              />
            </label>

            <br />

            {/* SUBMIT */}
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-purple-600 rounded-lg hover:bg-purple-700"
            >
              Send Request
            </button>
          </div>
        </form>

        {/* INVOICE TABLE */}
        <div className="w-full mb-8 overflow-hidden rounded-lg shadow-xs bg-white">
          <div className="w-full overflow-x-auto">
            <table className="w-full whitespace-nowrap">
              <thead>
                <tr className="text-xs font-semibold tracking-wide text-left text-gray-500 uppercase border-b bg-gray-50">
                  <th className="px-4 py-3">Offer</th>
                  <th className="px-4 py-3">Total Leads</th>
                  <th className="px-4 py-3">Total Amount</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y">
                {mockInvoices.map((invoice) => (
                  <tr key={invoice.id} className="text-gray-700">
                    <td className="px-4 py-3 font-semibold">
                      {invoice.offer_name}
                    </td>
                    <td className="px-4 py-3 text-sm">
                      {invoice.leads}
                    </td>
                    <td className="px-4 py-3 text-sm">
                      ₹{invoice.amount}
                    </td>
                    <td className="px-4 py-3">
                      {invoice.status === "paid" ? (
                        <span className="px-2 py-1 text-xs font-semibold text-green-700 bg-green-100 rounded-full">
                          Success
                        </span>
                      ) : (
                        <span className="px-2 py-1 text-xs font-semibold text-orange-700 bg-orange-100 rounded-full">
                          Pending
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* EMPTY STATE */}
          {mockInvoices.length === 0 && (
            <div className="py-10 text-center text-gray-500">
              No billing records found.
            </div>
          )}
        </div>

      </div>
    </main>
  );
};

export default BillingPage;

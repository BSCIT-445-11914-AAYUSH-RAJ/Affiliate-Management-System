import React from "react";

const mockExpiredOffers = [
  {
    id: 1,
    offer_name: "Flipkart Old Campaign",
    offer_model: "CPA",
    payout_amount: "₹200",
  },
  {
    id: 2,
    offer_name: "Amazon Festive Offer",
    offer_model: "CPL",
    payout_amount: "₹150",
  },
  {
    id: 3,
    offer_name: "Meesho Signup Campaign",
    offer_model: "CPA",
    payout_amount: "₹90",
  },
];

const ExpiredOffers = () => {
  return (
    <div className="flex flex-col flex-1 w-full">
      {/* HEADER (replace with real header later) */}
      <div className="px-6 py-4 border-b bg-white">
        <h2 className="text-2xl font-semibold text-gray-700">
          Expired Offers
        </h2>
      </div>

      <main className="h-full pb-16 overflow-y-auto">
        <div className="container grid px-6 mx-auto">

          {/* TABLE */}
          <div className="w-full mt-6 overflow-hidden rounded-lg shadow-xs border bg-white">
            <div className="w-full overflow-x-auto">
              <table className="w-full whitespace-nowrap">
                <thead>
                  <tr className="text-xs font-semibold tracking-wide text-left text-gray-500 uppercase border-b bg-gray-50">
                    <th className="px-4 py-3">Offer</th>
                    <th className="px-4 py-3">Model</th>
                    <th className="px-4 py-3">Payout</th>
                    <th className="px-4 py-3">Status</th>
                  </tr>
                </thead>

                <tbody className="divide-y">
                  {mockExpiredOffers.map((offer) => (
                    <tr
                      key={offer.id}
                      className="text-gray-700 hover:bg-gray-50 transition"
                    >
                      <td className="px-4 py-3 font-semibold">
                        {offer.offer_name}
                      </td>

                      <td className="px-4 py-3 text-sm">
                        {offer.offer_model}
                      </td>

                      <td className="px-4 py-3 text-sm">
                        {offer.payout_amount}
                      </td>

                      <td className="px-4 py-3">
                        <span className="px-3 py-1 text-xs font-semibold text-gray-700 bg-gray-100 rounded-full">
                          Expired
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* EMPTY STATE */}
            {mockExpiredOffers.length === 0 && (
              <div className="py-10 text-center text-gray-500">
                No expired offers found.
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default ExpiredOffers;

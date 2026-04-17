import React, { useEffect, useState } from "react";
import api from "../../../api";

const PendingOffers = () => {
  const [pendingOffers, setPendingOffers] = useState([]);
  const [loading, setLoading] = useState(true);


  useEffect(() => {
  const fetchPendingOffers = async () => {
    try {
      const res = await api.get("/api/publisher/offers/pending/offers");

      console.log("Pending offers:", res.data);

      setPendingOffers(res.data.offers || []);
    } catch (error) {
      console.error("Failed to fetch pending offers:", error);
    } finally {
      setLoading(false);
    }
  };

  fetchPendingOffers();
}, []);


console.log("Pending ffers" , pendingOffers)

  return (
    <div className="flex flex-col flex-1 w-full">
      {/* HEADER (Mock) */}
      <div className="px-6 py-4 border-b bg-white">
        <h2 className="text-2xl font-semibold text-gray-700">
          Pending Offers
        </h2>
      </div>

      <main className="h-full pb-16 overflow-y-auto">
        <div className="container grid px-6 mx-auto">

          {/* TABLE */}
          <div className="w-full mt-6 overflow-hidden rounded-lg shadow-xs border bg-white">
            <div className="w-full overflow-x-auto">
              {loading ? (
  <div className="py-10 text-center text-gray-500">
    Loading...
  </div>
) : (
              <table className="w-full whitespace-nowrap">
                <thead>
                  <tr className="text-xs font-semibold tracking-wide text-left text-gray-500 uppercase border-b bg-gray-50">
                     <th className="px-4 py-3">Id</th>
                    <th className="px-4 py-3">Offer</th>
                    <th className="px-4 py-3">Model</th>
                 <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Payout</th>
                    <th className="px-4 py-3">Status</th>
                  </tr>
                </thead>

                <tbody className="divide-y">
                 {pendingOffers.map((offer,index) => (
                    <tr
                      key={offer.id}
                      className="text-gray-700 hover:bg-gray-50 transition"
                    >

                      <td className="px-4 py-3">
                        <p className="font-semibold">{index+1}</p>
                      </td>

                      <td className="px-4 py-3">
                        <p className="font-semibold">{offer.offer_name}</p>
                      </td>

                      <td className="px-4 py-3 text-sm">
                        {offer.offer_model}
                      </td>

 <td className="px-4 py-3 text-sm">
                        {offer.offer_category}
                      </td>

                      <td className="px-4 py-3 text-sm">
                        {offer.payout_amount}
                      </td>

                      <td className="px-4 py-3">
                        {offer.approval_status === "pending" && (
                          <span className="px-3 py-1 text-xs font-semibold text-orange-700 bg-orange-100 rounded-full">
                            Approval Pending
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
)}
            </div>

            {/* EMPTY STATE */}
            {pendingOffers.length === 0 && (
              <div className="py-10 text-center text-gray-500">
                No pending offers found.
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default PendingOffers;

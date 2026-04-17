import React from "react";
import { Users, MousePointer, TrendingUp, DollarSign } from "lucide-react";

// ✅ Reusable Stat Card
const StatCard = ({ title, value, icon, color }) => (
  <div className="flex items-center p-4 bg-white rounded-lg shadow-sm ">
    <div className={`p-3 mr-4 rounded-full ${color}`}>
      {icon}
    </div>
    <div>
      <p className="mb-1 text-sm text-gray-600" >
        {title}
      </p>
      <p className="text-lg font-semibold text-gray-700 ">
        {value}
      </p>
    </div>
  </div>
);

const Dashboard = () => {
  // ✅ Static Data
  const data = {
    todayConversions: 45,
    todayClicks: 320,
    conversionRate: 14.06,
    todayEarnings: 2250,
    offers: [
      {
        id: 1,
        name: "Amazon Offer",
        todayLeads: 10,
        todayClicks: 80,
        totalLeads: 200,
        totalClicks: 1500,
      },
      {
        id: 2,
        name: "Flipkart Deal",
        todayLeads: 15,
        todayClicks: 120,
        totalLeads: 300,
        totalClicks: 2000,
      },
      {
        id: 3,
        name: "Meesho Campaign",
        todayLeads: 20,
        todayClicks: 120,
        totalLeads: 500,
        totalClicks: 3500,
      },
    ],
  };

  return (
    <div className="container px-6 py-8 mx-auto">

      {/* 🔹 Stats Cards */}
      <div className="grid gap-6 mb-8 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Today Conversions"
          value={data.todayConversions}
          icon={<Users size={20} />}
          color="bg-orange-100 text-orange-500"
        />

        <StatCard
          title="Today Clicks"
          value={data.todayClicks}
          icon={<MousePointer size={20} />}
          color="bg-teal-100 text-teal-500"
        />

        <StatCard
          title="Conversion Rate"
          value={`${data.conversionRate}%`}
          icon={<TrendingUp size={20} />}
          color="bg-blue-100 text-blue-500"
        />

        <StatCard
          title="Today Earnings"
          value={`₹${data.todayEarnings}`}
          icon={<DollarSign size={20} />}
          color="bg-green-100 text-green-500"
        />
      </div>

      {/* 🔹 Offers Table */}
      <div className="w-full bg-white  rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full whitespace-nowrap">
            
            <thead>
              <tr className="text-xs font-semibold text-left text-gray-500 uppercase border-b bg-gray-50 ">
                <th className="px-6 py-4">Offer</th>
                <th className="px-6 py-4">Today Leads</th>
                <th className="px-6 py-4">Today Clicks</th>
                <th className="px-6 py-4">Total Leads</th>
                <th className="px-6 py-4">Total Clicks</th>
              </tr>
            </thead>

            <tbody className="divide-y dark:divide-gray-700">
              {data.offers.map((offer) => (
                <tr
                  key={offer.id}
                  className="hover:bg-gray-50 dark:hover:bg-gray-700/50"
                >
                  <td className="px-6 py-4 font-medium">
                    {offer.name}
                  </td>
                  <td className="px-6 py-4">{offer.todayLeads}</td>
                  <td className="px-6 py-4">{offer.todayClicks}</td>
                  <td className="px-6 py-4">{offer.totalLeads}</td>
                  <td className="px-6 py-4">{offer.totalClicks}</td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
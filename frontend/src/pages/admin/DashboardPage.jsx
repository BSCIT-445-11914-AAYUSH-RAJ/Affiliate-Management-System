import React , {useState,useEffect}from "react";

import axios from "axios";

const BACKEND_API = import.meta.env.VITE_BACKEND_API_URL;

const AdminDashboard = () => {
  // Static dashboard data
  const dashboardStats = {
    todayConversions: 61,
    todayClicks: 129,
    conversionRate: "47.29%",
    todayEarnings: 183,
  };


  return (
    <div className="container px-6 mx-auto grid">
      <h2 className="my-6 text-2xl font-semibold text-gray-700">
        Admin Dashboard
      </h2>

      {/* Cards */}
      <div className="grid gap-6 mb-8 md:grid-cols-2 xl:grid-cols-4">
        {/* Today Conversions */}
        <div className="flex items-center p-4 bg-white rounded-lg shadow-xs">
          <div className="p-3 mr-4 text-orange-500 bg-orange-100 rounded-full">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <div>
            <p className="mb-2 text-sm font-medium text-gray-600">
              Today Conversions
            </p>
            <p className="text-lg font-semibold text-gray-700">
              {dashboardStats.todayConversions}
            </p>
          </div>
        </div>

        {/* Today Clicks */}
        <div className="flex items-center p-4 bg-white rounded-lg shadow-xs">
          <div className="p-3 mr-4 text-teal-500 bg-teal-100 rounded-full">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M18 5v8a2 2 0 01-2 2h-5l-5 4v-4H4a2 2 0 01-2-2V5a2 2 0 012-2h12a2 2 0 012 2z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <div>
            <p className="mb-2 text-sm font-medium text-gray-600">
              Today Clicks
            </p>
            <p className="text-lg font-semibold text-gray-700">
              {dashboardStats.todayClicks}
            </p>
          </div>
        </div>

        {/* Conversion Rate */}
        <div className="flex items-center p-4 bg-white rounded-lg shadow-xs">
          <div className="p-3 mr-4 text-blue-500 bg-blue-100 rounded-full">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M3 1a1 1 0 000 2h1.22l.305 1.222 1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28L5.97 1.757A1 1 0 005 1H3z" />
            </svg>
          </div>
          <div>
            <p className="mb-2 text-sm font-medium text-gray-600">
              Conversion Rate
            </p>
            <p className="text-lg font-semibold text-gray-700">
              {dashboardStats.conversionRate}
            </p>
          </div>
        </div>

        {/* Today Earnings */}
        <div className="flex items-center p-4 bg-white rounded-lg shadow-xs">
          <div className="p-3 mr-4 text-green-500 bg-green-100 rounded-full">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <div>
            <p className="mb-2 text-sm font-medium text-gray-600">
              Today Earnings
            </p>
            <p className="text-lg font-semibold text-gray-700">
              ₹{dashboardStats.todayEarnings}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

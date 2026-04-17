import React from "react";
import { Link } from "react-router-dom";
import { AlertTriangle } from "lucide-react";

const InvalidLink = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8 text-center">
        
        <div className="flex justify-center mb-4">
          <AlertTriangle className="w-14 h-14 text-red-500" />
        </div>

        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          Invalid or Expired Link
        </h1>

        <p className="text-gray-600 mb-6">
          The tracking link you used is either invalid, expired, or you do not
          have permission to access this offer.
        </p>

        <div className="flex gap-3 justify-center">
          <Link
            to="/publisher/dashboard"
            className="px-5 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition"
          >
            Go to Dashboard
          </Link>

          <Link
            to="/publisher/offers"
            className="px-5 py-2 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition"
          >
            View Offers
          </Link>
        </div>

      </div>
    </div>
  );
};

export default InvalidLink;

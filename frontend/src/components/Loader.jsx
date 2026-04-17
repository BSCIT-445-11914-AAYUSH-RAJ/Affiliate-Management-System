import React from "react";

const Loader = () => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/70 dark:bg-gray-900/70 backdrop-blur-sm">
      <div className="flex flex-col items-center gap-3">
        
        {/* Spinner */}
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>

        {/* Text */}
        <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
          Please wait...
        </p>
      </div>
    </div>
  );
};

export default Loader;

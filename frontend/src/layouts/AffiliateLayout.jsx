// AffiliateLayout.jsx
import { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import AffiliateSidebar from "../components/Affiliate/AffiliateSidebar";
import AffiliateHeader from "../components/Affiliate/AffiliateHeader";

const AffiliateLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsSidebarOpen(window.innerWidth >= 1024);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <AffiliateSidebar 
        isSidebarOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* Main Content */}
      <div className="flex flex-col flex-1">
        {/* Header */}
        <AffiliateHeader 
          onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)}
        />

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-white border-t border-gray-200 py-4 px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <p className="text-sm text-gray-600">
              © 2026 Affiliate Dashboard. All rights reserved.
            </p>
            <div className="flex items-center space-x-4 mt-2 md:mt-0">
              <a href="#" className="text-sm text-gray-600 hover:text-blue-600 transition duration-150">
                Support
              </a>
              <span className="text-gray-300">|</span>
              <a href="#" className="text-sm text-gray-600 hover:text-blue-600 transition duration-150">
                Terms
              </a>
              <span className="text-gray-300">|</span>
              <a href="#" className="text-sm text-gray-600 hover:text-blue-600 transition duration-150">
                Privacy
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default AffiliateLayout;
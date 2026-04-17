// components/affiliate/AffiliateSidebar.jsx
import { NavLink } from "react-router-dom";
import { useState } from "react";

const AffiliateSidebar = ({ isSidebarOpen, onClose }) => {
  const [openSubmenus, setOpenSubmenus] = useState({
    offers: false,
    reports: false
  });

  const menuItems = [
    { 
      path: "/publisher", 
      label: "Dashboard", 
      icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" 
    },
    { 
      path: "/publisher/offers/my", 
      label: "Offers", 
      icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01",
      submenu: [
        { path: "/publisher/offers/my", label: "My Offers (Approved)" },
        { path: "/publisher/offers/newly-assigned", label: "Newly Assigned" },
        { path: "/publisher/offers/pending", label: "Approval Pending" },
        { path: "/publisher/offers/expired", label: "Expired" }
      ]
    },
    // { 
    //   path: "/publisher/reports", 
    //   label: "Reports", 
    //   icon: "M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10",
    //   submenu: [
    //     { path: "/publisher/reports/general", label: "Reports" },
    //     { path: "/publisher/reports/offers", label: "Offer Reports" }
    //   ]
    // },
    // { 
    //   path: "/publisher/global-postback", 
    //   label: "Global Postback", 
    //   icon: "M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" 
    // },
    // { 
    //   path: "/publisher/billing", 
    //   label: "Payment Request", 
    //   icon: "M3 5H21V19H3V5ZM8 16H16M8 12H16M8 8H12" 
    // },
    { 
      path: "/publisher/contact", 
      label: "Contact", 
      icon: "M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" 
    },
   
  ];

  const toggleSubmenu = (menuName) => {
    setOpenSubmenus(prev => ({
      ...prev,
      [menuName]: !prev[menuName]
    }));
  };

  return (
    <>
      {/* Overlay for mobile */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed lg:static inset-y-0 left-0 z-40
          w-64 bg-white border-r border-gray-200
          transform transition-transform duration-300 ease-in-out
          flex flex-col
          ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0
        `}
      >
        {/* Logo Section */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-xl">F</span>
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900">Freaky_Ticker</h1>
              <p className="text-xs text-gray-500">Affiliate Dashboard</p>
            </div>
          </div>
        </div>

        {/* Navigation Menu */}
        <div className="flex-1 overflow-y-auto py-4">
          <nav className="space-y-1">
            {menuItems.map((item) => {
              const isActive = window.location.pathname === item.path;
              const hasSubmenu = item.submenu && item.submenu.length > 0;
              const isSubmenuOpen = openSubmenus[item.label.toLowerCase()] || false;

              return (
                <div key={item.path} className="px-6">
                  {/* Main Menu Item */}
                  {hasSubmenu ? (
                    <>
                      <button
                        onClick={() => toggleSubmenu(item.label.toLowerCase())}
                        className={`
                          w-full flex items-center justify-between px-0 py-3 text-sm font-semibold
                          transition-colors duration-150 hover:text-gray-800
                          ${isActive ? 'text-gray-800' : 'text-gray-500'}
                        `}
                      >
                        <div className="flex items-center">
                          <svg
                            className={`w-5 h-5 mr-4 ${isActive ? 'text-gray-800' : 'text-gray-500'}`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                          </svg>
                          <span>{item.label}</span>
                        </div>
                        <svg
                          className={`w-4 h-4 transition-transform duration-200 ${isSubmenuOpen ? 'transform rotate-180' : ''}`}
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </button>

                      {/* Submenu */}
                      {isSubmenuOpen && (
                        <div className="ml-9 space-y-1 py-2">
                          {item.submenu.map((subItem) => (
                            <NavLink
                              key={subItem.path}
                              to={subItem.path}
                              onClick={onClose}
                              className={({ isActive }) =>
                                `block px-2 py-1 text-sm font-medium transition-colors duration-150
                                ${isActive
                                  ? 'text-gray-800 dark:text-gray-200'
                                  : 'text-gray-500 hover:text-gray-800 dark:hover:text-gray-200'
                                }`
                              }
                            >
                              {subItem.label}
                            </NavLink>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <NavLink
                      to={item.path}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `flex items-center px-0 py-3 text-sm font-semibold
                        transition-colors duration-150 hover:text-gray-800
                        ${isActive
                          ? 'relative text-gray-800'
                          : 'text-gray-500 hover:text-gray-800'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          {isActive && (
                            <span
                              className="absolute inset-y-0 left-0 w-1 bg-purple-600 rounded-tr-lg rounded-br-lg"
                              aria-hidden="true"
                            />
                          )}
                          <svg
                            className={`w-5 h-5 mr-4 ${isActive ? 'text-gray-800' : 'text-gray-500'}`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                          </svg>
                          <span>{item.label}</span>
                        </>
                      )}
                    </NavLink>
                  )}
                </div>
              );
            })}
          </nav>
        </div>

        {/* Bottom Section */}
        <div className="p-4 border-t border-gray-200">
          <div className="p-3 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg mb-3">
            <div className="flex items-center mb-2">
              <svg
                className="w-4 h-4 text-purple-600 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <p className="text-xs font-medium text-purple-700">Need help?</p>
            </div>
            <a href="#" className="text-xs text-purple-600 hover:text-purple-800">
              Contact Support →
            </a>
          </div>

          <NavLink
            to="/logout"
            className="w-full flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-purple-600 to-purple-700 rounded-lg hover:from-purple-700 hover:to-purple-800 transition-all duration-200"
          >
            <svg
              className="w-4 h-4 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
              />
            </svg>
            Logout
          </NavLink>
        </div>
      </aside>
    </>
  );
};

export default AffiliateSidebar;
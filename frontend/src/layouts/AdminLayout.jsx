// AdminLayout.jsx
import { useState, useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import AdminSidebar from "../components/Admin/SideBar";

const AdminLayout = () => {
  const navigate = useNavigate();

  const [isSideMenuOpen, setIsSideMenuOpen] = useState(false);
  const [userProfile, setUserProfile] = useState(null);

  // 🔐 Auth Guard + Load Admin
  useEffect(() => {
    document.title = "Admin Dashboard - AffiliatePro";

    const token = localStorage.getItem("admin_token");
    const admin = localStorage.getItem("admin");

    if (!token || !admin) {
      navigate("/admin/login");
      return;
    }

    try {
      const parsedAdmin = JSON.parse(admin);

      setUserProfile({
        id: parsedAdmin.id,
        email: parsedAdmin.email,
        fullName: parsedAdmin.fullName,
        phone: parsedAdmin.phone,
        role: "Admin",
      });
    } catch (err) {
      console.error("Invalid admin data");
      navigate("/admin/login");
    }
  }, [navigate]);

  // 📱 Responsive Sidebar
  useEffect(() => {
    const handleResize = () => {
      setIsSideMenuOpen(window.innerWidth >= 1024);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // 🚪 Logout
  const handleLogout = () => {
    localStorage.removeItem("admin_token");
    localStorage.removeItem("admin");
    navigate("/admin/login");
  };

  // ⛔ Prevent render until userProfile loads
  if (!userProfile) {
    return null; // or loader
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <AdminSidebar
        isSideMenuOpen={isSideMenuOpen}
        onClose={() => setIsSideMenuOpen(false)}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
     <header className="sticky top-0 z-50 bg-white border-b shadow-sm">
  <div className="px-4 sm:px-6 lg:px-8">
    <div className="flex items-center justify-between h-16">
      
      {/* Left */}
      <div className="flex items-center">
        <button
          onClick={() => setIsSideMenuOpen(!isSideMenuOpen)}
          className="lg:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100"
        >
          ☰
        </button>

        <span className="ml-4 text-sm md:text-lg text-gray-700 font-medium">
          Admin Dashboard
        </span>
      </div>

      {/* Right */}
      <div className="relative group">
        <button className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100">
          <div className="text-left hidden md:block">
            <p className="text-sm font-semibold text-gray-900">
              {userProfile.fullName}
            </p>
            <p className="text-xs text-gray-500">
              {userProfile.email}
            </p>
          </div>

          <svg
            className="w-4 h-4 text-gray-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>

        {/* Dropdown */}
        <div className="absolute right-0 mt-2 w-64 bg-white border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition">
          <div className="p-4 border-b space-y-1">
            <p className="font-medium text-gray-900">
              {userProfile.fullName}
            </p>
            <p className="text-sm text-gray-500">
              {userProfile.email}
            </p>
            <p className="text-sm text-gray-500">
              📞 {userProfile.phone}
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
          >
            Logout
          </button>
        </div>
      </div>


      
    </div>
  </div>
</header>


        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>

        {/* Footer */}
        <footer className="bg-white border-t py-4 px-6 text-sm text-gray-500">
          © 2026 AffiliatePro. All rights reserved.
        </footer>
      </div>
    </div>
  );
};

export default AdminLayout;

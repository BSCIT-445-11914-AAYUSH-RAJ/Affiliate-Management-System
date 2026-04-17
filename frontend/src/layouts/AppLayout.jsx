import { Route } from "react-router-dom";

import AdminDashboard from "../pages/admin/AdminDashboard";
import Users from "../pages/admin/Users";
import Advertisers from "../pages/admin/Advertisers";
import Settings from "../pages/admin/Settings";

const AdminRoutes = (
  <>
    <Route path="dashboard" element={<AdminDashboard />} />
    <Route path="users" element={<Users />} />
    <Route path="advertisers" element={<Advertisers />} />
    <Route path="settings" element={<Settings />} />
  </>
);

export default AdminRoutes;

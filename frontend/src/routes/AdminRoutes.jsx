// src/routes/AdminRoutes.jsx
import { Route } from "react-router-dom";

import AdminDashboard from "../pages/admin/DashboardPage";
import AdvertiserPage from "../pages/admin/AdvertiserPage";
import Affiliates from "../pages/admin/Affiliates";
import AffiliatePending from "../pages/admin/AffiliatePending";
import Payments from "../pages/admin/PaymentPage";
// import Settings from "../pages/admin/Settings";
import OffersPage from "../pages/admin/OfferPage";
import OfferApprovalPage from "../pages/admin/OfferApprovalPage";
import IpWhitelist from "../pages/admin/IpWhitelist";
import Postback from "../pages/admin/PostbackPage";
import TrashPage from "../pages/admin/TrashPage"
import CreateOfferPage from "../pages/admin/CreateOffer";
import EditOfferPage from "../pages/admin/EditOfferPage";
const AdminRoutes = (
  <>
    {/* default route → /admin */}
    <Route index element={<AdminDashboard />} />

    <Route path="dashboard" element={<AdminDashboard />} />
    <Route path="offers" element={<OffersPage />} />
    <Route path="offers/create" element={<CreateOfferPage />} />
   <Route path="offers/edit/:id" element={<EditOfferPage />} />

    <Route path="offer-approval" element={<OfferApprovalPage />} />
    <Route path="advertisers" element={<AdvertiserPage />} />
    <Route path="affiliates" element={<Affiliates />} />
    <Route path="affiliate-pending" element={<AffiliatePending />} />
    <Route path="payments" element={<Payments />} />
    <Route path="postback" element={<Postback />}/>
    <Route path="ip-whitelist" element={<IpWhitelist/>} />
    <Route path="trash" element={<TrashPage/>} />

    {/* <Route path="settings" element={<Settings />} /> */}
  </>
);

export default AdminRoutes;

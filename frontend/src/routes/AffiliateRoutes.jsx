import { Route } from "react-router-dom";
import Dashboard from "../pages/affiliate/DashboardPage";
// import Profile from "../pages/affiliate/Profile";
// import Reports from "../pages/affiliate/Reports";
import MyOfferPage from "../pages/affiliate/offerSection/MyOfferPage";
import NewAssignedPage from "../pages/affiliate/offerSection/NewAssignedPage";
import ApprovalPendingPage from "../pages/affiliate/offerSection/ApprovalPage";
import ExpirePage from "../pages/affiliate/offerSection/ExpirePage";
import TrackingLinkPage from "../pages/affiliate/offerSection/TrackingLinkPage";
import GlobalPostbackpage from "../pages/affiliate/GlobalPostbackpage";
import BillingPage from "../pages/affiliate/BiilingPage";
import ContactPage from "../pages/affiliate/ContactPage";

const AffiliateRoutes = (
  <>
    {/* Default: /publisher */}
    <Route index element={<Dashboard />} />

    {/* /publisher/dashboard */}
    <Route path="dashboard" element={<Dashboard />} />

    {/* Offer routes */}
    <Route path="offers/my" element={<MyOfferPage />} />
    <Route path="offers/newly-assigned" element={<NewAssignedPage />} />
    <Route path="offers/pending" element={<ApprovalPendingPage />} />
    <Route path="offers/expired" element={<ExpirePage />} />
    <Route path="offers/tracking-link/:id" element={<TrackingLinkPage />} />
    <Route path="global-postback" element={<GlobalPostbackpage />} />
    <Route path="billing" element={<BillingPage />} />
    <Route path="contact" element={<ContactPage />} />
    {/*
    <Route path="profile" element={<Profile />} />
    <Route path="reports" element={<Reports />} />
    */}
  </>
);

export default AffiliateRoutes;

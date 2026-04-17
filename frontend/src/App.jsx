import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider } from "./AuthContext";

import AuthLayout from "./layouts/AuthLayout";
import AffiliateLayout from "./layouts/AffiliateLayout";
import AdminLayout from "./layouts/AdminLayout";

import AffiliateLogin from "./pages/affiliate/AffiliateLogin";
import AffiliateSignup from "./pages/affiliate/AffiliateSignup";
import AffiliateForgetPassword from "./pages/affiliate/AffiliateForgetPassword";

import AdminLogin from "./pages/admin/auth/AdminLogin";
import AdminSignup from "./pages/admin/auth/AdminSignup";
import AdminForgetPassword from "./pages/admin/auth/ForgetPassword";

import AffiliateRoutes from "./routes/AffiliateRoutes";
import AdminRoutes from "./routes/AdminRoutes";
import AdminProtectedRoute from "./routes/AdminProtectedRoute";
import PublisherProtectedRoute from "./routes/PublisherProtectedRoute";
import LandingPage from "./pages/LandingPage";
import InvalidLink from "./pages/InvalidLink";

import Contact from "./pages/Contact";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import About from "./pages/About";

import MainLayout from "./components/MainLayout"
import { Toaster } from "react-hot-toast";
function App() {
  return (
    <AuthProvider>
      <Toaster />
      <Router>
        <Routes>
          {/* 🌐 Landing Page */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/about" element={<MainLayout><About /></MainLayout>} />
          <Route path="/privacy-policy" element={<MainLayout><PrivacyPolicy /></MainLayout>} />
          <Route path="/term-and-service" element={<MainLayout> <TermsOfService /></MainLayout>} />
          <Route path="/contact" element={<MainLayout><Contact /></MainLayout>} />
          {/* ================= PUBLISHER AUTH ================= */}
          <Route element={<AuthLayout />}>
            <Route path="/publisher/login" element={<MainLayout><AffiliateLogin /> </MainLayout>} />
            <Route path="/publisher/signup" element={<MainLayout><AffiliateSignup /></MainLayout>} />
            <Route
              path="/publisher/forgot-password"
              element={<AffiliateForgetPassword />}
            />
          </Route>

          {/* ================= PUBLISHER DASHBOARD ================= */}

          <Route element={<PublisherProtectedRoute />}>
            <Route path="/publisher" element={<AffiliateLayout />}>
              {AffiliateRoutes}
            </Route>
          </Route>

          {/* ================= PUBLISHER DASHBOARD ================= */}
          <Route path="/invalid-link" element={<InvalidLink />} />

          {/* ================= ADMIN AUTH ================= */}
          <Route element={<AuthLayout />}>
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/signup" element={<AdminSignup />} />
            <Route
              path="/admin/forget-password"
              element={<AdminForgetPassword />}
            />
          </Route>

          {/* ================= ADMIN DASHBOARD (PROTECTED) ================= */}
          <Route element={<AdminProtectedRoute />}>
            <Route path="/admin" element={<AdminLayout />}>
              {AdminRoutes}
            </Route>
          </Route>

          {/* ❌ 404 */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;

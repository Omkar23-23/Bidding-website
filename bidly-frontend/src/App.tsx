import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "./components/ui/sonner";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { AuthProvider } from "./context/AuthContext";
import { ProtectedRoute } from "./components/ProtectedRoute";

// Home
import { HomePage } from "./pages/HomePage";

// Auctions
import { AuctionsListPage } from "./pages/AuctionsListPage";
import { AuctionDetailPage } from "./pages/AuctionDetailPage";

// Authentication
import { LoginPage } from "./pages/LoginPage";
import { RegisterPage } from "./pages/RegisterPage";
import { ForgotPasswordPage } from "./pages/ForgotPasswordPage";
import { ResetPasswordPage } from "./pages/ResetPasswordPage";

// User Dashboard
import { DashboardHome } from "./pages/DashboardHome";
import { MyBidsPage } from "./pages/MyBidsPage";
import { WonAuctionsPage } from "./pages/WonAuctionsPage";
import { FavoritesPage } from "./pages/FavoritesPage";
import { NotificationsPage } from "./pages/NotificationsPage";
import { ProfilePage } from "./pages/ProfilePage";
import { AddressListPage } from "./pages/AddressListPage";
import { AddAddressPage } from "./pages/AddAddressPage";
import { EditAddressPage } from "./pages/EditAddressPage";
import { MyOrdersPage } from "./pages/MyOrdersPage";

// Sell
import { CreateAuctionPage } from "./pages/CreateAuctionPage";
import { EditAuctionPage } from "./pages/EditAuctionPage";
import { MyListingsPage } from "./pages/MyListingsPage";

// Cashout & Delivery
import { CashoutPage } from "./pages/CashoutPage";
import { DeliveryOptionsPage } from "./pages/DeliveryOptionsPage";
import { OrderReviewPage } from "./pages/OrderReviewPage";
import { OrderSuccessPage } from "./pages/OrderSuccessPage";
import { PaymentStatusPage } from "./pages/PaymentStatusPage";

// Orders
import { OrderHistoryPage } from "./pages/OrderHistoryPage";
import { OrderDetailPage } from "./pages/OrderDetailPage";
import { InvoicePage } from "./pages/InvoicePage";

// Admin
import { AdminDashboard } from "./pages/AdminDashboard";
import { ManageUsersPage } from "./pages/ManageUsersPage";
import { ManageAuctionsPage } from "./pages/ManageAuctionsPage";
import { PaymentManagementPage } from "./pages/PaymentManagementPage";
import { ReportsPage } from "./pages/ReportsPage";
import { AdminSettingsPage } from "./pages/AdminSettingsPage";

// Support
import { HelpPage } from "./pages/HelpPage";
import { FAQPage } from "./pages/FAQPage";
import { ContactSupportPage } from "./pages/ContactSupportPage";

// Legal
import { TermsAndConditionsPage } from "./pages/TermsAndConditionsPage";
import { PrivacyPolicyPage } from "./pages/PrivacyPolicyPage";

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-1">
            <Routes>
            {/* Home */}
            <Route path="/" element={<HomePage />} />

            {/* Auctions */}
            <Route
              path="/auctions"
              element={<AuctionsListPage />}
            />
            <Route
              path="/auctions/:id"
              element={<AuctionDetailPage />}
            />

            {/* Authentication */}
            <Route path="/login" element={<LoginPage />} />
            <Route
              path="/register"
              element={<RegisterPage />}
            />
            <Route
              path="/forgot-password"
              element={<ForgotPasswordPage />}
            />
            <Route
              path="/reset-password"
              element={<ResetPasswordPage />}
            />

            {/* User Dashboard */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <DashboardHome />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/bids"
              element={
                <ProtectedRoute>
                  <MyBidsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/won"
              element={
                <ProtectedRoute>
                  <WonAuctionsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/favorites"
              element={
                <ProtectedRoute>
                  <FavoritesPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/notifications"
              element={
                <ProtectedRoute>
                  <NotificationsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/profile"
              element={
                <ProtectedRoute>
                  <ProfilePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/addresses"
              element={
                <ProtectedRoute>
                  <AddressListPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/addresses/add"
              element={
                <ProtectedRoute>
                  <AddAddressPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/addresses/edit/:id"
              element={
                <ProtectedRoute>
                  <EditAddressPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/orders"
              element={
                <ProtectedRoute>
                  <MyOrdersPage />
                </ProtectedRoute>
              }
            />

            {/* Sell */}
            <Route
              path="/sell/create"
              element={
                <ProtectedRoute>
                  <CreateAuctionPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/sell/edit/:id"
              element={
                <ProtectedRoute>
                  <EditAuctionPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/sell/listings"
              element={
                <ProtectedRoute>
                  <MyListingsPage />
                </ProtectedRoute>
              }
            />

            {/* Cashout & Delivery */}
            <Route
              path="/cashout/:auctionId"
              element={
                <ProtectedRoute>
                  <CashoutPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/delivery-options"
              element={
                <ProtectedRoute>
                  <DeliveryOptionsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/order-review"
              element={
                <ProtectedRoute>
                  <OrderReviewPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/order-success/:orderId"
              element={
                <ProtectedRoute>
                  <OrderSuccessPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/payment-status/:paymentId"
              element={
                <ProtectedRoute>
                  <PaymentStatusPage />
                </ProtectedRoute>
              }
            />

            {/* Orders */}
            <Route
              path="/orders"
              element={
                <ProtectedRoute>
                  <OrderHistoryPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/orders/:orderId"
              element={
                <ProtectedRoute>
                  <OrderDetailPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/orders/:orderId/invoice"
              element={
                <ProtectedRoute>
                  <InvoicePage />
                </ProtectedRoute>
              }
            />

            {/* Admin */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/users"
              element={
                <ProtectedRoute>
                  <ManageUsersPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/auctions"
              element={
                <ProtectedRoute>
                  <ManageAuctionsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/payments"
              element={
                <ProtectedRoute>
                  <PaymentManagementPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/reports"
              element={
                <ProtectedRoute>
                  <ReportsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/settings"
              element={
                <ProtectedRoute>
                  <AdminSettingsPage />
                </ProtectedRoute>
              }
            />

            {/* Support */}
            <Route path="/help" element={<HelpPage />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route
              path="/contact"
              element={<ContactSupportPage />}
            />

            {/* Legal */}
            <Route
              path="/terms"
              element={<TermsAndConditionsPage />}
            />
            <Route
              path="/privacy"
              element={<PrivacyPolicyPage />}
            />
          </Routes>
          </main>
          <Footer />
          <Toaster />
        </div>
      </AuthProvider>
    </Router>
  );
}
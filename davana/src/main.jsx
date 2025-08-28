import './i18n';
import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import './css/general.scss';
import { BrandProvider } from "./BrandContext";
import HomePage from './home.jsx';
import ViewAll from './view-all.jsx';
import SignUp from './signup.jsx';
import LogIn from './login.jsx';
import VerificationCode from './verification-code.jsx';
import About from './about.jsx';
import Cart from './cart.jsx';
import Favorite from './favorite.jsx';
import Payment from './payment.jsx';
import Profile from './profile.jsx';
import History from './history.jsx';
import OrderDetails from './order-datails.jsx';
import AdminPage from './admin.jsx';
import AboutAdmin from './aboutAdmin.jsx';
import AdminDashboard from './admin-dashboard.jsx';
import OrderDetailsAdmin from './order-datails-admin.jsx';
import AddNewProduct from './add-new-product.jsx';
import ProductDetails from './product-details.jsx';
import ProductInfo from './product-info.jsx';
import TermsConditions from './terms-conditions.jsx';
import PrivacyPolicy from './PrivacyPolicy.jsx';
import Page404 from './404.jsx';
import Test from './test.jsx';

function ProtectedRoute({ element, requiredRole = null }) {
  const role = localStorage.getItem('role');
  const email = localStorage.getItem('email');

  if (!email) {
    return <Navigate to="/log-in" />;
  }

  if (requiredRole && role !== 'Admin') {
    return <Page404 />;
  }

  return element;
}

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [homeSearchQuery, setHomeSearchQuery] = useState('');

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  return (
    <BrandProvider>
      <Router
        future={{
          v7_startTransition: true,
          v7_relativeSplatPath: true,
        }}
      >
        <Routes>
          {/* Home Page with Search Functionality */}
          <Route
            path="/"
            element={
              <HomePage 
                searchQuery={homeSearchQuery} 
                onSearch={(query) => setHomeSearchQuery(query)} 
              />
            }
          />
          {/* View All Page with Search Functionality */}
          <Route
            path="/view-all"
            element={<ViewAll searchQuery={searchQuery} onSearch={handleSearch} />}
          />

          {/* Other Routes */}
          <Route path="/sign-up" element={<SignUp />} />
          <Route path="/log-in" element={<LogIn />} />
          <Route path="/verification-code" element={<VerificationCode />} />
          <Route path="/about" element={<About />} />
          <Route path="/terms-conditions" element={<TermsConditions />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/test" element={<Test />} />

          {/* Protected Routes */}
          <Route
            path="/cart"
            element={<ProtectedRoute element={<Cart />} />}
          />
          <Route
            path="/favorite"
            element={<ProtectedRoute element={<Favorite />} />}
          />
          <Route
            path="/payment"
            element={<ProtectedRoute element={<Payment />} />}
          />
          <Route
            path="/profile"
            element={<ProtectedRoute element={<Profile />} />}
          />
          <Route
            path="/history"
            element={<ProtectedRoute element={<History />} />}
          />
          <Route
            path="/order-details/:orderId"
            element={<ProtectedRoute element={<OrderDetails />} />}
          />
          <Route
            path="/order-details-admin/:orderId"
            element={
              <ProtectedRoute
                element={<OrderDetailsAdmin />}
                requiredRole="admin"
              />
            }
          />
          <Route
            path="/admin"
            element={
              <ProtectedRoute
                element={<AdminPage />}
                requiredRole="admin"
              />
            }
          />
          <Route
            path="/about-admin"
            element={
              <ProtectedRoute
                element={<AboutAdmin />}
                requiredRole="admin"
              />
            }
          />
          <Route
            path="/admin-dashboard"
            element={
              <ProtectedRoute
                element={<AdminDashboard />}
                requiredRole="admin"
              />
            }
          />
          <Route
            path="/add-new-product"
            element={
              <ProtectedRoute
                element={<AddNewProduct />}
                requiredRole="admin"
              />
            }
          />
          <Route
            path="/product-details"
            element={<ProtectedRoute element={<ProductDetails />} />}
          />
          <Route
            path="/product-info/:productId"
            element={<ProtectedRoute element={<ProductInfo />} />}
          />
          <Route path="*" element={<Page404 />} />
        </Routes>
      </Router>
    </BrandProvider>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
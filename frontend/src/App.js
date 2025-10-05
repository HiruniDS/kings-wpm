import { GoogleOAuthProvider } from "@react-oauth/google";
import './index.css';
import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Header from './components/Header';
import Home from "./components/Home";
import Login from './components/Login';
import SignUp from './components/SignUp';
import AdminDashboard from "./components/AdminDash";
import AdminRoute from "./components/AdminRoute";
import CustomerRoute from "./components/CustomerRoute";
import Footer from './components/Footer';
import UserProfile from './components/UserProfile';
import About from './components/About';
import Gallery from './components/Gallery';
import Services from './components/Services';
import MultiStepForm from './components/MultiStepForm';
import CustomerMessages from "./components/CustomerMessages";
import ContactUs from './components/ContactUs';
import NoticeList from './components/NoticeList';

import AFloralDecorByType from "./components/AFloralDecorByType";
import AllFloralNormalDetails from "./components/AllFloralNormalDetails";
import AllFloralSpecialDetails from "./components/AllFloralSpecialDetails";
import CFloralSpecialDetails from "./components/CFloralSpecialDetails";
import CFloralNormalDetails from "./components/CFloralNormalDetails";
import CustomerFloralSpecialRequest from "./components/CustomerFloralSpecialRequest";
import FloralNormalRequest from "./components/FloralNormalRequest";
import FloralsAdmin from "./components/FloralsAdmin";
import FloralsMain from "./components/FloralsMain";
import FloralDecor from "./components/FloralDecor";
import AddPastFloralOrder  from "./components/AddPastFloralOrder"
import Customization  from "./components/Customization"
import ReplyCustomization from './components/ReplyCustomization';
import CustomerCustomizations from './components/CustomerCustomizations';

import AddAppointment from './components/AddAppointment';
import AllAppointments from './components/AllAppointments';
import Appointments from './components/Appointments';


import { AuthProvider } from "./components/AuthContext"; 
import CakeDesignForm from './components/CakeDesignForm';
import CakeList from './components/CakeList';
import CartPage from './components/CartPage';
import PMHome from './components/PMHome';
import PMPackages from './components/PMPackages';
import PMBooking from './components/PMBooking';
import PMReports from './components/PMReports';
import PMAdminLogin from './components/PMAdminLogin';
import PMAdminDashboard from './components/PMAdminDashboard';
// Helper component to scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
};

function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <GoogleOAuthProvider clientId={process.env.REACT_APP_GOOGLE_CLIENT_ID}>
    <AuthProvider>
    <Router>
      <ScrollToTop />
      <Header user={user} onLogout={handleLogout} />
      
      <main style={{ minHeight: "80vh" }}>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login onLogin={setUser} />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/profile" element={<UserProfile user={user} />} />
          <Route path="/about" element={<About />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/services" element={<Services />} />
          <Route path="/custom-event" element={<MultiStepForm />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/notice-list" element={<NoticeList />} />
          <Route path="/florals-main" element={<FloralsMain />} />
          <Route path="/florals-admin" element={<FloralsAdmin />} />
          <Route path="/floral-normal-request" element={<FloralNormalRequest />} />
          <Route path="/customer-florals-special-request" element={<CustomerFloralSpecialRequest />} />
          <Route path="/c-floral-normal-details" element={<CFloralNormalDetails/>} />
          <Route path="/c-floral-special-details" element={<CFloralSpecialDetails />} />
          <Route path="/all-floral-normal-details" element={<AllFloralNormalDetails />} />
          <Route path="/all-floral-special-details" element={< AllFloralSpecialDetails/>} />
          <Route path="/a-floral-decor-by-type" element={< AFloralDecorByType/>} />
          <Route path="/floral-decor" element={< FloralDecor/>} />
          <Route path="/add-past-floral-order" element={< AddPastFloralOrder/>} />
          <Route path="/customization" element={<Customization/>} />
          <Route path="/reply-customization" element={<ReplyCustomization/>} />
          <Route path="/customer-customization" element={<CustomerCustomizations/>} />

          <Route path="/add_appointment" element={<AddAppointment/>} />
          <Route path="/all_appointments" element={<AllAppointments/>} />
          <Route path="/appointments" element={<Appointments/>} />


           

          <Route path="/cake-design" element={< CakeDesignForm/>} />
           <Route path="/cake-list" element={< CakeList/>} />
          <Route path="/cart" element={<CartPage />} />
          {/* Package Management */}
          <Route path="/packages-home" element={<PMHome />} />
          <Route path="/packages" element={<PMPackages />} />
          <Route path="/packages/booking" element={<PMBooking />} />
          <Route path="/pm-admin/login" element={<PMAdminLogin />} />
          <Route path="/pm-admin/reports" element={<PMReports />} />
          <Route path="/pm-admin/dashboard" element={<PMAdminDashboard />} />
          
          {/* Admin protected routes */}
          <Route
            path="/admin"
            element={
              <AdminRoute user={user}>
                <AdminDashboard />
              </AdminRoute>
            }
          />

          {/* Customer protected route */}
          <Route
            path="/customer/messages"
            element={
              <CustomerRoute user={user}>
                <CustomerMessages customerEmail={user?.email} />
              </CustomerRoute>
            }
          />
        </Routes>
      </main>

      <Footer />
    </Router>
    </AuthProvider>
    </GoogleOAuthProvider>
  );
}

export default App;

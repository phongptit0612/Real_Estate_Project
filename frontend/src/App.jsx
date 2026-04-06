import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import VerifyOTP from './pages/Auth/VerifyOTP';
import DashboardLayout from './components/DashboardLayout';
import ManageListings from './pages/Dashboard/ManageListings';
import CreateListing from './pages/Dashboard/CreateListing';
import Properties from './pages/Properties';
import useUserStore from './store/userStore';

function App() {
  const checkAuth = useUserStore(state => state.checkAuth);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/properties" element={<Properties />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verify-otp" element={<VerifyOTP />} />
        
        {/* Private Dashboard Routing */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          {/* Default redirect can be handled logic-side, or bind base path to Manage properties */}
          <Route path="properties" element={<ManageListings />} />
          <Route path="create" element={<CreateListing />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

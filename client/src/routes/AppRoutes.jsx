import { Routes, Route, Outlet } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import ProtectedRoute from './ProtectedRoute';

// Public Pages
import Home from '../pages/Home';
import About from '../pages/About';
import Contact from '../pages/Contact';
import Privacy from '../pages/Privacy';
import HelpCenter from '../pages/HelpCenter';
import Safety from '../pages/Safety';
import Terms from '../pages/Terms';

// Auth Pages
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';

// Passenger Pages
import PassengerDashboard from '../pages/passenger/PassengerDashboard';
import RideResults from '../pages/passenger/RideResults';
import RideHistory from '../pages/passenger/RideHistory';
import Profile from '../pages/passenger/Profile';
import LiveTracking from '../pages/passenger/LiveTracking';

// Driver Pages
import DriverDashboard from '../pages/driver/DriverDashboard';
import DriverProfile from '../pages/driver/DriverProfile';
import ActiveRide from '../pages/driver/ActiveRide';
import Earnings from '../pages/driver/Earnings';

// Admin Pages
import AdminDashboard from '../pages/admin/AdminDashboard';
import Users from '../pages/admin/Users';

const LayoutWrapper = () => (
  <Layout>
    <Outlet /> 
  </Layout>
);

const AppRoutes = () => {
  return (
    <Routes>
      {/* ================= AUTH ROUTES (Bina login ke) ================= */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* ================= PROTECTED ROUTES (Login ke baad) ================= */}
      <Route element={<ProtectedRoute />}>
        <Route element={<LayoutWrapper />}>
          
          {/* Public Pages */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/help" element={<HelpCenter />} />
          <Route path="/safety" element={<Safety />} />
          <Route path="/terms" element={<Terms />} />

          {/* Passenger Routes — sirf passenger ke liye */}
          <Route element={<ProtectedRoute allowedRoles={['passenger']} />}>
            <Route path="/passenger/dashboard" element={<PassengerDashboard />} />
            <Route path="/passenger/results" element={<RideResults />} />
            <Route path="/passenger/history" element={<RideHistory />} />
            <Route path="/passenger/profile" element={<Profile />} />
            <Route path="/passenger/tracking" element={<LiveTracking />} />
          </Route>

          {/* Driver Routes — sirf driver ke liye */}
          <Route element={<ProtectedRoute allowedRoles={['driver']} />}>
            <Route path="/driver/dashboard" element={<DriverDashboard />} />
            <Route path="/driver/profile" element={<DriverProfile />} />
            <Route path="/driver/active-ride" element={<ActiveRide />} />
            <Route path="/driver/earnings" element={<Earnings />} />
          </Route>

          {/* Admin Routes — sirf admin ke liye */}
          <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/users" element={<Users />} />
          </Route>

        </Route>
      </Route>

      {/* 404 Page */}
      <Route path="*" element={
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h1 className="text-6xl font-bold text-gray-300 mb-4">404</h1>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Page Not Found</h2>
            <p className="text-gray-500 mb-8">The page you are looking for does not exist.</p>
            <a href="/" className="bg-brand-blue text-white px-6 py-2.5 rounded-lg font-bold hover:bg-blue-700 transition">
              Go Back Home
            </a>
          </div>
        </div>
      } />
    </Routes>
  );
};

export default AppRoutes;
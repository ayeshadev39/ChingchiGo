import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import driverImg from '../../assets/images/become-a-driver.png';
import api from '../../services/api';

const DriverDashboard = () => {
  const [driver, setDriver] = useState(null);
  const [rides, setRides] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [profileRes, ridesRes] = await Promise.all([
          api.get('/driver/profile'),
          api.get('/driver/active-rides'),
        ]);
        setDriver(profileRes.data.driver);
        setRides(ridesRes.data.rides || []);
      } catch (err) {
        console.error('Error fetching driver data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleStatusChange = async (newStatus) => {
    try {
      await api.patch('/driver/status', { status: newStatus });
      setDriver(prev => ({ ...prev, status: newStatus }));
    } catch (err) {
      alert('Failed to update status');
    }
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center text-xl font-bold">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-blue-50 font-sans">
      
      {/* 1. HERO SECTION */}
      <div className="relative overflow-hidden border-b border-gray-200 w-full">
        <div className="absolute top-0 left-0 w-full md:w-1/2 h-full bg-gradient-to-br from-green-50 to-green-100 z-0"></div>
        <div className="absolute top-0 right-0 w-full md:w-1/2 h-full bg-gradient-to-bl from-blue-50 to-blue-100 z-0"></div>

        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-12">
            
            <div className="w-full md:w-1/2 text-center md:text-left bg-white/40 md:bg-transparent backdrop-blur-sm md:backdrop-blur-none p-6 md:p-0 rounded-3xl">
              <span className="inline-block py-1.5 px-4 rounded-full bg-green-200 text-green-800 font-bold text-sm mb-6 shadow-sm border border-green-300">
                Drive with ChingchiGo
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
                Earn More, <br/>
                <span className="text-green-600">Worry Less.</span>
              </h1>
              <p className="text-gray-700 text-lg md:text-xl mb-8 leading-relaxed font-medium">
                Welcome back, {driver?.user?.name || 'Driver'}! Manage your rides and track your earnings.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Link to="/driver/active-ride" className="bg-green-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-green-700 shadow-xl transition transform hover:-translate-y-1">
                  View Active Rides
                </Link>
                <Link to="/driver/earnings" className="bg-white text-green-700 border border-green-200 px-8 py-4 rounded-xl font-bold text-lg hover:bg-green-50 transition shadow-sm">
                  View Earnings
                </Link>
              </div>
            </div>

            <div className="w-full md:w-1/2 relative flex justify-center">
               <div className="absolute inset-0 bg-blue-300 rounded-full blur-3xl opacity-30 transform scale-90 animate-pulse"></div>
               <img src={driverImg} alt="Driver" className="relative z-10 w-full max-w-md object-cover rounded-3xl shadow-2xl border-4 border-white transform rotate-2 hover:rotate-0 transition duration-500" />
               
               <Link to="/driver/profile" className="absolute -bottom-4 -right-4 bg-white p-4 rounded-2xl shadow-xl z-20 flex items-center gap-3 hover:scale-105 transition">
                 <div className="bg-green-100 p-2 rounded-full text-xl">👤</div>
                 <div>
                   <p className="text-xs text-gray-500 font-bold">Driver Profile</p>
                   <p className="text-sm font-bold text-brand-blue">View Details →</p>
                 </div>
               </Link>
            </div>
          </div>
        </div>
      </div>

      {/* 2. STATUS BAR */}
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-bold">Status</p>
              <p className={`text-2xl font-extrabold capitalize ${driver?.status === 'online' ? 'text-green-600' : 'text-gray-600'}`}>
                {driver?.status || 'offline'}
              </p>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => handleStatusChange('online')}
                className={`px-4 py-2 rounded-xl font-bold text-sm transition ${driver?.status === 'online' ? 'bg-green-500 text-white' : 'bg-gray-100 text-gray-700 hover:bg-green-100'}`}
              >
                Online
              </button>
              <button 
                onClick={() => handleStatusChange('offline')}
                className={`px-4 py-2 rounded-xl font-bold text-sm transition ${driver?.status === 'offline' ? 'bg-red-500 text-white' : 'bg-gray-100 text-gray-700 hover:bg-red-100'}`}
              >
                Offline
              </button>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center text-2xl text-green-600">🛣️</div>
            <div>
              <p className="text-gray-500 text-sm font-bold">Active Rides</p>
              <p className="text-2xl font-extrabold text-gray-800">{rides.length}</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="w-14 h-14 bg-yellow-100 rounded-xl flex items-center justify-center text-2xl text-yellow-600">⭐</div>
            <div>
              <p className="text-gray-500 text-sm font-bold">Rating</p>
              <p className="text-2xl font-extrabold text-gray-800">{driver?.rating || '0.00'} ★</p>
            </div>
          </div>
        </div>
      </div>

      {/* 3. ACTIVE RIDES PREVIEW */}
      {rides.length > 0 && (
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 pb-10">
          <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Your Active Rides</h2>
            <div className="space-y-4">
              {rides.map((ride) => (
                <div key={ride.id} className="bg-gray-50 p-6 rounded-2xl border border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4">
                  <div>
                    <h3 className="font-bold text-gray-800 text-lg">{ride.route_from} ➔ {ride.route_to}</h3>
                    <p className="text-sm text-gray-500">Seats: {ride.booked_seats}/{ride.total_seats} • Fare: Rs. {ride.fare_per_seat}</p>
                  </div>
                  <Link to="/driver/active-ride" className="bg-brand-blue text-white px-6 py-2.5 rounded-xl font-bold hover:bg-blue-700 transition">
                    View Details
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 4. WHY DRIVE WITH US */}
      <div className="py-20">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Why Drive with ChingchiGo?</h2>
            <p className="text-gray-600 mt-3 text-lg">We provide the tools you need to succeed on the road.</p>
          </div>

          <div className="grid grid-cols-1 gap-8">
            <div className="bg-green-500 p-8 rounded-3xl shadow-xl flex flex-col md:flex-row items-center gap-8 hover:-translate-y-1 transition duration-300 relative overflow-hidden group">
              <div className="w-24 h-24 bg-white rounded-2xl flex items-center justify-center text-5xl shadow-lg shrink-0 transform group-hover:rotate-6 transition duration-300 relative z-10">💰</div>
              <div className="relative z-10 text-center md:text-left">
                <h3 className="text-2xl font-bold text-white mb-2">Higher Earnings</h3>
                <p className="text-green-50 text-lg">Faster seat filling means more trips per day. Our app helps you find passengers quickly so you spend less time waiting and more time earning.</p>
              </div>
            </div>

            <div className="bg-blue-500 p-8 rounded-3xl shadow-xl flex flex-col md:flex-row items-center gap-8 hover:-translate-y-1 transition duration-300 relative overflow-hidden group">
              <div className="w-24 h-24 bg-white rounded-2xl flex items-center justify-center text-5xl shadow-lg shrink-0 transform group-hover:rotate-6 transition duration-300 relative z-10">⛽</div>
              <div className="relative z-10 text-center md:text-left">
                <h3 className="text-2xl font-bold text-white mb-2">Less Fuel Waste</h3>
                <p className="text-blue-50 text-lg">No more waiting for hours at the stop. Get real-time passenger requests directly on your route, saving both fuel and time.</p>
              </div>
            </div>

            <div className="bg-yellow-500 p-8 rounded-3xl shadow-xl flex flex-col md:flex-row items-center gap-8 hover:-translate-y-1 transition duration-300 relative overflow-hidden group">
              <div className="w-24 h-24 bg-white rounded-2xl flex items-center justify-center text-5xl shadow-lg shrink-0 transform group-hover:rotate-6 transition duration-300 relative z-10">🗺️</div>
              <div className="relative z-10 text-center md:text-left">
                <h3 className="text-2xl font-bold text-white mb-2">Smart Navigation</h3>
                <p className="text-yellow-50 text-lg">Get the most efficient pickup order on the map. Our smart system calculates the best route for you, making your journey smooth and profitable.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 5. CTA BANNER */}
      <div className="bg-gradient-to-r from-green-600 to-green-500 py-16 relative overflow-hidden">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center justify-between">
          <div className="text-center md:text-left mb-8 md:mb-0">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-2">Ready to Join Us?</h2>
            <p className="text-green-100 text-lg">Register today and start earning more with ChingchiGo.</p>
          </div>
          <div className="flex gap-4">
             <Link to="/register" className="bg-white text-green-700 px-8 py-3 rounded-xl font-bold text-lg hover:bg-gray-100 shadow-lg transition transform hover:-translate-y-1">
              Register Now
            </Link>
          </div>
        </div>
      </div>

    </div>
  );
};

export default DriverDashboard;
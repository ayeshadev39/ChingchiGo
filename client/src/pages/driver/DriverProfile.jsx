import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import driverImg from '../../assets/images/become-a-driver.png';
import api from '../../services/api';

const DriverProfile = () => {
  const [driver, setDriver] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get('/driver/profile');
        setDriver(response.data.driver);
      } catch (err) {
        console.error('Error fetching driver profile:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  if (loading) return <div className="min-h-screen flex items-center justify-center text-xl font-bold">Loading...</div>;
  if (!driver) return <div className="min-h-screen flex items-center justify-center text-red-500 text-xl font-bold">Driver profile not found</div>;

  return (
    <div className="min-h-screen bg-gray-50 font-sans pb-20 pt-10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        
        <h1 className="text-3xl font-extrabold text-gray-900 mb-8">Driver Profile</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Profile Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden text-center">
              <div className="h-32 bg-gradient-to-r from-green-500 to-green-700"></div>
              <div className="px-6 pb-8">
                <img src={driverImg} alt="Driver" className="w-28 h-28 rounded-full object-cover border-4 border-white shadow-lg mx-auto -mt-14 bg-white" />
                <h2 className="text-2xl font-bold text-gray-900 mt-4">{driver.user?.name}</h2>
                <p className="text-gray-500 font-medium">Chingchi Driver</p>
                <div className="flex justify-center items-center gap-2 mt-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${driver.is_verified ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    {driver.is_verified ? 'Verified' : 'Pending Verification'}
                  </span>
                  <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-bold">{driver.rating} ★</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Vehicle & Details */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Vehicle Info */}
            <div className="bg-white rounded-3xl shadow-md border border-gray-100 p-8">
              <h3 className="text-xl font-bold text-gray-800 mb-6 border-b pb-4">Vehicle Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <p className="text-sm font-bold text-gray-500 mb-1">Chingchi Number</p>
                  <p className="text-lg font-semibold text-gray-800">{driver.chingchi_number}</p>
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-500 mb-1">Total Seats</p>
                  <p className="text-lg font-semibold text-gray-800">{driver.total_seats} Seats</p>
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-500 mb-1">Route</p>
                  <p className="text-lg font-semibold text-gray-800">{driver.route || 'Not set'}</p>
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-500 mb-1">Status</p>
                  <p className={`text-lg font-semibold capitalize ${driver.status === 'online' ? 'text-green-600' : 'text-gray-600'}`}>{driver.status}</p>
                </div>
              </div>
            </div>

            {/* Documents */}
            <div className="bg-white rounded-3xl shadow-md border border-gray-100 p-8">
              <h3 className="text-xl font-bold text-gray-800 mb-6 border-b pb-4">Verification Documents</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center bg-gray-50 p-4 rounded-xl border border-gray-200">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center text-xl">🆔</div>
                    <div>
                      <p className="font-bold text-gray-800">CNIC</p>
                      <p className="text-xs text-gray-500">{driver.cnic}</p>
                    </div>
                  </div>
                  <span className={`font-bold text-sm px-3 py-1 rounded-full ${driver.is_verified ? 'text-green-500 bg-green-50' : 'text-yellow-600 bg-yellow-50'}`}>
                    {driver.is_verified ? 'Verified' : 'Pending'}
                  </span>
                </div>
                <div className="flex justify-between items-center bg-gray-50 p-4 rounded-xl border border-gray-200">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center text-xl">📄</div>
                    <div>
                      <p className="font-bold text-gray-800">Driving License</p>
                      <p className="text-xs text-gray-500">{driver.license_number}</p>
                    </div>
                  </div>
                  <span className={`font-bold text-sm px-3 py-1 rounded-full ${driver.is_verified ? 'text-green-500 bg-green-50' : 'text-yellow-600 bg-yellow-50'}`}>
                    {driver.is_verified ? 'Verified' : 'Pending'}
                  </span>
                </div>
              </div>
            </div>

            {/* Settings Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
               <Link to="/driver/earnings" className="flex-1 bg-brand-yellow text-gray-900 text-center py-3 rounded-xl font-bold hover:bg-yellow-400 transition shadow-md">
                 View Earnings
               </Link>
               <button className="flex-1 bg-red-50 text-red-600 py-3 rounded-xl font-bold hover:bg-red-100 transition">
                 Logout
               </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default DriverProfile;
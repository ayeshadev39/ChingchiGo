import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import passengerHero from '../../assets/images/passenger-hero.png'; 
import chingchiVehicle from '../../assets/images/chingchi-vehicle.png'; 
import api from '../../services/api';

const PassengerDashboard = () => {
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');
  const [womenOnly, setWomenOnly] = useState(false);
  const [availableRoutes, setAvailableRoutes] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  
  const navigate = useNavigate();

  useEffect(() => {
    const fetchRoutes = async () => {
      try {
        const response = await api.get('/rides/routes');
        setAvailableRoutes(response.data.routes || []);
      } catch (err) {
        console.error('Error fetching routes:', err);
      }
    };
    fetchRoutes();
  }, []);

  const filteredRoutes = availableRoutes.filter(route => {
    const [from, to] = route.split(' ➔ ');
    return (
      from?.toLowerCase().includes(pickup.toLowerCase()) ||
      to?.toLowerCase().includes(dropoff.toLowerCase())
    );
  });

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/passenger/results?pickup=${pickup}&dropoff=${dropoff}&womenOnly=${womenOnly}`);
  };

  const handleRouteSelect = (route) => {
    const [from, to] = route.split(' ➔ ');
    setPickup(from);
    setDropoff(to);
    setShowSuggestions(false);
    navigate(`/passenger/results?pickup=${from}&dropoff=${to}&womenOnly=${womenOnly}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-blue-50 font-sans pb-20">
      
      {/* HERO SECTION */}
      <div className="relative w-full h-auto min-h-[600px] lg:h-[700px] flex items-center justify-center overflow-hidden rounded-b-[3rem] shadow-xl">
        <img src={passengerHero} alt="Passenger Hero" className="absolute inset-0 w-full h-full object-cover object-top" />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/95 via-blue-900/70 to-transparent"></div>

        <div className="relative z-10 w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-16 flex flex-col md:flex-row items-center justify-between gap-10">
          
          <div className="w-full md:w-1/2 text-center md:text-left">
            <span className="inline-block py-1 px-4 rounded-full bg-brand-yellow text-blue-900 font-bold text-sm mb-6 shadow-lg">
              Share the Ride, Share the Cost
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight drop-shadow-lg">
              Book Your <span className="text-brand-yellow">Chingchi</span> <br/> in Seconds
            </h1>
            <p className="text-gray-100 text-lg md:text-xl max-w-lg mx-auto md:mx-0 font-medium drop-shadow-md">
              Reserve your seat, track live location, and travel affordably with our Women-Only safe mode.
            </p>
          </div>

          <div className="w-full md:w-[450px] relative">
            <form onSubmit={handleSearch} className="bg-white/95 backdrop-blur-2xl p-8 rounded-[2rem] shadow-2xl border border-white/50">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Where are you going?</h2>
              
              <div className="mb-5 relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <div className="w-4 h-4 rounded-full border-[4px] border-green-500 bg-white"></div>
                </div>
                <input 
                  type="text" required value={pickup}
                  onChange={(e) => { setPickup(e.target.value); setShowSuggestions(true); }}
                  onFocus={() => setShowSuggestions(true)}
                  className="block w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-blue text-gray-800 font-semibold transition" 
                  placeholder="Enter Pickup Location" 
                />
              </div>

              <div className="mb-6 relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <div className="w-4 h-4 rounded-sm bg-red-500"></div>
                </div>
                <input 
                  type="text" required value={dropoff}
                  onChange={(e) => { setDropoff(e.target.value); setShowSuggestions(true); }}
                  onFocus={() => setShowSuggestions(true)}
                  className="block w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-blue text-gray-800 font-semibold transition" 
                  placeholder="Enter Drop Location" 
                />
              </div>

              <div className="flex items-center justify-between mb-8 bg-pink-50 p-4 rounded-xl border border-pink-100">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">👩</span>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm">Women-Only Ride</h4>
                    <p className="text-xs text-pink-600 font-medium">Only female drivers</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" checked={womenOnly} onChange={() => setWomenOnly(!womenOnly)} />
                  <div className="w-12 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-pink-600"></div>
                </label>
              </div>

              <button type="submit" className="w-full bg-brand-blue text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 shadow-lg transition transform hover:-translate-y-1">
                Find Nearby Chingchi
              </button>
            </form>

            {showSuggestions && filteredRoutes.length > 0 && (
              <div className="absolute z-20 w-full mt-2 bg-white rounded-xl shadow-2xl border border-gray-200 max-h-60 overflow-y-auto">
                {filteredRoutes.slice(0, 6).map((route, idx) => (
                  <button key={idx} onClick={() => handleRouteSelect(route)}
                    className="w-full text-left px-4 py-3 hover:bg-blue-50 transition flex items-center gap-2 border-b border-gray-100 last:border-b-0"
                  >
                    <span className="text-green-500">●</span>
                    <span className="text-gray-800 font-medium">{route}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* AVAILABLE ROUTES — SAB 11 ROUTES */}
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900">Available Routes</h2>
            <p className="text-gray-600 mt-2 text-lg">Book rides on these popular routes ({availableRoutes.length} total).</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {availableRoutes.map((route, idx) => {  // <-- slice hataya, sab 11 routes
            const [from, to] = route.split(' ➔ ');
            const colors = [
              { bg: 'bg-green-50', border: 'border-green-200', accent: 'bg-green-500', text: 'text-green-700' },
              { bg: 'bg-blue-50', border: 'border-blue-200', accent: 'bg-brand-blue', text: 'text-blue-700' },
              { bg: 'bg-yellow-50', border: 'border-yellow-200', accent: 'bg-yellow-500', text: 'text-yellow-700' },
            ];
            const color = colors[idx % 3];

            return (
              <div key={idx} onClick={() => handleRouteSelect(route)}
                className={`${color.bg} p-8 rounded-3xl shadow-sm border ${color.border} hover:shadow-xl hover:-translate-y-2 transition duration-300 cursor-pointer group`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-4 h-4 ${color.accent} rounded-full border-2 border-white shadow-sm`}></div>
                  <h3 className={`font-bold ${color.text} text-lg`}>{from}</h3>
                </div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-4 h-4 bg-red-500 rounded-sm border-2 border-white shadow-sm"></div>
                  <h3 className={`font-bold ${color.text} text-lg`}>{to}</h3>
                </div>
                <div className="flex justify-between items-center border-t border-gray-300/50 pt-5">
                  <span className="text-sm text-gray-600 font-bold">Available</span>
                  <span className="text-gray-900 font-extrabold text-xl group-hover:text-brand-blue transition">Book →</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* WHY CHOOSE US */}
      <div className="w-full py-20 border-t border-blue-100">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-gray-900">Why Ride with ChingchiGo?</h2>
            <p className="text-gray-600 mt-3 text-lg">Experience the future of local commuting.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
             <div className="bg-green-50 p-6 rounded-3xl text-center border border-green-200 hover:shadow-lg transition">
               <div className="w-16 h-16 mx-auto bg-white rounded-2xl flex items-center justify-center text-3xl shadow-sm mb-4 text-green-600">💰</div>
               <h3 className="font-bold text-green-900 mb-2">Affordable</h3>
               <p className="text-green-800 text-sm">Pay only per-seat fare, not the whole Chingchi.</p>
             </div>
             <div className="bg-blue-50 p-6 rounded-3xl text-center border border-blue-200 hover:shadow-lg transition">
               <div className="w-16 h-16 mx-auto bg-white rounded-2xl flex items-center justify-center text-3xl shadow-sm mb-4 text-blue-600">⚡</div>
               <h3 className="font-bold text-blue-900 mb-2">Fast Booking</h3>
               <p className="text-blue-800 text-sm">Find and reserve a seat in under 30 seconds.</p>
             </div>
             <div className="bg-purple-50 p-6 rounded-3xl text-center border border-purple-200 hover:shadow-lg transition">
               <div className="w-16 h-16 mx-auto bg-white rounded-2xl flex items-center justify-center text-3xl shadow-sm mb-4 text-purple-600">📍</div>
               <h3 className="font-bold text-purple-900 mb-2">Live Tracking</h3>
               <p className="text-purple-800 text-sm">Track your Chingchi in real-time on the map.</p>
             </div>
             <div className="bg-pink-50 p-6 rounded-3xl text-center border border-pink-200 hover:shadow-lg transition">
               <div className="w-16 h-16 mx-auto bg-white rounded-2xl flex items-center justify-center text-3xl shadow-sm mb-4 text-pink-600">🛡️</div>
               <h3 className="font-bold text-pink-900 mb-2">Safe Rides</h3>
               <p className="text-pink-800 text-sm">Verified drivers and Women-Only mode options.</p>
             </div>
          </div>
        </div>
      </div>

      {/* SAFETY BANNER */}
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-blue-900 rounded-[3rem] p-10 md:p-16 relative overflow-hidden flex flex-col md:flex-row items-center justify-between shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
          <div className="relative z-10 md:w-3/5 mb-8 md:mb-0">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">Your Safety is Our Priority</h2>
            <p className="text-blue-100 text-lg mb-8 max-w-lg">All our drivers are CNIC and License verified. Plus, with our Women-Only mode, you can travel with complete peace of mind.</p>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-5 py-3 rounded-xl text-white border border-white/20">
                <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                <span className="font-bold">Verified Drivers</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-5 py-3 rounded-xl text-white border border-white/20">
                <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                <span className="font-bold">SOS Button</span>
              </div>
            </div>
          </div>
          <div className="relative z-10 md:w-2/5 flex justify-end">
             <img src={chingchiVehicle} alt="Safety Chingchi" className="w-full max-w-[320px] object-contain drop-shadow-2xl transform scale-110" />
          </div>
        </div>
      </div>

    </div>
  );
};

export default PassengerDashboard;
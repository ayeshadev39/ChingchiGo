import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import liveMap from '../../assets/images/live-tracking-map.png';
import api from '../../services/api';

const ActiveRide = () => {
  const [rides, setRides] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchActiveRides();
  }, []);

  const fetchActiveRides = async () => {
    try {
      const response = await api.get('/driver/active-rides');
      setRides(response.data.rides || []);
    } catch (err) {
      console.error('Error fetching active rides:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCompleteRide = async (rideId) => {
    if (!window.confirm('Mark this ride as completed? All bookings will be marked complete.')) return;
    try {
      await api.patch(`/driver/complete-ride/${rideId}`);
      setRides(prev => prev.filter(r => r.id !== rideId));
      alert('Ride completed successfully!');
    } catch (err) {
      alert('Failed to complete ride');
    }
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center text-xl font-bold">Loading active rides...</div>;
  }

  return (
    <div className="min-h-screen bg-blue-50 font-sans pb-20 pt-10">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900">Active Ride</h1>
            <p className="text-gray-500">Pick up passengers and complete the route.</p>
          </div>
          <Link to="/driver/dashboard" className="bg-red-50 text-red-600 px-6 py-2.5 rounded-xl font-bold hover:bg-red-100 transition">
            Back to Dashboard
          </Link>
        </div>

        {rides.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-gray-200 shadow-sm">
            <p className="text-gray-500 text-xl font-bold mb-4">No active rides right now.</p>
            <Link to="/driver/dashboard" className="bg-brand-blue text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition">
              Go Back to Dashboard
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            <div className="lg:col-span-2 bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 relative h-[400px] lg:h-[600px]">
               <img src={liveMap} alt="Map" className="w-full h-full object-cover" />
               <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-6 py-4 rounded-2xl shadow-lg border border-gray-100">
                  <p className="text-sm text-gray-500 font-bold mb-1">Active Rides</p>
                  <p className="text-2xl font-extrabold text-brand-blue">{rides.length}</p>
               </div>
            </div>

            <div className="space-y-6 max-h-[600px] overflow-y-auto pr-2">
              {rides.map((ride) => (
                <div key={ride.id} className="bg-white rounded-3xl shadow-lg border border-gray-100 p-6">
                  <div className="flex justify-between items-start mb-4 border-b pb-4">
                    <div>
                      <h3 className="text-lg font-bold text-gray-800">{ride.route_from} ➔ {ride.route_to}</h3>
                      <p className="text-xs text-gray-500">Seats: {ride.booked_seats}/{ride.total_seats} • Fare: Rs. {ride.fare_per_seat}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${ride.booked_seats >= ride.total_seats ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-700'}`}>
                      {ride.booked_seats >= ride.total_seats ? 'Full' : 'Filling'}
                    </span>
                  </div>
                  
                  <div className="space-y-4">
                    {ride.bookings?.length > 0 ? ride.bookings.map((b) => (
                      <div key={b.id} className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                        <div className="flex justify-between items-start mb-3">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-brand-blue text-white rounded-full flex items-center justify-center font-bold text-sm">
                              {b.seat_number}
                            </div>
                            <div>
                              <h4 className="font-bold text-gray-800 text-sm flex items-center gap-2">
                                {b.passenger?.name || 'Passenger'}
                                {b.passenger?.gender === 'female' && <span className="bg-pink-100 text-pink-600 text-[10px] px-2 py-0.5 rounded-full">Female</span>}
                              </h4>
                              <p className="text-xs text-gray-500">{b.pickup_location}</p>
                            </div>
                          </div>
                          <span className="font-bold text-gray-700 text-sm">Rs. {b.fare_paid}</span>
                        </div>
                        <div className="flex gap-2">
                          <button 
                            onClick={() => window.location.href = `tel:${b.passenger?.phone || '03001234567'}`}
                            className="flex-1 bg-white border border-gray-300 text-gray-700 py-2 rounded-lg text-xs font-bold hover:bg-gray-100 transition"
                          >
                            Call
                          </button>
                          <button 
                            onClick={() => window.location.href = `sms:${b.passenger?.phone || '03001234567'}`}
                            className="flex-1 bg-green-500 text-white py-2 rounded-lg text-xs font-bold hover:bg-green-600 transition"
                          >
                            Message
                          </button>
                        </div>
                      </div>
                    )) : (
                      <p className="text-gray-400 text-sm">No passengers booked yet.</p>
                    )}
                  </div>

                  <button 
                    onClick={() => handleCompleteRide(ride.id)}
                    className="w-full mt-4 bg-green-500 text-white py-2.5 rounded-xl font-bold text-sm hover:bg-green-600 transition shadow-md"
                  >
                    ✅ Complete Ride
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ActiveRide;
import React, { useEffect, useState } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { useSocket } from '../../context/SocketContext';

function useQuery() {
  const { search } = useLocation();
  return React.useMemo(() => new URLSearchParams(search), [search]);
}

const RideResults = () => {
  const query = useQuery();
  const pickup = query.get('pickup') || 'Your Location';
  const dropoff = query.get('dropoff') || 'Destination';
  const womenOnly = query.get('womenOnly') === 'true';

  const [rides, setRides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { socket } = useSocket();

  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    const fetchRides = async () => {
      try {
        setLoading(true);
        const response = await api.get('/rides', {
          params: { route_from: pickup, route_to: dropoff, women_only: womenOnly },
        });
        setRides(response.data.rides);
      } catch (err) {
        setError('Failed to load rides. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    fetchRides();
  }, [pickup, dropoff, womenOnly]);

  // Socket.io real-time seat updates
  useEffect(() => {
    if (!socket) return;

    const handleSeatUpdate = (data) => {
      setRides(prev => prev.map(ride => 
        ride.id === data.rideId 
          ? { ...ride, booked_seats: data.bookedSeats, available_seats: data.availableSeats, status: data.status }
          : ride
      ));
    };

    socket.on('seatUpdated', handleSeatUpdate);

    return () => {
      socket.off('seatUpdated', handleSeatUpdate);
    };
  }, [socket]);

  const calculateDistance = () => {
    const combinedLength = pickup.length + dropoff.length;
    return parseFloat((3.0 + combinedLength * 0.4).toFixed(1));
  };

  const distance = calculateDistance();

  const handleBooking = async (ride) => {
    if (ride.is_women_only && user.gender !== 'female') {
      alert('This is a Women-Only ride. Only female passengers can book.');
      return;
    }

    try {
      const response = await api.post('/bookings', {
        ride_id: ride.id,
        pickup_location: pickup,
        drop_location: dropoff,
      });
      navigate(`/passenger/tracking?bookingId=${response.data.booking.id}`);
    } catch (err) {
      alert(err.response?.data?.message || 'Booking failed');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 font-sans pb-20 pt-10">
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-blue-900 text-white p-8 md:p-10 rounded-[2rem] shadow-2xl mb-10 flex flex-col md:flex-row justify-between items-center relative overflow-hidden">
          <div className="relative z-10 mb-6 md:mb-0">
            <h1 className="text-3xl md:text-4xl font-extrabold mb-3">Available Chingchis</h1>
            <p className="text-blue-100 text-lg flex flex-col sm:flex-row sm:items-center gap-3">
              <span className="flex items-center gap-2"><span className="bg-green-500 w-3 h-3 rounded-full inline-block shadow-sm"></span> {pickup}</span>
              <span className="hidden sm:block text-blue-300">➔</span> 
              <span className="flex items-center gap-2"><span className="bg-red-500 w-3 h-3 rounded-full inline-block shadow-sm"></span> {dropoff}</span>
            </p>
            {womenOnly && (
              <span className="inline-block mt-3 bg-pink-500 text-white px-4 py-1 rounded-full text-sm font-bold">
                👩 Women-Only Mode Active
              </span>
            )}
          </div>
          <div className="relative z-10 bg-white/10 backdrop-blur-md px-8 py-4 rounded-2xl border border-white/20 text-center">
            <p className="text-sm text-blue-200 font-bold mb-1">Total Distance</p>
            <p className="text-3xl font-extrabold text-brand-yellow">{distance} km</p>
          </div>
        </div>

        <div className="flex justify-between items-end mb-8">
          <h2 className="text-2xl font-extrabold text-gray-900">Select a Ride</h2>
          <Link to="/passenger/dashboard" className="text-brand-blue font-bold hover:underline text-lg">Change Route</Link>
        </div>

        {loading ? (
          <div className="text-center py-20 text-gray-500 text-xl font-bold">Loading available rides...</div>
        ) : error ? (
          <div className="text-center py-20 text-red-500 text-xl font-bold">{error}</div>
        ) : rides.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-gray-200 shadow-sm">
            <p className="text-gray-500 text-xl font-bold">No rides available right now.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {rides.map((ride) => {
              const availableSeats = ride.available_seats;
              const fillPercentage = (ride.booked_seats / ride.total_seats) * 100;
              const isWomenOnlyRestricted = ride.is_women_only && user.gender !== 'female';

              return (
                <div key={ride.id} className="bg-white rounded-[2rem] shadow-lg border border-gray-100 p-6 md:p-8 flex flex-col xl:flex-row items-center justify-between gap-8 hover:shadow-2xl transition">
                  
                  <div className="flex-1 w-full flex items-center gap-6 pl-4">
                    <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-3xl shadow-sm border border-blue-100">🚖</div>
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <h2 className="text-2xl font-extrabold text-gray-900">{ride.driver?.user?.name || 'Driver'}</h2>
                        {ride.is_women_only && (
                          <span className="bg-pink-100 text-pink-600 px-3 py-1 rounded-full text-xs font-bold border border-pink-200">👩 Women-Only</span>
                        )}
                      </div>
                      <p className="text-gray-600 font-medium">Route: {ride.route_from} ➔ {ride.route_to}</p>
                    </div>
                  </div>

                  <div className="w-full xl:w-1/3">
                    <div className="mb-2 flex justify-between text-sm font-bold">
                      <span className="text-gray-600">Seats ({ride.booked_seats}/{ride.total_seats})</span>
                      <span className="text-brand-blue">{Math.round(fillPercentage)}% Full</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-4">
                      <div className="bg-brand-blue h-4 rounded-full transition-all duration-500" style={{ width: `${fillPercentage}%` }}></div>
                    </div>
                  </div>

                  <div className="text-center xl:text-right border-t xl:border-t-0 xl:border-l border-gray-100 pt-6 xl:pt-0 xl:pl-8 w-full xl:w-auto flex flex-row xl:flex-col items-center xl:items-end justify-between">
                    <div>
                      <p className="text-gray-500 text-xs font-bold mb-1">Per Seat Fare</p>
                      <p className="text-4xl font-extrabold text-brand-blue">Rs. {ride.fare_per_seat}</p>
                    </div>
                    <button 
                      onClick={() => handleBooking(ride)}
                      disabled={availableSeats === 0 || isWomenOnlyRestricted}
                      className={`px-8 py-4 rounded-2xl font-bold shadow-lg transition ${
                        availableSeats === 0 || isWomenOnlyRestricted
                        ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
                        : 'bg-brand-yellow text-gray-900 hover:bg-yellow-400'
                      }`}
                    >
                      {isWomenOnlyRestricted ? '👩 Women Only' : availableSeats === 0 ? 'Full' : 'Book Seat →'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default RideResults;
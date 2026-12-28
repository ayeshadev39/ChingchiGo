import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';

const Earnings = () => {
  const [rides, setRides] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRides = async () => {
      try {
        const response = await api.get('/driver/active-rides');
        console.log('Driver rides:', response.data.rides);
        setRides(response.data.rides || []);
      } catch (err) {
        console.error('Error fetching driver rides:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchRides();
  }, []);

  // Flatten all bookings
  const allBookings = rides.flatMap(r => r.bookings || []);
  const totalEarnings = allBookings.reduce((sum, b) => sum + parseFloat(b.fare_paid || 0), 0);
  const totalBookings = allBookings.length;

  // Weekly earnings from booking dates
  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const weeklyEarnings = { Sun: 0, Mon: 0, Tue: 0, Wed: 0, Thu: 0, Fri: 0, Sat: 0 };

  allBookings.forEach(b => {
    const date = new Date(b.booking_time);
    const dayName = daysOfWeek[date.getDay()];
    weeklyEarnings[dayName] += parseFloat(b.fare_paid || 0);
  });

  const maxWeeklyEarning = Math.max(...Object.values(weeklyEarnings), 1);

  const weeklyData = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => ({
    day,
    amount: weeklyEarnings[day],
    height: Math.max((weeklyEarnings[day] / maxWeeklyEarning) * 250, 15),
  }));

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center text-xl font-bold">Loading earnings...</div>;
  }

  return (
    <div className="min-h-screen bg-blue-50 font-sans pb-20 pt-10">
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Earnings Dashboard</h1>
            <p className="text-gray-600">Track your daily, weekly, and monthly income.</p>
          </div>
          <Link to="/driver/dashboard" className="bg-white text-gray-700 border border-gray-300 px-6 py-2.5 rounded-xl font-bold hover:bg-gray-50 transition shadow-sm">
            Back to Dashboard
          </Link>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-gradient-to-br from-green-500 to-green-700 p-8 rounded-3xl shadow-lg text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full mix-blend-multiply filter blur-2xl opacity-20 -mr-10 -mt-10"></div>
            <p className="text-green-100 font-bold mb-2">Total Earnings</p>
            <h3 className="text-4xl font-extrabold">Rs. {totalEarnings.toFixed(0)}</h3>
            <p className="text-sm text-green-200 mt-2">From {totalBookings} bookings</p>
          </div>
          
          <div className="bg-gradient-to-br from-blue-500 to-blue-700 p-8 rounded-3xl shadow-lg text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full mix-blend-multiply filter blur-2xl opacity-20 -mr-10 -mt-10"></div>
            <p className="text-blue-100 font-bold mb-2">Total Bookings</p>
            <h3 className="text-4xl font-extrabold">{totalBookings}</h3>
            <p className="text-sm text-blue-200 mt-2">Across {rides.length} rides</p>
          </div>
          
          <div className="bg-gradient-to-br from-purple-500 to-purple-700 p-8 rounded-3xl shadow-lg text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full mix-blend-multiply filter blur-2xl opacity-20 -mr-10 -mt-10"></div>
            <p className="text-purple-100 font-bold mb-2">Avg per Booking</p>
            <h3 className="text-4xl font-extrabold">Rs. {totalBookings > 0 ? (totalEarnings / totalBookings).toFixed(0) : 0}</h3>
            <p className="text-sm text-purple-200 mt-2">Per seat average</p>
          </div>
        </div>

        {/* Weekly Chart */}
        <div className="bg-white rounded-3xl shadow-xl border border-blue-100 p-8 mb-10">
          <div className="flex justify-between items-center mb-10">
            <h3 className="text-xl font-bold text-gray-800">Weekly Breakdown</h3>
            <select className="bg-gray-50 border border-gray-200 text-gray-700 py-2 px-4 rounded-lg text-sm font-bold focus:outline-none">
              <option>This Week</option>
              <option>Last Week</option>
              <option>This Month</option>
            </select>
          </div>
          
          <div className="flex items-end justify-between gap-2 md:gap-6" style={{ height: '320px' }}>
            {weeklyData.map((item) => (
              <div key={item.day} className="flex flex-col items-center flex-1 group h-full justify-end">
                <div className="w-full flex justify-center relative">
                  <div 
                    className="w-full bg-brand-blue rounded-t-xl transition-all duration-500 hover:bg-blue-700 relative cursor-pointer"
                    style={{ height: `${item.height}px` }}
                  >
                    <div className="opacity-0 group-hover:opacity-100 absolute -top-10 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs py-1 px-2 rounded shadow-lg pointer-events-none transition whitespace-nowrap z-10">
                      Rs. {item.amount}
                    </div>
                  </div>
                </div>
                <span className="text-sm text-gray-500 mt-3 font-bold">{item.day}</span>
              </div>
            ))}
          </div>
          
          {totalBookings === 0 && (
            <p className="text-center text-gray-400 text-sm mt-4">
              No bookings yet — bars will show real data once passengers book your rides.
            </p>
          )}
        </div>

        {/* Recent Bookings */}
        <div className="bg-white rounded-3xl shadow-xl border border-blue-100 p-8">
          <h3 className="text-xl font-bold text-gray-800 mb-6">Recent Bookings</h3>
          {allBookings.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No bookings yet.</p>
          ) : (
            <div className="space-y-4">
              {allBookings.map((b, idx) => (
                <div key={idx} className="flex justify-between items-center bg-gray-50 p-4 rounded-xl border border-gray-200">
                  <div>
                    <h4 className="font-bold text-gray-800">Booking #{b.id}</h4>
                    <p className="text-sm text-gray-500">Seat {b.seat_number} • {b.pickup_location} ➔ {b.drop_location}</p>
                  </div>
                  <span className="text-xl font-extrabold text-brand-blue">Rs. {b.fare_paid}</span>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Earnings;
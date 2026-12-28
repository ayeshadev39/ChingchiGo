import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';

const RideHistory = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showReviewForm, setShowReviewForm] = useState(null); // booking id
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        setLoading(true);
        const response = await api.get('/bookings/my');
        setBookings(response.data.bookings);
      } catch (err) {
        setError('Failed to load your rides. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  const handleSubmitReview = async (booking) => {
    try {
      await api.post('/reviews', {
        ride_id: booking.ride_id,
        reviewee_id: booking.ride?.driver?.user_id || 1,
        rating,
        comment,
      });
      alert('Review submitted successfully!');
      setShowReviewForm(null);
      setRating(5);
      setComment('');
    } catch (err) {
      alert('Failed to submit review');
    }
  };

  const totalRides = bookings.length;
  const totalSpent = bookings.reduce((sum, b) => sum + parseFloat(b.fare_paid || 0), 0);

  return (
    <div className="min-h-screen bg-blue-50 font-sans pb-20 pt-10">
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
          <div>
            <h1 className="text-4xl font-extrabold text-gray-900 mb-2">My Rides</h1>
            <p className="text-gray-600 text-lg">View your past journeys and download receipts.</p>
          </div>
          <Link to="/passenger/dashboard" className="bg-brand-blue text-white px-8 py-3.5 rounded-xl font-bold hover:bg-blue-700 shadow-lg transition transform hover:-translate-y-1">
            Book a New Ride
          </Link>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-gradient-to-br from-blue-500 to-blue-700 p-6 rounded-3xl shadow-lg text-white flex items-center gap-5 hover:-translate-y-1 transition">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center text-3xl">🚖</div>
            <div>
              <p className="text-blue-100 text-sm font-bold mb-1">Total Rides</p>
              <h3 className="text-3xl font-extrabold">{totalRides}</h3>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-green-500 to-green-700 p-6 rounded-3xl shadow-lg text-white flex items-center gap-5 hover:-translate-y-1 transition">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center text-3xl">💰</div>
            <div>
              <p className="text-green-100 text-sm font-bold mb-1">Total Spent</p>
              <h3 className="text-3xl font-extrabold">Rs. {totalSpent.toFixed(0)}</h3>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-yellow-400 to-yellow-600 p-6 rounded-3xl shadow-lg text-white flex items-center gap-5 hover:-translate-y-1 transition">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center text-3xl">⭐</div>
            <div>
              <p className="text-yellow-100 text-sm font-bold mb-1">Avg. Rating Given</p>
              <h3 className="text-3xl font-extrabold">4.8</h3>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-20 text-gray-500 text-xl font-bold">Loading your rides...</div>
        ) : error ? (
          <div className="text-center py-20 text-red-500 text-xl font-bold">{error}</div>
        ) : bookings.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-gray-200 shadow-sm">
            <p className="text-gray-500 text-xl font-bold mb-4">You haven't booked any rides yet.</p>
            <Link to="/passenger/dashboard" className="bg-brand-blue text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition">
              Book Your First Ride
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {bookings.map((booking) => (
              <div key={booking.id} className="bg-white rounded-3xl shadow-md border border-gray-100 p-6 md:p-8">
                <div className="flex flex-col xl:flex-row items-center justify-between gap-8">
                  
                  {/* Left: Date & ID */}
                  <div className="flex items-center gap-5 w-full xl:w-1/5 border-b xl:border-b-0 xl:border-r border-gray-100 pb-6 xl:pb-0 xl:pr-8">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl font-bold ${booking.status === 'confirmed' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                      {booking.status === 'confirmed' ? '✓' : '✕'}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800 text-lg">Booking #{booking.id}</h4>
                      <p className="text-sm text-gray-500">{new Date(booking.booking_time).toLocaleDateString()}</p>
                      <span className={`inline-block mt-1 px-2 py-0.5 rounded-md text-xs font-bold ${booking.status === 'confirmed' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                        {booking.status}
                      </span>
                    </div>
                  </div>

                  {/* Center: Route */}
                  <div className="flex flex-col gap-3 w-full xl:w-2/5">
                    <div className="flex items-center gap-4">
                      <div className="w-4 h-4 rounded-full border-4 border-green-500 bg-white shrink-0"></div>
                      <div>
                        <p className="text-xs text-gray-500 font-bold">Pickup</p>
                        <span className="text-base font-bold text-gray-800">{booking.pickup_location}</span>
                      </div>
                    </div>
                    <div className="w-1 h-6 bg-gray-200 ml-1.5 rounded-full"></div>
                    <div className="flex items-center gap-4">
                      <div className="w-4 h-4 rounded-sm bg-red-500 shrink-0"></div>
                      <div>
                        <p className="text-xs text-gray-500 font-bold">Drop-off</p>
                        <span className="text-base font-bold text-gray-800">{booking.drop_location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Fare & Actions */}
                  <div className="flex items-center justify-between xl:justify-end gap-6 w-full xl:w-2/5 border-t xl:border-t-0 xl:border-l border-gray-100 pt-6 xl:pt-0 xl:pl-8">
                    <div className="text-right">
                      <p className="text-xs text-gray-500 font-bold mb-1">Total Fare</p>
                      <p className="text-2xl font-extrabold text-brand-blue">Rs. {booking.fare_paid}</p>
                    </div>
                    <button 
                      onClick={() => setShowReviewForm(booking.id)}
                      className="bg-brand-yellow text-gray-900 px-6 py-2.5 rounded-xl font-bold hover:bg-yellow-400 transition shadow-md"
                    >
                      Rate Driver
                    </button>
                  </div>
                </div>

                {/* Review Form */}
                {showReviewForm === booking.id && (
                  <div className="mt-6 p-6 bg-gray-50 rounded-2xl border border-gray-200">
                    <h4 className="font-bold text-gray-800 mb-4">Rate your Driver</h4>
                    <div className="flex gap-2 mb-4">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          onClick={() => setRating(star)}
                          className={`text-2xl ${star <= rating ? 'text-yellow-400' : 'text-gray-300'}`}
                        >
                          ★
                        </button>
                      ))}
                    </div>
                    <textarea
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="Write your review (optional)..."
                      className="w-full p-3 border border-gray-200 rounded-xl mb-4"
                      rows="3"
                    />
                    <div className="flex gap-3">
                      <button 
                        onClick={() => handleSubmitReview(booking)}
                        className="bg-brand-blue text-white px-6 py-2 rounded-xl font-bold hover:bg-blue-700 transition"
                      >
                        Submit Review
                      </button>
                      <button 
                        onClick={() => setShowReviewForm(null)}
                        className="bg-gray-200 text-gray-700 px-6 py-2 rounded-xl font-bold hover:bg-gray-300 transition"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default RideHistory;
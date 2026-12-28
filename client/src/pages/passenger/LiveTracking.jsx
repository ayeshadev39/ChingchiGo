import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import appTracking from '../../assets/images/app-screen-tracking.png';
import api from '../../services/api';

// Fix Leaflet icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const driverIcon = new L.Icon({
  iconUrl: 'https://cdn-icons-png.flaticon.com/512/3448/3448609.png',
  iconSize: [40, 40],
});

const LiveTracking = () => {
  const [searchParams] = useSearchParams();
  const bookingId = searchParams.get('bookingId');
  
  const [booking, setBooking] = useState(null);
  const [driverPos, setDriverPos] = useState([31.5204, 74.3587]);
  const [passengerPos] = useState([31.5300, 74.3700]);
  const [eta, setEta] = useState(5);

  // Fetch booking data
  useEffect(() => {
    const fetchBooking = async () => {
      try {
        const response = await api.get(`/bookings/${bookingId}`);
        console.log('Booking data:', response.data.booking);
        setBooking(response.data.booking);
      } catch (err) {
        console.error('Error fetching booking:', err);
      }
    };
    if (bookingId) fetchBooking();
  }, [bookingId]);

  // Driver movement simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setDriverPos(prev => {
        const latDiff = (passengerPos[0] - prev[0]) * 0.1;
        const lngDiff = (passengerPos[1] - prev[1]) * 0.1;
        return [prev[0] + latDiff, prev[1] + lngDiff];
      });
      setEta(prev => Math.max(1, prev - 1));
    }, 3000);
    return () => clearInterval(interval);
  }, [passengerPos]);

  const route = [driverPos, passengerPos];

  // Dynamic driver details from booking
  const driverPhone = booking?.ride?.driver?.user?.phone || '03001234567';
  const driverName = booking?.ride?.driver?.user?.name || 'Ali Driver';
  const chingchiNumber = booking?.ride?.driver?.chingchi_number || 'CH-8902';

  return (
    <div className="min-h-screen bg-gray-50 font-sans pb-20 pt-10">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900">Live Ride Tracking</h1>
            <p className="text-gray-500">Your Chingchi is on the way!</p>
          </div>
          <Link to="/passenger/history" className="bg-red-50 text-red-600 px-6 py-2.5 rounded-xl font-bold hover:bg-red-100 transition">
            Cancel Ride
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Map */}
          <div className="lg:col-span-2 bg-white rounded-3xl shadow-xl overflow-hidden border border-blue-100 relative h-[500px]">
            <MapContainer center={driverPos} zoom={14} style={{ height: '100%', width: '100%' }}>
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              <Marker position={driverPos} icon={driverIcon}>
                <Popup>🚖 Your Driver (Moving)</Popup>
              </Marker>
              <Marker position={passengerPos}>
                <Popup>📍 Your Pickup Point</Popup>
              </Marker>
              <Polyline positions={route} color="blue" weight={4} />
            </MapContainer>

            <div className="absolute top-4 left-4 z-[1000] bg-white/90 backdrop-blur-md px-6 py-4 rounded-2xl shadow-lg border border-gray-100 animate-bounce">
              <p className="text-sm text-gray-500 font-bold mb-1">Arriving in</p>
              <p className="text-3xl font-extrabold text-brand-blue">{eta} mins</p>
            </div>
          </div>

          {/* Driver Details */}
          <div className="space-y-6">
            <div className="bg-blue-900 rounded-3xl p-6 text-center shadow-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500 rounded-full mix-blend-multiply filter blur-2xl opacity-50"></div>
              <img src={appTracking} alt="App" className="w-40 mx-auto rounded-2xl shadow-2xl relative z-10" />
            </div>

            <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-8">
              <h3 className="text-lg font-bold text-gray-800 mb-6 border-b pb-4">Driver Details</h3>
              
              <div className="flex items-center gap-4 mb-6">
                <img src="https://i.pravatar.cc/150?img=11" alt="Driver" className="w-16 h-16 rounded-full object-cover border-2 border-brand-blue" />
                <div>
                  <h4 className="font-bold text-gray-800 text-lg">{driverName}</h4>
                  <p className="text-sm text-gray-500">{chingchiNumber} • 4.9 ★</p>
                </div>
              </div>

              <div className="bg-gray-50 p-4 rounded-xl mb-6">
                <p className="text-xs text-gray-500 font-bold mb-1">Vehicle</p>
                <p className="font-semibold text-gray-800">Blue/Yellow Chingchi</p>
              </div>

              {/* Working Call/Message buttons */}
              <div className="grid grid-cols-2 gap-3">
                <button 
                  onClick={() => {
                    console.log('Calling:', driverPhone);
                    window.location.href = `tel:${driverPhone}`;
                  }}
                  className="bg-green-500 text-white py-3 rounded-xl font-bold shadow-md hover:bg-green-600 transition"
                >
                  Call
                </button>
                <button 
                  onClick={() => {
                    console.log('Messaging:', driverPhone);
                    window.location.href = `sms:${driverPhone}`;
                  }}
                  className="bg-blue-500 text-white py-3 rounded-xl font-bold shadow-md hover:bg-blue-600 transition"
                >
                  Message
                </button>
              </div>
            </div>

            {/* Seat Info */}
            <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-8">
               <h3 className="text-lg font-bold text-gray-800 mb-4">Your Seat</h3>
               <div className="flex justify-between items-center bg-blue-50 p-4 rounded-xl border border-blue-100">
                 <div>
                   <p className="text-sm text-gray-500 font-bold">Seat Number</p>
                   <p className="text-2xl font-extrabold text-brand-blue">
                     {booking?.seat_number || '...'}
                   </p>
                 </div>
                 <div className="text-right">
                   <p className="text-sm text-gray-500 font-bold">Fare Paid</p>
                   <p className="text-xl font-bold text-gray-800">
                     Rs. {booking ? booking.fare_paid : '...'}
                   </p>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveTracking;
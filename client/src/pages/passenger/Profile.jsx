import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';

const Profile = () => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const [showComplaint, setShowComplaint] = useState(false);
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSubmitComplaint = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/complaints', { subject, description });
      alert('Complaint submitted successfully!');
      setSubject('');
      setDescription('');
      setShowComplaint(false);
    } catch (err) {
      alert('Failed to submit complaint');
    } finally {
      setLoading(false);
    }
  };

  const handleSOS = async () => {
    if (!window.confirm('🚨 SOS: Are you sure you want to send an emergency alert?')) return;
    try {
      await api.post('/complaints', {
        subject: '🚨 SOS EMERGENCY',
        description: 'Emergency alert triggered by passenger. Please respond immediately.',
      });
      alert('🚨 SOS Alert sent! Our team will contact you shortly.');
    } catch (err) {
      alert('Failed to send SOS');
    }
  };

  return (
    <div className="min-h-screen bg-blue-50 font-sans pb-20 pt-10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        
        <h1 className="text-3xl font-extrabold text-gray-900 mb-8">My Profile</h1>

        <div className="bg-white rounded-3xl shadow-xl border border-blue-100 overflow-hidden">
          
          {/* Cover & Avatar */}
          <div className="relative h-48 bg-gradient-to-r from-blue-900 to-brand-blue">
            <div className="absolute -bottom-16 left-10">
              <div className="w-32 h-32 rounded-full border-4 border-white shadow-lg bg-brand-yellow flex items-center justify-center text-5xl font-extrabold text-blue-900">
                {user.name?.charAt(0).toUpperCase() || 'U'}
              </div>
            </div>
          </div>

          <div className="pt-20 pb-10 px-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{user.name || 'User'}</h2>
              <p className="text-gray-500 font-medium">Passenger • Member</p>
              <div className="flex items-center gap-2 mt-2">
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">Verified User</span>
              </div>
            </div>
            <div className="flex gap-3">
              <button 
                onClick={handleSOS}
                className="bg-red-500 text-white px-6 py-3 rounded-xl font-bold hover:bg-red-600 transition shadow-md flex items-center gap-2"
              >
                🚨 SOS Emergency
              </button>
            </div>
          </div>

          {/* Profile Details */}
          <div className="border-t border-gray-100 p-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <label className="block text-sm font-bold text-gray-500 mb-1">Email Address</label>
              <p className="text-lg font-semibold text-gray-800">{user.email}</p>
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-500 mb-1">Phone Number</label>
              <p className="text-lg font-semibold text-gray-800">{user.phone || 'Not set'}</p>
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-500 mb-1">Role</label>
              <p className="text-lg font-semibold text-gray-800 capitalize">{user.role}</p>
            </div>
          </div>

          {/* Complaint Section */}
          <div className="border-t border-gray-100 p-10">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-gray-800">Report an Issue / Complaint</h3>
              <button 
                onClick={() => setShowComplaint(!showComplaint)}
                className="bg-brand-blue text-white px-6 py-2.5 rounded-xl font-bold hover:bg-blue-700 transition shadow-sm"
              >
                {showComplaint ? 'Close' : '+ New Complaint'}
              </button>
            </div>

            {showComplaint && (
              <form onSubmit={handleSubmitComplaint} className="space-y-4 bg-gray-50 p-6 rounded-2xl border border-gray-200">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Subject</label>
                  <input 
                    type="text" 
                    required 
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-blue"
                    placeholder="e.g. Driver misbehaved / Ride issue"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Description</label>
                  <textarea 
                    required 
                    rows="4"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-blue"
                    placeholder="Describe the issue in detail..."
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  disabled={loading}
                  className="bg-brand-blue text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition disabled:opacity-50"
                >
                  {loading ? 'Submitting...' : 'Submit Complaint'}
                </button>
              </form>
            )}
          </div>

          {/* Action Buttons */}
          <div className="border-t border-gray-100 p-10 bg-gray-50 flex flex-col sm:flex-row gap-4">
            <Link to="/passenger/history" className="flex-1 bg-white border border-gray-200 text-center py-3 rounded-xl font-bold text-gray-700 hover:bg-gray-100 transition">
              View Ride History
            </Link>
            <button className="flex-1 bg-red-50 text-red-600 text-center py-3 rounded-xl font-bold hover:bg-red-100 transition">
              Logout
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Profile;
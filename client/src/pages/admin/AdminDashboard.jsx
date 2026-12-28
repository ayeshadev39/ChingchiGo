import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import adminImg from '../../assets/images/admin-hologram.png';
import api from '../../services/api';

const AdminDashboard = () => {
  const [analytics, setAnalytics] = useState({ totalUsers: 0, totalDrivers: 0, totalRides: 0, totalBookings: 0 });
  const [pendingDrivers, setPendingDrivers] = useState([]);
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [analyticsRes, driversRes, complaintsRes] = await Promise.all([
        api.get('/admin/analytics'),
        api.get('/admin/pending-drivers'),
        api.get('/complaints'),
      ]);
      setAnalytics(analyticsRes.data);
      setPendingDrivers(driversRes.data.drivers || []);
      setComplaints(complaintsRes.data.complaints || []);
    } catch (err) {
      console.error('Error fetching admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleApprove = async (driverId) => {
    try {
      await api.patch(`/admin/verify-driver/${driverId}`);
      setPendingDrivers(prev => prev.filter(d => d.id !== driverId));
    } catch (err) {
      alert('Failed to approve driver');
    }
  };

  const handleReject = async (driverId) => {
    try {
      await api.patch(`/admin/reject-driver/${driverId}`);
      setPendingDrivers(prev => prev.filter(d => d.id !== driverId));
    } catch (err) {
      alert('Failed to reject driver');
    }
  };

  const stats = [
    { title: 'Total Users', value: analytics.totalUsers, icon: '👥', bgClass: 'bg-white', textClass: 'text-blue-600', iconBg: 'bg-blue-500' },
    { title: 'Active Drivers', value: analytics.totalDrivers, icon: '🚖', bgClass: 'bg-white', textClass: 'text-green-600', iconBg: 'bg-green-500' },
    { title: 'Total Rides', value: analytics.totalRides, icon: '🛣️', bgClass: 'bg-white', textClass: 'text-yellow-600', iconBg: 'bg-yellow-500' },
    { title: 'Total Bookings', value: analytics.totalBookings, icon: '🎫', bgClass: 'bg-white', textClass: 'text-purple-600', iconBg: 'bg-purple-500' },
  ];

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center text-xl font-bold">Loading admin data...</div>;
  }

  return (
    <div className="min-h-screen bg-blue-50 font-sans pb-20">
      
      {/* Header */}
      <div className="bg-white border-b border-gray-200 pt-10 pb-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row justify-between items-center">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Admin Control Panel</h1>
            <p className="text-gray-500">Welcome back, Admin. Here is what's happening today.</p>
          </div>
        </div>
      </div>

      {/* Image */}
      <div className="w-full bg-white">
        <img src={adminImg} alt="Admin Dashboard Overview" className="w-full h-auto object-contain" />
      </div>

      {/* Stats */}
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className={`${stat.bgClass} p-6 rounded-2xl shadow-sm border border-blue-100 flex flex-col justify-between hover:-translate-y-1 hover:shadow-md transition duration-300`}>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-gray-500 text-sm font-bold mb-1">{stat.title}</p>
                  <h3 className={`text-3xl font-extrabold ${stat.textClass}`}>{stat.value}</h3>
                </div>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl text-white shadow-md ${stat.iconBg}`}>{stat.icon}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Pending Verifications */}
          <div className="bg-white rounded-3xl shadow-sm border border-blue-100 overflow-hidden">
            <div className="p-6 border-b border-blue-100 flex justify-between items-center bg-blue-50/50">
              <h2 className="text-xl font-bold text-blue-900">Pending Driver Verifications</h2>
              <span className="text-sm text-gray-500">{pendingDrivers.length} pending</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 text-gray-600 text-sm border-b border-gray-200">
                    <th className="p-4 font-bold">Driver</th>
                    <th className="p-4 font-bold">Vehicle</th>
                    <th className="p-4 font-bold">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {pendingDrivers.length === 0 ? (
                    <tr><td colSpan="3" className="p-6 text-center text-gray-500">✅ All drivers verified!</td></tr>
                  ) : pendingDrivers.map((driver) => (
                    <tr key={driver.id} className="hover:bg-blue-50/30 transition">
                      <td className="p-4">
                        <div className="font-bold text-gray-800">{driver.user?.name}</div>
                        <div className="text-xs text-gray-500">{driver.cnic}</div>
                      </td>
                      <td className="p-4 text-gray-700 font-medium">{driver.chingchi_number}</td>
                      <td className="p-4">
                        <div className="flex gap-2">
                          <button onClick={() => handleApprove(driver.id)} className="bg-green-500 text-white px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-green-600">Approve</button>
                          <button onClick={() => handleReject(driver.id)} className="bg-white border border-red-500 text-red-500 px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-red-50">Reject</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Complaints */}
          <div className="bg-white rounded-3xl shadow-sm border border-blue-100 overflow-hidden">
            <div className="p-6 border-b border-blue-100 flex justify-between items-center bg-red-50/50">
              <h2 className="text-xl font-bold text-red-900">Complaints & SOS Alerts</h2>
              <span className="text-sm text-gray-500">{complaints.length} total</span>
            </div>
            <div className="p-6 space-y-4 max-h-96 overflow-y-auto">
              {complaints.length === 0 ? (
                <p className="text-center text-gray-500">No complaints yet.</p>
              ) : complaints.map((c) => (
                <div key={c.id} className={`p-4 rounded-xl border ${c.subject.includes('SOS') ? 'bg-red-50 border-red-200' : 'bg-gray-50 border-gray-200'}`}>
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-gray-800">{c.subject}</h4>
                    <span className="text-xs font-bold px-2 py-1 rounded-full bg-yellow-100 text-yellow-700">{c.status}</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{c.description}</p>
                  <p className="text-xs text-gray-500">By: {c.user?.name} ({c.user?.role})</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
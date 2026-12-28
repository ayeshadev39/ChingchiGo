import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await api.get('/admin/users');
        setUsers(response.data.users || []);
      } catch (err) {
        console.error('Error fetching users:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const filteredUsers = users.filter(u =>
    u.name?.toLowerCase().includes(search.toLowerCase()) ||
    u.email?.toLowerCase().includes(search.toLowerCase())
  );

  const totalUsers = users.length;
  const totalDrivers = users.filter(u => u.role === 'driver').length;
  const totalPassengers = users.filter(u => u.role === 'passenger').length;
  const totalAdmins = users.filter(u => u.role === 'admin').length;

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center text-xl font-bold">Loading users...</div>;
  }

  return (
    <div className="min-h-screen bg-blue-50 font-sans pb-20 pt-10">
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2">User Management</h1>
            <p className="text-gray-600 text-lg">View and manage all passengers and drivers on the platform.</p>
          </div>
          <div className="flex gap-4">
            <Link to="/admin/dashboard" className="bg-white text-gray-700 border border-gray-300 px-6 py-3 rounded-xl font-bold hover:bg-gray-50 transition shadow-sm">
              Back to Dashboard
            </Link>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          <div className="bg-gradient-to-br from-blue-500 to-blue-700 p-6 rounded-3xl shadow-lg text-white flex items-center justify-between hover:-translate-y-1 transition">
            <div>
              <p className="text-blue-100 font-bold mb-1">Total Users</p>
              <h3 className="text-3xl font-extrabold">{totalUsers}</h3>
            </div>
            <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center text-3xl">👥</div>
          </div>
          
          <div className="bg-gradient-to-br from-green-500 to-green-700 p-6 rounded-3xl shadow-lg text-white flex items-center justify-between hover:-translate-y-1 transition">
            <div>
              <p className="text-green-100 font-bold mb-1">Drivers</p>
              <h3 className="text-3xl font-extrabold">{totalDrivers}</h3>
            </div>
            <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center text-3xl">🚖</div>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-purple-700 p-6 rounded-3xl shadow-lg text-white flex items-center justify-between hover:-translate-y-1 transition">
            <div>
              <p className="text-purple-100 font-bold mb-1">Passengers</p>
              <h3 className="text-3xl font-extrabold">{totalPassengers}</h3>
            </div>
            <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center text-3xl">🧍</div>
          </div>

          <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 p-6 rounded-3xl shadow-lg text-white flex items-center justify-between hover:-translate-y-1 transition">
            <div>
              <p className="text-yellow-100 font-bold mb-1">Admins</p>
              <h3 className="text-3xl font-extrabold">{totalAdmins}</h3>
            </div>
            <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center text-3xl">🛡️</div>
          </div>
        </div>

        {/* Table Card */}
        <div className="bg-white rounded-3xl shadow-xl border border-blue-100 overflow-hidden">
          <div className="p-6 border-b border-blue-100 bg-blue-50/50 flex flex-col md:flex-row justify-between items-center gap-4">
            <h2 className="text-xl font-bold text-blue-900">All Users ({users.length})</h2>
            <div className="relative w-full md:w-96">
               <input 
                 type="text" 
                 placeholder="Search by name or email..." 
                 value={search}
                 onChange={(e) => setSearch(e.target.value)}
                 className="w-full px-4 py-3 pl-12 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-blue text-sm font-medium"
               />
               <svg className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 transform -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-gray-600 text-sm border-b border-gray-200">
                  <th className="p-5 font-bold">User Info</th>
                  <th className="p-5 font-bold">Contact</th>
                  <th className="p-5 font-bold">Role</th>
                  <th className="p-5 font-bold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-blue-50/40 transition">
                    <td className="p-5">
                      <div className="flex items-center gap-4">
                         <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-white text-lg shadow-sm ${user.role === 'driver' ? 'bg-green-500' : user.role === 'admin' ? 'bg-purple-500' : 'bg-brand-blue'}`}>
                           {user.name?.charAt(0).toUpperCase() || 'U'}
                         </div>
                         <div>
                           <div className="font-bold text-gray-800 text-lg">{user.name}</div>
                           <div className="text-sm text-gray-500">{user.email}</div>
                         </div>
                      </div>
                    </td>
                    <td className="p-5 text-gray-700 font-medium">{user.phone}</td>
                    <td className="p-5">
                      <span className={`px-4 py-1.5 rounded-full text-xs font-bold capitalize ${
                        user.role === 'driver' ? 'bg-green-100 text-green-700 border border-green-200' : 
                        user.role === 'admin' ? 'bg-purple-100 text-purple-700 border border-purple-200' :
                        'bg-blue-100 text-blue-700 border border-blue-200'
                      }`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="p-5">
                      <span className="px-4 py-1.5 rounded-full text-xs font-bold flex items-center gap-2 w-max bg-green-50 text-green-600">
                        <span className="w-2 h-2 rounded-full bg-green-500"></span>
                        Active
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Users;
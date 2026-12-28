import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import authBg from '../../assets/images/auth-bg.png';
import api from '../../services/api';

const Register = () => {
  const [role, setRole] = useState('passenger');
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      console.log('Register Data:', { ...formData, role });
      const response = await api.post('/auth/register', { ...formData, role });
      console.log('Register Response:', response.data);
      navigate('/login');
    } catch (err) {
      console.error('Register Error:', err);
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden font-sans">
      <img src={authBg} alt="ChingchiGo Background" className="absolute inset-0 w-full h-full object-cover object-center" />
      <div className="absolute inset-0 bg-white/60 backdrop-blur-sm"></div>

      <div className="relative z-10 w-full max-w-md bg-white/90 backdrop-blur-md p-8 sm:p-10 rounded-[2rem] shadow-2xl border border-white mx-4">
        
        <div className="text-center mb-8">
          <Link to="/" className="text-3xl font-extrabold text-brand-blue inline-block mb-2">ChingchiGo</Link>
          <h2 className="text-2xl font-bold text-gray-900">Create your account</h2>
          <p className="text-gray-500 mt-2 text-sm">Already have an account? <Link to="/login" className="text-brand-blue font-bold hover:underline">Sign in</Link></p>
        </div>

        {/* Role Tabs — Sirf Passenger aur Driver */}
        <div className="flex justify-center mb-6 bg-gray-100/80 p-1 rounded-xl">
          {['passenger', 'driver'].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRole(r)}
              className={`flex-1 py-2 text-sm font-bold rounded-lg capitalize transition-all ${
                role === r ? 'bg-white shadow-sm text-brand-blue' : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              {r}
            </button>
          ))}
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm font-medium">
            {error}
          </div>
        )}

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Full Name</label>
            <input name="name" type="text" required onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-blue focus:bg-white transition text-gray-800" placeholder="Ali Ahmed" />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Email Address</label>
            <input name="email" type="email" required onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-blue focus:bg-white transition text-gray-800" placeholder="you@example.com" />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Phone Number</label>
            <input name="phone" type="tel" required onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-blue focus:bg-white transition text-gray-800" placeholder="03XX-XXXXXXX" />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Password</label>
            <input name="password" type="password" required onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-blue focus:bg-white transition text-gray-800" placeholder="••••••••" />
          </div>
          <button type="submit" disabled={loading} className="w-full bg-brand-blue text-white py-3.5 rounded-xl font-bold text-lg hover:bg-blue-700 shadow-lg transition transform hover:-translate-y-0.5 mt-2 disabled:opacity-50">
            {loading ? 'Creating account...' : `Register as ${role.charAt(0).toUpperCase() + role.slice(1)}`}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;
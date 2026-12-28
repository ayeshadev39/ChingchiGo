import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import logo from '../../assets/images/chingchigo-logo.png';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState('');
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (err) {
        console.error('Error parsing user:', err);
      }
    }
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/passenger/results?pickup=${searchQuery}&dropoff=Destination`);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="w-full bg-blue-900 shadow-lg sticky top-0 z-50 h-20 border-b border-blue-800">
      <div className="w-full px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex justify-between items-center h-full gap-4">
          
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center bg-white p-1.5 rounded-xl shadow-md">
            <img src={logo} alt="ChingchiGo Logo" className="h-10 w-auto object-contain rounded-lg" />
          </Link>
          
          {/* Main Links (Sirf Zaroori Pages) */}
          <div className="hidden md:flex space-x-6 lg:space-x-8 items-center">
            <Link to="/" className={`font-bold text-sm lg:text-lg transition ${isActive('/') ? 'text-brand-yellow' : 'text-white hover:text-brand-yellow'}`}>Home</Link>
            <Link to="/about" className={`font-bold text-sm lg:text-lg transition ${isActive('/about') ? 'text-brand-yellow' : 'text-white hover:text-brand-yellow'}`}>About Us</Link>
            <Link to="/passenger/dashboard" className={`font-bold text-sm lg:text-lg transition ${isActive('/passenger/dashboard') ? 'text-brand-yellow' : 'text-white hover:text-brand-yellow'}`}>Book Ride</Link>
            <Link to="/passenger/history" className={`font-bold text-sm lg:text-lg transition ${isActive('/passenger/history') ? 'text-brand-yellow' : 'text-white hover:text-brand-yellow'}`}>My Rides</Link>
            <Link to="/driver/dashboard" className={`font-bold text-sm lg:text-lg transition ${isActive('/driver/dashboard') ? 'text-brand-yellow' : 'text-white hover:text-brand-yellow'}`}>Drive with Us</Link>
          </div>

          {/* Search Bar */}
          <div className="hidden xl:flex flex-1 max-w-xs mx-4">
            <form onSubmit={handleSearch} className="w-full relative">
              <input 
                type="text" 
                placeholder="Search routes..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-full py-2 px-4 pr-10 focus:outline-none focus:ring-2 focus:ring-brand-yellow focus:bg-white/20 transition text-white placeholder-blue-200 text-sm"
              />
              <button type="submit" className="absolute right-1.5 top-1/2 transform -translate-y-1/2 bg-brand-yellow text-blue-900 p-1.5 rounded-full hover:bg-yellow-400 transition">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
              </button>
            </form>
          </div>
          
          {/* Profile & Auth Buttons */}
          <div className="flex items-center gap-3 lg:gap-4">
            {user ? (
              <>
                {/* Driver/Admin ke liye quick links */}
                {user.role === 'driver' && (
                  <Link to="/driver/profile" className="hidden sm:flex items-center gap-2 text-white font-bold hover:text-brand-yellow transition text-sm lg:text-lg mr-2">
                    <span>🚖</span> Driver
                  </Link>
                )}
                {user.role === 'admin' && (
                  <Link to="/admin/dashboard" className="hidden sm:flex items-center gap-2 text-white font-bold hover:text-brand-yellow transition text-sm lg:text-lg mr-2">
                    <span>🛡️</span> Admin
                  </Link>
                )}
                
                <Link to={`/${user.role || 'passenger'}/profile`} className="flex items-center gap-2 text-white font-bold hover:text-brand-yellow transition text-sm lg:text-lg">
                  <div className="w-8 h-8 bg-brand-yellow text-blue-900 rounded-full flex items-center justify-center font-extrabold shadow-sm">
                    {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                  </div>
                  <span className="hidden sm:block">{user.name ? user.name.split(' ')[0] : 'User'}</span>
                </Link>
                
                <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-2 rounded-full font-bold hover:bg-red-600 shadow-md transition text-sm">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-white font-bold hover:text-brand-yellow transition text-sm lg:text-lg">
                  Login
                </Link>
                <Link to="/register" className="bg-brand-yellow text-blue-900 px-5 lg:px-7 py-2 lg:py-2.5 rounded-full font-bold hover:bg-yellow-400 shadow-md transition text-sm lg:text-lg">
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
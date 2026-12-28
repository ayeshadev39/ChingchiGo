import React from 'react';
import aboutImg from '../assets/images/about-abstract.png'; 

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50 font-sans pb-20">
      
      {/* 1. FULL WIDTH IMAGE */}
      <div className="w-full bg-white border-b border-gray-200">
        <img 
          src={aboutImg} 
          alt="About ChingchiGo" 
          className="w-full h-auto object-contain" 
        />
      </div>

      {/* 2. OUR STORY SECTION (Full Width Text & Colored Boxes) */}
      <div className="w-full bg-white py-20">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block py-1.5 px-4 rounded-full bg-blue-100 text-brand-blue font-bold text-sm mb-4 shadow-sm border border-blue-200">
              Our Journey
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
              The Story Behind <span className="text-brand-blue">ChingchiGo</span>
            </h1>
            <p className="text-gray-600 text-lg leading-relaxed">
              ChingchiGo was born out of a simple observation: while Chingchis are the lifeline of Pakistani transport, the system is unorganized, uncertain, and often unsafe. We decided to change that.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-stretch">
            {/* Left Text Box */}
            <div className="bg-blue-50 p-10 rounded-3xl shadow-sm border border-blue-100">
              <h3 className="text-2xl font-bold text-blue-900 mb-4">Bringing Digital Pakistan to the Streets</h3>
              <p className="text-gray-700 text-lg mb-4 leading-relaxed">
                By combining the traditional per-seat fare model with modern technology, we created a platform that benefits everyone. Passengers no longer have to wait endlessly for a seat to fill, and drivers don't have to waste fuel idling at stops.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                With features like real-time tracking, dynamic distance-based fares, and a dedicated Women-Only mode, we are making daily commuting safe, transparent, and affordable for millions.
              </p>
            </div>
            
            {/* Right Quote Box */}
            <div className="bg-gradient-to-br from-brand-blue to-blue-800 p-10 rounded-3xl shadow-lg text-white relative overflow-hidden flex flex-col justify-center">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full mix-blend-multiply filter blur-3xl opacity-20 -mr-10 -mt-10"></div>
              <h3 className="text-3xl font-extrabold mb-6 text-brand-yellow">"Share the Ride, <br/>Share the Cost."</h3>
              <p className="text-blue-100 italic text-lg">
                Our core philosophy is simple. We want to fill empty seats efficiently, help drivers earn more, and give passengers a comfortable and reliable ride across the city.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 3. HOW WE WORK (Full Width Colored Cards) */}
      <div className="w-full bg-blue-50 py-20 border-y border-blue-100">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">How We Are Changing the Game</h2>
            <p className="text-gray-600 mt-3 text-lg">A seamless experience for both passengers and drivers.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {/* Step 1 - Blue */}
            <div className="bg-blue-100 p-8 rounded-3xl shadow-sm border border-blue-200 text-center hover:shadow-xl hover:-translate-y-2 transition duration-300">
              <div className="w-16 h-16 mx-auto bg-blue-600 text-white rounded-2xl flex items-center justify-center text-2xl font-bold mb-6 shadow-md">1</div>
              <h3 className="text-xl font-bold text-blue-900 mb-3">Smart Booking</h3>
              <p className="text-blue-800">Passengers enter their route, see the exact distance-based fare, and book a seat in seconds.</p>
            </div>
            
            {/* Step 2 - Green */}
            <div className="bg-green-100 p-8 rounded-3xl shadow-sm border border-green-200 text-center hover:shadow-xl hover:-translate-y-2 transition duration-300">
              <div className="w-16 h-16 mx-auto bg-green-600 text-white rounded-2xl flex items-center justify-center text-2xl font-bold mb-6 shadow-md">2</div>
              <h3 className="text-xl font-bold text-green-900 mb-3">Live Tracking</h3>
              <p className="text-green-800">Track the Chingchi in real-time on the map. Know exactly when it will arrive and depart.</p>
            </div>
            
            {/* Step 3 - Yellow */}
            <div className="bg-yellow-100 p-8 rounded-3xl shadow-sm border border-yellow-200 text-center hover:shadow-xl hover:-translate-y-2 transition duration-300">
              <div className="w-16 h-16 mx-auto bg-yellow-500 text-white rounded-2xl flex items-center justify-center text-2xl font-bold mb-6 shadow-md">3</div>
              <h3 className="text-xl font-bold text-yellow-900 mb-3">Safe Journey</h3>
              <p className="text-yellow-800">Travel safely with verified drivers, SOS features, and an exclusive Women-Only mode.</p>
            </div>
          </div>
        </div>
      </div>

      {/* 4. STATS / IMPACT (Full Width) */}
      <div className="w-full bg-brand-blue py-20 mt-0">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            <div><h3 className="text-4xl md:text-5xl font-extrabold mb-2">10K+</h3><p className="text-blue-200 font-medium">Registered Users</p></div>
            <div><h3 className="text-4xl md:text-5xl font-extrabold mb-2">2K+</h3><p className="text-blue-200 font-medium">Verified Drivers</p></div>
            <div><h3 className="text-4xl md:text-5xl font-extrabold mb-2">50K+</h3><p className="text-blue-200 font-medium">Rides Completed</p></div>
            <div><h3 className="text-4xl md:text-5xl font-extrabold mb-2">4.8★</h3><p className="text-blue-200 font-medium">Average Rating</p></div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default About;
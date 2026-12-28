import React from 'react';
import termsBanner from '../assets/images/terms-banner.png';

const Terms = () => {
  return (
    // Page Background Light Blue
    <div className="min-h-screen bg-blue-50 font-sans pb-20 pt-10">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 1. Top Header Section (Yellow Gradient) */}
        <div className="bg-gradient-to-br from-yellow-100 to-yellow-50 rounded-[3rem] shadow-xl border border-yellow-200 overflow-hidden flex flex-col md:flex-row items-center mb-16">
          <div className="w-full md:w-1/2 p-10 md:p-16">
            <span className="inline-block py-1 px-4 rounded-full bg-white text-yellow-700 font-bold text-sm mb-6 shadow-sm">
              Legal Information
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
              Terms of <br/><span className="text-yellow-600">Service.</span>
            </h1>
            <p className="text-yellow-900 text-lg mb-8 font-medium">
              Please read our terms and conditions carefully to understand your rights and responsibilities while using ChingchiGo.
            </p>
          </div>
          <div className="w-full md:w-1/2 relative p-6 md:p-10 flex justify-center">
            <img 
              src={termsBanner} 
              alt="Terms of Service" 
              className="w-full h-auto object-contain rounded-2xl shadow-lg border-4 border-white max-h-[400px]" 
            />
          </div>
        </div>

        {/* 2. Main Terms Content (Colorful Cards) */}
        <div className="space-y-6 mb-20">
           {/* Card 1: Blue */}
           <div className="bg-blue-50 p-8 md:p-10 rounded-3xl shadow-sm border border-blue-200 flex flex-col md:flex-row gap-6 items-start">
             <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-2xl font-bold text-brand-blue shrink-0 border border-blue-100 shadow-sm">1</div>
             <div>
               <h2 className="text-2xl font-bold text-blue-900 mb-3">Acceptance of Terms</h2>
               <p className="text-lg leading-relaxed text-blue-800">By using the ChingchiGo platform, you agree to comply with all local traffic laws and our platform rules. Any misuse of the app, including harassment or fraudulent bookings, may result in immediate account suspension.</p>
             </div>
           </div>
           
           {/* Card 2: Green */}
           <div className="bg-green-50 p-8 md:p-10 rounded-3xl shadow-sm border border-green-200 flex flex-col md:flex-row gap-6 items-start">
             <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-2xl font-bold text-green-600 shrink-0 border border-green-100 shadow-sm">2</div>
             <div>
               <h2 className="text-2xl font-bold text-green-900 mb-3">User Responsibilities</h2>
               <p className="text-lg leading-relaxed text-green-800">Passengers must provide accurate pickup locations to drivers. Drivers must maintain their vehicles in safe, road-worthy condition and treat all passengers with respect. Any disputes must be reported to support immediately.</p>
             </div>
           </div>
           
           {/* Card 3: Yellow */}
           <div className="bg-yellow-50 p-8 md:p-10 rounded-3xl shadow-sm border border-yellow-200 flex flex-col md:flex-row gap-6 items-start">
             <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-2xl font-bold text-yellow-600 shrink-0 border border-yellow-100 shadow-sm">3</div>
             <div>
               <h2 className="text-2xl font-bold text-yellow-900 mb-3">Payments & Fares</h2>
               <p className="text-lg leading-relaxed text-yellow-800">Fares are calculated dynamically based on the distance of your route. They are subject to change during peak hours or due to traffic conditions. All payments must be made through the app or as directed by the driver.</p>
             </div>
           </div>

           {/* Card 4: Purple */}
           <div className="bg-purple-50 p-8 md:p-10 rounded-3xl shadow-sm border border-purple-200 flex flex-col md:flex-row gap-6 items-start">
             <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-2xl font-bold text-purple-600 shrink-0 border border-purple-100 shadow-sm">4</div>
             <div>
               <h2 className="text-2xl font-bold text-purple-900 mb-3">Privacy Policy</h2>
               <p className="text-lg leading-relaxed text-purple-800">Your use of the platform is also governed by our Privacy Policy. Please review it to understand how we collect and protect your data.</p>
             </div>
           </div>
        </div>

        {/* 3. Need Help Banner */}
        <div className="bg-brand-blue rounded-[3rem] p-10 md:p-16 relative overflow-hidden flex flex-col md:flex-row items-center justify-between shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
          
          <div className="relative z-10 md:w-2/3 mb-8 md:mb-0">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">Have questions about our Terms?</h2>
            <p className="text-blue-100 text-lg max-w-lg">If you need clarification on any of our policies, feel free to reach out to our legal or support team.</p>
          </div>
          
          <div className="relative z-10 md:w-1/3 flex justify-end gap-4">
             <a href="/contact" className="bg-brand-yellow text-blue-900 px-8 py-4 rounded-xl font-bold text-lg hover:bg-yellow-400 shadow-lg transition transform hover:-translate-y-1">
               Contact Us
             </a>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Terms;
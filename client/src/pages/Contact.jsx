import React from 'react';
import contactBanner from '../assets/images/contact-banner.png';

const Contact = () => {
  return (
    <div className="min-h-screen bg-gray-50 font-sans pb-20">
      
      {/* 1. HERO BANNER (Aapki Image) */}
      <div className="w-full bg-white border-b border-gray-200">
        <img 
          src={contactBanner} 
          alt="Contact ChingchiGo Support" 
          className="w-full h-auto object-contain" 
        />
      </div>

      {/* 2. FULL WIDTH CONTACT SECTION */}
      <div className="w-full py-16">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden flex flex-col lg:flex-row border border-gray-100">
            
            {/* Left Side: Blue Info Box */}
            <div className="w-full lg:w-2/5 bg-gradient-to-br from-blue-900 to-brand-blue p-10 md:p-16 text-white relative overflow-hidden flex flex-col justify-between">
              {/* Background Decoration */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-20 -mt-20"></div>
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-brand-yellow opacity-10 rounded-full -ml-10 -mb-10"></div>
              
              <div className="relative z-10">
                <h3 className="text-3xl md:text-4xl font-extrabold mb-4">Let's Talk</h3>
                <p className="text-blue-100 text-lg mb-10 leading-relaxed">
                  Whether you're a passenger needing help, or a driver wanting to join, our team is always ready to assist you.
                </p>
                
                <div className="space-y-8">
                  <div className="flex items-center gap-5">
                    <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center text-2xl border border-white/20">
                      📞
                    </div>
                    <div>
                      <p className="text-blue-200 text-sm font-bold mb-1">Call Us Directly</p>
                      <p className="font-extrabold text-xl">+92 300 1234567</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-5">
                    <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center text-2xl border border-white/20">
                      ✉️
                    </div>
                    <div>
                      <p className="text-blue-200 text-sm font-bold mb-1">Email Support</p>
                      <p className="font-extrabold text-xl">support@chingchigo.pk</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-5">
                    <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center text-2xl border border-white/20">
                      📍
                    </div>
                    <div>
                      <p className="text-blue-200 text-sm font-bold mb-1">Visit Office</p>
                      <p className="font-extrabold text-lg leading-tight">123 Tech Avenue,<br/>Islamabad, Pakistan</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side: Form */}
            <div className="w-full lg:w-3/5 p-10 md:p-16 bg-white">
              <h2 className="text-3xl font-extrabold text-gray-900 mb-8">Send a Message</h2>
              
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
                    <input 
                      type="text" 
                      className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-blue focus:bg-white transition text-gray-800 font-medium" 
                      placeholder="e.g. Ali Ahmed" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                    <input 
                      type="email" 
                      className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-blue focus:bg-white transition text-gray-800 font-medium" 
                      placeholder="you@example.com" 
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number</label>
                    <input 
                      type="tel" 
                      className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-blue focus:bg-white transition text-gray-800 font-medium" 
                      placeholder="03XX-XXXXXXX" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Subject</label>
                    <input 
                      type="text" 
                      className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-blue focus:bg-white transition text-gray-800 font-medium" 
                      placeholder="How can we help?" 
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Message</label>
                  <textarea 
                    rows="5" 
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-blue focus:bg-white transition text-gray-800 font-medium resize-none" 
                    placeholder="Write your message here in detail..."
                  ></textarea>
                </div>

                <div className="pt-2">
                  <button 
                    type="submit" 
                    className="w-full md:w-auto bg-brand-yellow text-gray-900 px-10 py-4 rounded-xl font-bold text-lg hover:bg-yellow-400 shadow-xl transition transform hover:-translate-y-1"
                  >
                    Send Message
                  </button>
                </div>
              </form>
            </div>

          </div>
        </div>
      </div>

    </div>
  );
};

export default Contact;
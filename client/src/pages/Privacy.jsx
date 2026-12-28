import React from 'react';
import privacyBanner from '../assets/images/privacy-banner.png';

const Privacy = () => {
  return (
    // Page Background Light Blue
    <div className="min-h-screen bg-blue-50 font-sans pb-20">
      
      {/* 1. HERO BANNER (Full Width) */}
      <div className="w-full bg-white border-b border-gray-200">
        <img 
          src={privacyBanner} 
          alt="Privacy Policy" 
          className="w-full h-auto object-cover" 
        />
      </div>

      {/* 2. PRIVACY CONTENT SECTION (Full Width) */}
      <div className="w-full py-16">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="bg-white rounded-[3rem] shadow-xl border border-blue-100 p-8 md:p-16">
            
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">ChingchiGo Privacy Policy</h1>
              <p className="text-gray-500 font-medium">Last updated: December 2024</p>
            </div>

            <div className="space-y-8">
              
              {/* Card 1: Blue Theme */}
              <div className="bg-blue-50 rounded-3xl p-8 md:p-10 border border-blue-100 flex flex-col md:flex-row gap-8 items-start hover:shadow-md transition">
                <div className="w-16 h-16 bg-blue-500 text-white rounded-2xl flex items-center justify-center text-2xl font-bold shadow-md shrink-0">
                  1
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-blue-900 mb-3">Information We Collect</h2>
                  <p className="text-gray-700 leading-relaxed text-lg">
                    We collect information you provide directly to us, such as your name, email address, phone number, CNIC (for drivers), and location data. This helps us provide a safe and efficient ride-sharing service. We also collect real-time location data to facilitate live tracking and route optimization.
                  </p>
                </div>
              </div>

              {/* Card 2: Green Theme */}
              <div className="bg-green-50 rounded-3xl p-8 md:p-10 border border-green-100 flex flex-col md:flex-row gap-8 items-start hover:shadow-md transition">
                <div className="w-16 h-16 bg-green-500 text-white rounded-2xl flex items-center justify-center text-2xl font-bold shadow-md shrink-0">
                  2
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-green-900 mb-3">How We Use Your Data</h2>
                  <p className="text-gray-700 leading-relaxed text-lg">
                    Your data is used to facilitate ride bookings, calculate distance-based fares, verify driver identities, and ensure the safety of our Women-Only mode. We also use aggregated data to improve our app experience and provide better routes for our users.
                  </p>
                </div>
              </div>

              {/* Card 3: Yellow Theme */}
              <div className="bg-yellow-50 rounded-3xl p-8 md:p-10 border border-yellow-100 flex flex-col md:flex-row gap-8 items-start hover:shadow-md transition">
                <div className="w-16 h-16 bg-yellow-500 text-white rounded-2xl flex items-center justify-center text-2xl font-bold shadow-md shrink-0">
                  3
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-yellow-900 mb-3">Security & Encryption</h2>
                  <p className="text-gray-700 leading-relaxed text-lg">
                    We implement industry-standard security measures (including encryption and secure servers) to protect your personal information from unauthorized access or disclosure. Your digital payments are processed through secure gateways, and we do not store your payment details.
                  </p>
                </div>
              </div>

              {/* Card 4: Purple Theme */}
              <div className="bg-purple-50 rounded-3xl p-8 md:p-10 border border-purple-100 flex flex-col md:flex-row gap-8 items-start hover:shadow-md transition">
                <div className="w-16 h-16 bg-purple-500 text-white rounded-2xl flex items-center justify-center text-2xl font-bold shadow-md shrink-0">
                  4
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-purple-900 mb-3">Sharing Your Information</h2>
                  <p className="text-gray-700 leading-relaxed text-lg">
                    We do not sell your personal data. We only share necessary details (like your pickup location and masked phone number) with your assigned driver or passenger to complete the ride safely.
                  </p>
                </div>
              </div>

              {/* Card 5: Pink Theme */}
              <div className="bg-pink-50 rounded-3xl p-8 md:p-10 border border-pink-100 flex flex-col md:flex-row gap-8 items-start hover:shadow-md transition">
                <div className="w-16 h-16 bg-pink-500 text-white rounded-2xl flex items-center justify-center text-2xl font-bold shadow-md shrink-0">
                  5
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-pink-900 mb-3">Your Rights</h2>
                  <p className="text-gray-700 leading-relaxed text-lg">
                    You have the right to access, update, or delete your personal information at any time through your account settings. If you wish to delete your account permanently, you can contact our support team for immediate assistance.
                  </p>
                </div>
              </div>

              {/* Support Highlight Box */}
              <div className="bg-gradient-to-r from-brand-blue to-blue-800 rounded-3xl p-8 md:p-12 text-white flex flex-col md:flex-row gap-8 items-center justify-between shadow-xl mt-8">
                <div>
                  <h2 className="text-2xl md:text-3xl font-extrabold mb-3">Questions About Privacy?</h2>
                  <p className="text-blue-100 text-lg max-w-2xl">
                    If you have any questions or concerns about this Privacy Policy, please contact us. We are here to help!
                  </p>
                </div>
                <div className="shrink-0 flex flex-col gap-3 w-full md:w-auto">
                  <a href="mailto:privacy@chingchigo.pk" className="bg-white text-brand-blue px-6 py-3 rounded-xl font-bold hover:bg-gray-100 transition text-center">
                    privacy@chingchigo.pk
                  </a>
                  <a href="tel:+923001234567" className="bg-brand-yellow text-gray-900 px-6 py-3 rounded-xl font-bold hover:bg-yellow-400 transition text-center">
                    +92 300 1234567
                  </a>
                </div>
              </div>

            </div>

            {/* Footer Note */}
            <div className="mt-16 pt-8 border-t border-gray-200 text-center">
              <p className="text-gray-500 font-medium">
                © {new Date().getFullYear()} ChingchiGo (SMC-Private) Limited. All rights reserved.
              </p>
            </div>

          </div>
        </div>
      </div>

    </div>
  );
};

export default Privacy;
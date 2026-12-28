import React, { useState } from 'react';
import safetyBanner from '../assets/images/safety-banner.png';

const Safety = () => {
  const [openFaq, setOpenFaq] = useState(1);

  const safetyFaqs = [
    {
      id: 1,
      question: "What should I do in case of an emergency during a ride?",
      answer: "Immediately press the red SOS button in the app. It will alert our 24/7 support team and local authorities with your live location. If it is safe, you can also call the emergency helpline (15)."
    },
    {
      id: 2,
      question: "How do I know if a driver is verified?",
      answer: "Every verified driver has a green 'Verified' badge on their profile. We check their CNIC and Driving License before they are allowed to accept rides on our platform."
    },
    {
      id: 3,
      question: "What exactly is Women-Only mode?",
      answer: "It is a special safety feature for female passengers. When you turn this on, you will only be matched with verified female drivers, and all co-passengers will also be female."
    }
  ];

  return (
    // Page Background Light Blue
    <div className="min-h-screen bg-blue-50 font-sans pb-20 pt-10">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 1. Top Header Section with Image on Left (Red Gradient) */}
        <div className="bg-gradient-to-bl from-red-100 via-pink-50 to-red-50 rounded-[3rem] shadow-xl border border-red-200 overflow-hidden flex flex-col md:flex-row-reverse items-center mb-16">
          <div className="w-full md:w-1/2 p-10 md:p-16">
            <span className="inline-block py-1 px-4 rounded-full bg-white text-red-600 font-bold text-sm mb-6 shadow-sm">
              Safety First
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
              Your safety is our <br/><span className="text-red-600">top priority.</span>
            </h1>
            <p className="text-red-900 text-lg mb-8 font-medium">
              We ensure a safe and secure environment for both passengers and drivers through strict verification and in-app safety features.
            </p>
          </div>
          <div className="w-full md:w-1/2 relative p-6 md:p-10 flex justify-center">
            <img 
              src={safetyBanner} 
              alt="Safety Guidelines" 
              className="w-full h-auto object-contain rounded-2xl shadow-lg border-4 border-white max-h-[400px]" 
            />
          </div>
        </div>

        {/* 2. Core Safety Features Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
           <div className="bg-blue-50 p-8 rounded-3xl shadow-sm border border-blue-200 hover:shadow-xl hover:-translate-y-2 transition duration-300">
             <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-3xl mb-6 text-brand-blue shadow-sm">🛡️</div>
             <h3 className="text-2xl font-bold text-blue-900 mb-2">Verified Drivers</h3>
             <p className="text-blue-800 text-lg">All drivers go through a strict CNIC and license verification process before joining.</p>
           </div>

           <div className="bg-red-50 p-8 rounded-3xl shadow-sm border border-red-200 hover:shadow-xl hover:-translate-y-2 transition duration-300">
             <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-3xl mb-6 text-red-600 shadow-sm">🚨</div>
             <h3 className="text-2xl font-bold text-red-900 mb-2">SOS Button</h3>
             <p className="text-red-800 text-lg">In case of emergency, use the in-app SOS button to alert support and authorities instantly.</p>
           </div>

           <div className="bg-pink-50 p-8 rounded-3xl shadow-sm border border-pink-200 hover:shadow-xl hover:-translate-y-2 transition duration-300">
             <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-3xl mb-6 text-pink-600 shadow-sm">👩</div>
             <h3 className="text-2xl font-bold text-pink-900 mb-2">Women-Only Mode</h3>
             <p className="text-pink-800 text-lg">Female passengers can choose to ride only with verified female drivers for comfort.</p>
           </div>
        </div>

        {/* 3. Safety Tips Section */}
        <div className="bg-white rounded-[3rem] shadow-xl border border-gray-100 p-8 md:p-16 mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900">Tips for a Safe Ride</h2>
            <p className="text-gray-600 mt-2 text-lg">Simple steps you can take to ensure your journey is smooth.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="flex items-center gap-4 bg-green-50 p-5 rounded-2xl border border-green-100">
              <div className="w-10 h-10 bg-green-500 text-white rounded-full flex items-center justify-center font-bold text-xl shrink-0">1</div>
              <p className="text-green-900 font-medium text-lg">Always verify the Chingchi number before boarding.</p>
            </div>
            <div className="flex items-center gap-4 bg-blue-50 p-5 rounded-2xl border border-blue-100">
              <div className="w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold text-xl shrink-0">2</div>
              <p className="text-blue-900 font-medium text-lg">Share your live location with family using the app.</p>
            </div>
            <div className="flex items-center gap-4 bg-yellow-50 p-5 rounded-2xl border border-yellow-100">
              <div className="w-10 h-10 bg-yellow-500 text-white rounded-full flex items-center justify-center font-bold text-xl shrink-0">3</div>
              <p className="text-yellow-900 font-medium text-lg">Sit in your assigned seat and fasten your seatbelt (if available).</p>
            </div>
            <div className="flex items-center gap-4 bg-purple-50 p-5 rounded-2xl border border-purple-100">
              <div className="w-10 h-10 bg-purple-500 text-white rounded-full flex items-center justify-center font-bold text-xl shrink-0">4</div>
              <p className="text-purple-900 font-medium text-lg">Report any discomfort or issue immediately via the app.</p>
            </div>
          </div>
        </div>

        {/* 4. Safety FAQs (Accordion) */}
        <div className="bg-white rounded-[3rem] shadow-xl border border-gray-100 p-8 md:p-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900">Safety FAQs</h2>
            <p className="text-gray-600 mt-2 text-lg">Common questions about our safety protocols.</p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {safetyFaqs.map((faq) => (
              <div key={faq.id} className={`border rounded-2xl overflow-hidden transition-all duration-300 ${openFaq === faq.id ? 'border-red-500 shadow-md' : 'border-gray-200'}`}>
                <button 
                  onClick={() => setOpenFaq(openFaq === faq.id ? null : faq.id)}
                  className={`w-full flex justify-between items-center p-6 transition text-left ${openFaq === faq.id ? 'bg-red-50' : 'bg-gray-50 hover:bg-gray-100'}`}
                >
                  <span className={`text-lg font-bold ${openFaq === faq.id ? 'text-red-600' : 'text-gray-800'}`}>{faq.question}</span>
                  <span className={`text-red-500 transform transition-transform duration-300 ${openFaq === faq.id ? 'rotate-180' : ''}`}>
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                  </span>
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${openFaq === faq.id ? 'max-h-40' : 'max-h-0'}`}>
                  <p className="p-6 text-gray-700 bg-white border-t border-gray-100 text-lg">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Safety;
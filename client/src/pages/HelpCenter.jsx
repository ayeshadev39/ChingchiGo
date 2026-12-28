import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import helpBanner from '../assets/images/help-banner.png';

const HelpCenter = () => {
  // FAQ Accordion State
  const [openFaq, setOpenFaq] = useState(1);

  const faqs = [
    {
      id: 1,
      question: "How do I book a seat in a Chingchi?",
      answer: "Simply enter your pickup and drop location on the dashboard, select a nearby Chingchi from the results, and click 'Book Seat'. You will pay a fixed per-seat fare."
    },
    {
      id: 2,
      question: "What is the Women-Only mode?",
      answer: "Women-Only mode ensures that female passengers are only matched with verified female drivers. You can toggle this option on the search screen."
    },
    {
      id: 3,
      question: "How is the fare calculated?",
      answer: "The fare is calculated dynamically based on the distance of your route. It is not a fixed fare for the whole Chingchi, but a per-seat fare based on distance."
    },
    {
      id: 4,
      question: "What if my payment fails?",
      answer: "If your digital payment fails, you can retry the transaction. If the amount is deducted but the booking is not confirmed, it will be refunded within 24 hours."
    }
  ];

  return (
    <div className="min-h-screen bg-blue-50 font-sans pb-20 pt-10">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 1. Top Header Section */}
        <div className="bg-gradient-to-br from-blue-100 to-blue-50 rounded-[3rem] shadow-xl border border-blue-200 overflow-hidden flex flex-col md:flex-row items-center mb-16">
          <div className="w-full md:w-1/2 p-10 md:p-16">
            <span className="inline-block py-1 px-4 rounded-full bg-white text-brand-blue font-bold text-sm mb-6 shadow-sm">
              Help Center
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-blue-900 mb-6 leading-tight">
              We're here to <br/><span className="text-brand-blue">help you 24/7.</span>
            </h1>
            <p className="text-blue-800 text-lg mb-8 font-medium">
              Find answers to your questions, get support for your rides, or learn how to become a ChingchiGo driver.
            </p>
          </div>
          <div className="w-full md:w-1/2 relative p-6 md:p-10 flex justify-center">
            <img 
              src={helpBanner} 
              alt="Help Center" 
              className="w-full h-auto object-contain rounded-2xl shadow-lg border-4 border-white max-h-[400px]" 
            />
          </div>
        </div>

        {/* 2. Content Cards with Colors */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
           {/* Card 1: Soft Blue */}
           <div className="bg-blue-50 p-8 rounded-3xl shadow-sm border border-blue-200 hover:shadow-xl hover:-translate-y-2 transition duration-300">
             <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-3xl mb-6 text-brand-blue shadow-sm">🧍</div>
             <h3 className="text-2xl font-bold text-blue-900 mb-4">For Passengers</h3>
             <ul className="space-y-3 text-blue-800 mb-8 font-medium">
                <li>• How to book a seat?</li>
                <li>• How to use Women-Only mode?</li>
                <li>• Live tracking explained.</li>
                <li>• Payment methods.</li>
             </ul>
             <Link to="/contact" className="text-brand-blue font-bold hover:underline text-lg flex items-center gap-2">
               Contact Support <span>→</span>
             </Link>
           </div>

           {/* Card 2: Soft Green */}
           <div className="bg-green-50 p-8 rounded-3xl shadow-sm border border-green-200 hover:shadow-xl hover:-translate-y-2 transition duration-300">
             <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-3xl mb-6 text-green-600 shadow-sm">🚖</div>
             <h3 className="text-2xl font-bold text-green-900 mb-4">For Drivers</h3>
             <ul className="space-y-3 text-green-800 mb-8 font-medium">
                <li>• Driver registration process.</li>
                <li>• How to get verified?</li>
                <li>• Managing earnings and payouts.</li>
                <li>• Accepting rides.</li>
             </ul>
             <Link to="/contact" className="text-green-600 font-bold hover:underline text-lg flex items-center gap-2">
               Contact Support <span>→</span>
             </Link>
           </div>

           {/* Card 3: Soft Yellow */}
           <div className="bg-yellow-50 p-8 rounded-3xl shadow-sm border border-yellow-200 hover:shadow-xl hover:-translate-y-2 transition duration-300">
             <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-3xl mb-6 text-yellow-600 shadow-sm">🛠️</div>
             <h3 className="text-2xl font-bold text-yellow-900 mb-4">Technical Issues</h3>
             <ul className="space-y-3 text-yellow-800 mb-8 font-medium">
                <li>• App not loading?</li>
                <li>• GPS not working?</li>
                <li>• Payment failed?</li>
                <li>• Account login issues.</li>
             </ul>
             <Link to="/contact" className="text-yellow-600 font-bold hover:underline text-lg flex items-center gap-2">
               Report a Bug <span>→</span>
             </Link>
           </div>
        </div>

        {/* 3. NAYA SECTION: Frequently Asked Questions (Accordion) */}
        <div className="bg-white rounded-[3rem] shadow-xl border border-gray-100 p-8 md:p-16 mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900">Frequently Asked Questions</h2>
            <p className="text-gray-600 mt-2 text-lg">Quick answers to the most common questions.</p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq) => (
              <div key={faq.id} className={`border rounded-2xl overflow-hidden transition-all duration-300 ${openFaq === faq.id ? 'border-brand-blue shadow-md' : 'border-gray-200'}`}>
                <button 
                  onClick={() => setOpenFaq(openFaq === faq.id ? null : faq.id)}
                  className={`w-full flex justify-between items-center p-6 transition text-left ${openFaq === faq.id ? 'bg-blue-50' : 'bg-gray-50 hover:bg-gray-100'}`}
                >
                  <span className={`text-lg font-bold ${openFaq === faq.id ? 'text-brand-blue' : 'text-gray-800'}`}>{faq.question}</span>
                  <span className={`text-brand-blue transform transition-transform duration-300 ${openFaq === faq.id ? 'rotate-180' : ''}`}>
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

        {/* 4. NAYA SECTION: Still Need Help Banner */}
        <div className="bg-brand-blue rounded-[3rem] p-10 md:p-16 relative overflow-hidden flex flex-col md:flex-row items-center justify-between shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
          
          <div className="relative z-10 md:w-2/3 mb-8 md:mb-0">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">Still need help?</h2>
            <p className="text-blue-100 text-lg max-w-lg">Our support team is available 24/7. If you couldn't find what you were looking for, reach out to us directly.</p>
          </div>
          
          <div className="relative z-10 md:w-1/3 flex justify-end gap-4">
             <Link to="/contact" className="bg-brand-yellow text-blue-900 px-8 py-4 rounded-xl font-bold text-lg hover:bg-yellow-400 shadow-lg transition transform hover:-translate-y-1">
               Contact Support
             </Link>
          </div>
        </div>

      </div>
    </div>
  );
};

export default HelpCenter;
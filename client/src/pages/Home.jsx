import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

// Images import
import heroBanner from '../assets/images/hero-banner.png';
import featureIcons from '../assets/images/feature-icons-bar.png';
import womenOnly from '../assets/images/women-only-ride.png';
import driverImg from '../assets/images/become-a-driver.png';
import liveMap from '../assets/images/live-tracking-map.png';
import appTracking from '../assets/images/app-screen-tracking.png';
import faqSupport from '../assets/images/faq-support.png';

const Home = () => {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState(1);

  // Floating Quick Search Form ka logic
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');

  const handleQuickSearch = (e) => {
    e.preventDefault();
    navigate(`/passenger/results?pickup=${pickup}&dropoff=${dropoff}&womenOnly=false`);
  };

  const faqs = [
    {
      id: 1,
      question: "How is the fare calculated?",
      answer: "Unlike traditional systems, our fare is not fixed. It is calculated dynamically based on the distance of your route (Base Fare + Per KM rate). You will see the exact price before you book."
    },
    {
      id: 2,
      question: "How is Women-Only mode different?",
      answer: "When you enable Women-Only mode, you will only be matched with verified female drivers and female co-passengers, ensuring a safe and comfortable journey."
    },
    {
      id: 3,
      question: "What if the Chingchi gets full?",
      answer: "The app shows live seat availability. If a ride is full, you can click 'Notify Me' and we will alert you as soon as a seat opens up."
    },
    {
      id: 4,
      question: "Is my payment secure?",
      answer: "Yes, we use industry-standard encryption to ensure all your digital payments are 100% secure and transparent."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 font-sans">
      
      {/* 1. HERO BANNER WITH FLOATING CTA FORM */}
      <div className="relative w-full">
        <img 
          src={heroBanner} 
          alt="ChingchiGo Share the Ride" 
          className="w-full h-auto object-cover max-h-[85vh]" 
        />
        <div className="absolute inset-0 bg-blue-900/20"></div>

        <div className="absolute inset-0 flex items-center justify-end max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="hidden lg:block w-full max-w-md bg-white/95 backdrop-blur-md p-8 rounded-3xl shadow-2xl border border-white/50 mt-10">
            <h2 className="text-2xl font-extrabold text-gray-800 mb-2">Ready to ride?</h2>
            <p className="text-gray-600 mb-6 text-sm">Book your seat in seconds.</p>
            
            <form onSubmit={handleQuickSearch}>
              <div className="mb-4 relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <div className="w-3 h-3 rounded-full border-[3px] border-green-500 bg-white"></div>
                </div>
                <input 
                  type="text" 
                  required
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value)}
                  className="block w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-blue focus:border-brand-blue text-gray-800 font-medium" 
                  placeholder="Pickup Location" 
                />
              </div>
              <div className="mb-6 relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <div className="w-3 h-3 rounded-sm bg-red-500"></div>
                </div>
                <input 
                  type="text" 
                  required
                  value={dropoff}
                  onChange={(e) => setDropoff(e.target.value)}
                  className="block w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-blue focus:border-brand-blue text-gray-800 font-medium" 
                  placeholder="Drop Location" 
                />
              </div>
              <button type="submit" className="w-full bg-brand-blue text-white py-3.5 rounded-xl font-bold hover:bg-blue-700 shadow-md transition">
                Find Ride
              </button>
            </form>

            <div className="mt-4 text-center">
              <Link to="/passenger/dashboard" className="text-sm text-brand-blue font-bold hover:underline">
                Or open full search page →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* 2. FEATURES BAR (Full Width) */}
      <div className="w-full bg-white/60 backdrop-blur-md py-12 border-b border-blue-200 shadow-sm relative z-20">
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="bg-blue-100 text-brand-blue px-6 py-2 rounded-full text-sm font-bold shadow-sm border border-blue-200">
              ⭐ Trusted by 10,000+ Passengers across Pakistan
            </span>
          </div>
          <div className="w-full bg-white rounded-2xl shadow-lg border border-gray-200 p-2 md:p-4 overflow-hidden">
             <img 
               src={featureIcons} 
               alt="App Features" 
               className="w-full h-auto object-cover scale-105" 
             />
          </div>
        </div>
      </div>

      {/* 3. HOW IT WORKS (Colored Cards) */}
      <div className="py-20 w-full bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">How It Works</h2>
            <p className="text-gray-600 mt-3 text-lg">Book your ride in 3 simple steps.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-10 items-stretch">
            {/* Step 1 - Blue Card */}
            <div className="bg-blue-50 p-8 rounded-3xl shadow-sm border border-blue-100 text-center hover:shadow-xl hover:-translate-y-2 transition duration-300 flex flex-col group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-blue-200 rounded-full mix-blend-multiply filter blur-2xl opacity-50 -mr-10 -mt-10 transition group-hover:scale-150"></div>
              <div className="w-20 h-20 mx-auto bg-white rounded-2xl flex items-center justify-center mb-6 shadow-md shrink-0 relative z-10 group-hover:rotate-6 transition">
                <span className="text-3xl font-bold text-brand-blue">1</span>
              </div>
              <h3 className="text-xl font-bold text-blue-900 mb-2 relative z-10">Search Route</h3>
              <p className="text-gray-700 flex-grow relative z-10">Enter your pickup and drop location to find available Chingchis.</p>
            </div>

            {/* Step 2 - Yellow Card */}
            <div className="bg-yellow-50 p-8 rounded-3xl shadow-sm border border-yellow-100 text-center hover:shadow-xl hover:-translate-y-2 transition duration-300 flex flex-col group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-yellow-200 rounded-full mix-blend-multiply filter blur-2xl opacity-50 -mr-10 -mt-10 transition group-hover:scale-150"></div>
              <div className="w-20 h-20 mx-auto bg-white rounded-2xl flex items-center justify-center mb-6 shadow-md shrink-0 relative z-10 group-hover:rotate-6 transition">
                <span className="text-3xl font-bold text-brand-yellow">2</span>
              </div>
              <h3 className="text-xl font-bold text-yellow-900 mb-2 relative z-10">Check Fare & Select</h3>
              <p className="text-gray-700 flex-grow relative z-10">See the exact fare calculated by distance and reserve your seat.</p>
            </div>

            {/* Step 3 - Green Card */}
            <div className="bg-green-50 p-8 rounded-3xl shadow-sm border border-green-100 text-center hover:shadow-xl hover:-translate-y-2 transition duration-300 flex flex-col group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-green-200 rounded-full mix-blend-multiply filter blur-2xl opacity-50 -mr-10 -mt-10 transition group-hover:scale-150"></div>
              <div className="w-20 h-20 mx-auto bg-white rounded-2xl flex items-center justify-center mb-6 shadow-md shrink-0 relative z-10 group-hover:rotate-6 transition">
                <span className="text-3xl font-bold text-green-500">3</span>
              </div>
              <h3 className="text-xl font-bold text-green-900 mb-2 relative z-10">Enjoy Ride</h3>
              <p className="text-gray-700 flex-grow relative z-10">Track the Chingchi in real-time and reach your destination safely.</p>
            </div>
          </div>
        </div>
      </div>

      {/* 4. WHY CHOOSE US (Colored Image Cards) */}
      <div className="w-full py-20 bg-blue-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Why Choose ChingchiGo?</h2>
            <p className="text-gray-600 mt-3 text-lg">Smart, Safe, and Affordable rides for everyone.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            {/* Women Only Card */}
            <div className="bg-gradient-to-br from-pink-50 to-white rounded-3xl overflow-hidden shadow-lg border border-pink-100 hover:shadow-2xl transition duration-300 group">
              <div className="overflow-hidden">
                <img src={womenOnly} alt="Women Only Ride" className="w-full h-72 object-cover object-top group-hover:scale-105 transition duration-500" />
              </div>
              <div className="p-8 text-center">
                <h3 className="text-2xl font-bold text-pink-600 mb-3">Women-Only Ride</h3>
                <p className="text-gray-700 text-lg">Travel safely and comfortably with our dedicated Women-Only mode. Verified female drivers only.</p>
              </div>
            </div>

            {/* Driver Card */}
            <div className="bg-gradient-to-br from-blue-50 to-white rounded-3xl overflow-hidden shadow-lg border border-blue-100 hover:shadow-2xl transition duration-300 group">
              <div className="overflow-hidden">
                <img src={driverImg} alt="Become a Driver" className="w-full h-72 object-cover object-top group-hover:scale-105 transition duration-500" />
              </div>
              <div className="p-8 text-center">
                <h3 className="text-2xl font-bold text-brand-blue mb-3">Become a Driver</h3>
                <p className="text-gray-700 text-lg">Join ChingchiGo and increase your daily earnings. Be your own boss and drive at your own schedule.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 5. LIVE TRACKING SECTION */}
      <div className="w-full bg-blue-900 py-24 overflow-hidden relative">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="w-full md:w-1/2 flex justify-center relative">
              <div className="absolute inset-0 bg-blue-500/30 rounded-full blur-3xl transform scale-75 animate-pulse"></div>
              <img src={appTracking} alt="Live Tracking App" className="relative z-10 w-72 md:w-[26rem] rounded-[3rem] shadow-2xl border-8 border-gray-800 object-cover" />
              <div className="absolute top-10 -left-6 bg-white px-4 py-2 rounded-xl shadow-lg flex items-center gap-2 z-20 animate-bounce">
                <span className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></span>
                <span className="text-gray-800 font-bold text-sm">Live GPS</span>
              </div>
            </div>

            <div className="w-full md:w-1/2 text-white">
              <h2 className="text-3xl md:text-4xl font-extrabold mb-6">Track Your Ride in Real-Time</h2>
              <p className="text-blue-100 text-lg mb-8 leading-relaxed">
                Know exactly where your Chingchi is. Our live map tracking shows you the exact location, dynamic distance-based fare, ETA, and route so you never have to wait anxiously.
              </p>
              <ul className="space-y-5 mb-10">
                <li className="flex items-center gap-4">
                  <div className="bg-green-500/20 p-2.5 rounded-full"><svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg></div>
                  <div><h4 className="text-xl font-bold">Live GPS Location</h4><p className="text-blue-200 text-sm">See the Chingchi moving on the map</p></div>
                </li>
                <li className="flex items-center gap-4">
                  <div className="bg-green-500/20 p-2.5 rounded-full"><svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg></div>
                  <div><h4 className="text-xl font-bold">Accurate ETA</h4><p className="text-blue-200 text-sm">Know exactly when it will arrive</p></div>
                </li>
              </ul>
              <img src={liveMap} alt="Live Tracking Map" className="w-full rounded-2xl shadow-2xl border border-blue-700/50" />
            </div>
          </div>
        </div>
      </div>

      {/* 6. STATS SECTION */}
      <div className="w-full bg-brand-blue py-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 rounded-full bg-white opacity-10"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-40 h-40 rounded-full bg-white opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            <div><h3 className="text-4xl md:text-5xl font-extrabold mb-2">10K+</h3><p className="text-blue-200 font-medium">Happy Passengers</p></div>
            <div><h3 className="text-4xl md:text-5xl font-extrabold mb-2">2K+</h3><p className="text-blue-200 font-medium">Verified Drivers</p></div>
            <div><h3 className="text-4xl md:text-5xl font-extrabold mb-2">50K+</h3><p className="text-blue-200 font-medium">Rides Completed</p></div>
            <div><h3 className="text-4xl md:text-5xl font-extrabold mb-2">4.8★</h3><p className="text-blue-200 font-medium">Average Rating</p></div>
          </div>
        </div>
      </div>

      {/* 7. TESTIMONIALS SECTION (Colored Cards) */}
      <div className="py-20 w-full bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">What Our Users Say</h2>
            <p className="text-gray-600 mt-3 text-lg">Real experiences from real passengers.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Review 1 - Blue */}
            <div className="bg-blue-50 p-8 rounded-3xl shadow-md border border-blue-100 relative hover:-translate-y-2 hover:shadow-xl transition duration-300 flex flex-col">
              <div className="flex text-brand-yellow mb-4">★★★★★</div>
              <p className="text-gray-700 mb-6 italic flex-grow">"ChingchiGo has made my daily commute so much easier. The distance-based fare is totally transparent, so no more bargaining!"</p>
              <div className="flex items-center gap-4 border-t border-blue-200 pt-4 shrink-0">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center font-bold text-brand-blue text-xl shadow-sm">A</div>
                <div><h4 className="font-bold text-blue-900">Ayesha Khan</h4><p className="text-sm text-blue-700">Passenger</p></div>
              </div>
            </div>

            {/* Review 2 - Pink */}
            <div className="bg-pink-50 p-8 rounded-3xl shadow-md border border-pink-100 relative hover:-translate-y-2 hover:shadow-xl transition duration-300 flex flex-col">
              <div className="flex text-brand-yellow mb-4">★★★★★</div>
              <p className="text-gray-700 mb-6 italic flex-grow">"The Women-Only mode is a game-changer. I feel so much safer traveling now, and the live tracking gives my family peace of mind."</p>
              <div className="flex items-center gap-4 border-t border-pink-200 pt-4 shrink-0">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center font-bold text-pink-600 text-xl shadow-sm">S</div>
                <div><h4 className="font-bold text-pink-900">Sara Ahmed</h4><p className="text-sm text-pink-700">Passenger</p></div>
              </div>
            </div>

            {/* Review 3 - Green */}
            <div className="bg-green-50 p-8 rounded-3xl shadow-md border border-green-100 relative hover:-translate-y-2 hover:shadow-xl transition duration-300 flex flex-col">
              <div className="flex text-brand-yellow mb-4">★★★★★</div>
              <p className="text-gray-700 mb-6 italic flex-grow">"As a driver, my earnings have doubled. I get more passengers on my route and the app helps me pick them up efficiently."</p>
              <div className="flex items-center gap-4 border-t border-green-200 pt-4 shrink-0">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center font-bold text-green-600 text-xl shadow-sm">U</div>
                <div><h4 className="font-bold text-green-900">Usman Ali</h4><p className="text-sm text-green-700">Driver</p></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 8. FAQ SECTION (Colored Accordions) */}
      <div className="w-full py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            
            <div className="w-full lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">Frequently Asked Questions</h2>
              <p className="text-gray-600 text-lg mb-8">Got questions? We've got answers. Here is everything you need to know about ChingchiGo.</p>

              <div className="space-y-4">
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
                      <p className="p-6 text-gray-600 bg-white border-t border-gray-100">{faq.answer}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="w-full lg:w-1/2 relative flex justify-center">
              <div className="absolute inset-0 bg-blue-100 rounded-full blur-3xl opacity-50 transform scale-90"></div>
              <img 
                src={faqSupport} 
                alt="FAQ and Customer Support" 
                className="relative z-10 w-full max-w-lg object-cover rounded-3xl shadow-2xl border-4 border-white transform hover:scale-105 transition duration-500" 
              />
              
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl z-20 flex items-center gap-3">
                <div className="bg-green-100 p-2 rounded-full">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path></svg>
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-800">24/7 Support</p>
                  <p className="text-xs text-gray-500">We're here to help</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* 9. APP DOWNLOAD CTA SECTION */}
      <div className="w-full bg-brand-blue py-16 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center justify-between">
          <div className="text-center md:text-left mb-8 md:mb-0">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-2">Ready to Start Riding?</h2>
            <p className="text-blue-100 text-lg">Download the ChingchiGo app now and get your first ride discounted!</p>
          </div>
          <div className="flex gap-4">
            <button className="bg-white text-brand-blue px-8 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-gray-100 transition shadow-lg">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.04 2.26-.74 3.59-.8 1.72.08 3.15.7 4.11 1.93-3.23 1.71-2.69 5.84.54 7.09-.77 2.12-1.91 4.1-3.32 5.95zm-3.63-14.1c-.31 1.79-1.5 3.12-3.21 3.37-.28-1.9.92-3.32 3.21-3.37z"/></svg>
              App Store
            </button>
            <button className="bg-white text-brand-blue px-8 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-gray-100 transition shadow-lg">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M3 20.5V3.5C3 2.91 3.34 2.39 3.84 2.15L13.69 12L3.84 21.85C3.34 21.6 3 21.09 3 20.5ZM16.81 15.12L6.05 21.34L14.54 12.85L16.81 15.12ZM20.16 10.81C20.5 11.08 20.75 11.5 20.75 12C20.75 12.5 20.53 12.9 20.18 13.18L17.89 14.5L15.39 12L17.89 9.5L20.16 10.81ZM6.05 2.66L16.81 8.88L14.54 11.15L6.05 2.66Z"/></svg>
              Google Play
            </button>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Home;
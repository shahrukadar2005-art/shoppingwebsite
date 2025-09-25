'use client'
import React, { useState } from 'react';

const FlipkartHeader = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = () => {
    if (searchQuery.trim()) {
      alert(`Searching for: ${searchQuery}`);
    }
  };
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const navigationItems = [
    {
      id: 'minutes',
      icon: '⚡',
      text: 'Minutes',
      hasNew: true,
      gradient: 'bg-gradient-to-br from-red-400 to-red-500'
    },
    {
      id: 'mobiles',
      icon: '📱',
      text: 'Mobiles &\nTablets',
      gradient: 'bg-gradient-to-br from-blue-400 to-cyan-400'
    },
    {
      id: 'fashion',
      icon: '👫',
      text: 'Fashion',
      hasDropdown: true,
      gradient: 'bg-gradient-to-br from-green-400 to-teal-300'
    },
    {
      id: 'electronics',
      icon: '💻',
      text: 'Electronics',
      hasDropdown: true,
      gradient: 'bg-gradient-to-br from-pink-400 to-yellow-300'
    },
    {
      id: 'home',
      icon: '🏠',
      text: 'Home &\nFurniture',
      hasDropdown: true,
      gradient: 'bg-gradient-to-br from-teal-200 to-pink-200'
    },
    {
      id: 'tvs',
      icon: '📺',
      text: 'TVs &\nAppliances',
      gradient: 'bg-gradient-to-br from-indigo-400 to-purple-500'
    },
    {
      id: 'flights',
      icon: '✈️',
      text: 'Flight\nBookings',
      gradient: 'bg-gradient-to-br from-yellow-200 to-orange-300'
    }
  ];

  return (
    <div className="font-sans bg-gray-100">
      {/* Header */}
      <header className="bg-white-600 py-2">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4">
          {/* Logo */}
          <a href="#" className="flex flex-col items-start">
            <div className="text-black text-2xl font-bold italic">Flipkart</div>
            <div className="text-yellow-300 text-xs italic -mt-1">Explore Plus ⭐</div>
          </a>

          {/* Search Container */}
          <div className="flex-1 max-w-md mx-4 relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              className="w-full py-3 px-4 rounded-sm border-none outline-none text-sm"
              placeholder="Search for Products, Brands and More"
            />
            <div
              onClick={handleSearch}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-blue-600 cursor-pointer"
            >
              🔍
            </div>
          </div>

          {/* Header Actions */}
          <div className="flex items-center gap-6">
            <button className="bg-white text-blue-600 px-8 py-2 rounded-sm font-medium hover:shadow-md transition-shadow flex items-center gap-1">
              Login
              <span className="text-xs">▼</span>
            </button>
            
            <a href="#" className="text-black font-medium hover:underline flex items-center gap-1">
              🛒 Cart
            </a>
            
            <a href="#" className="text-black font-medium hover:underline flex items-center gap-1">
              💳 Become a Seller
            </a>
            
            <button className="text-white text-xl p-1 hover:bg-blue-700 rounded">
              ⋮
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden px-4 mt-2">
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              className="w-full py-3 px-4 rounded-sm border-none outline-none text-sm"
              placeholder="Search for Products, Brands and More"
            />
            <div
              onClick={handleSearch}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-blue-600 cursor-pointer"
            >
              🔍
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-around px-4 overflow-x-auto md:overflow-visible">
            {navigationItems.map((item) => (
              <a
                key={item.id}
                href="#"
                className="flex flex-col items-center py-3 px-2 text-gray-800 hover:bg-gray-50 min-w-max md:min-w-0 transition-all duration-200 hover:-translate-y-1"
              >
                <div className={`w-16 h-16 mb-2 rounded-lg flex items-center justify-center text-2xl relative ${item.gradient}`}>
                  {item.hasNew && (
                    <span className="absolute -top-1 -left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-sm">
                      NEW
                    </span>
                  )}
                  {item.icon}
                </div>
                <div className="text-sm font-medium text-center leading-tight">
                  {item.text.split('\n').map((line, index) => (
                    <div key={index}>{line}</div>
                  ))}
                  {item.hasDropdown && (
                    <span className="ml-1 text-xs">▼</span>
                  )}
                </div>
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Promotional Banner */}
      <div className="relative bg-gradient-to-r from-purple-600 via-purple-500 to-pink-500 overflow-hidden">
        {/* Navigation Arrows */}
        <button className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-sm p-2 z-10 transition-all">
          <span className="text-gray-600 text-xl">‹</span>
        </button>
        <button className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-sm p-2 z-10 transition-all">
          <span className="text-gray-600 text-xl">›</span>
        </button>

        <div className="flex items-center justify-between max-w-7xl mx-auto px-8 py-6 relative">
          {/* Left side - Woman image */}
          <div className="flex-shrink-0">
            <div className="w-64 h-48 bg-gradient-to-br from-orange-400 to-red-500 rounded-lg flex items-center justify-center relative">
              <img src ="alia.jpg "></img>
              <div className="text-white text-6xl"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg"></div>
            </div>
          </div>

          {/* Center content */}
          <div className="flex-1 text-center px-8">
            {/* Top badges */}
            <div className="flex justify-center items-center gap-4 mb-4">
              <div className="flex items-center">
                <div className="bg-yellow-400 text-black px-3 py-1 rounded-full text-sm font-bold">
                  THE BIG BILLION DAY
                </div>
                <div className="bg-blue-600 text-white px-4 py-1 rounded-r-full text-sm font-bold ml-1">
                  EARLY BIRD DEALS
                </div>
              </div>
              <div className="flex flex-col items-start">
              <div className="bg-gray-800 text-white px-3 py-1 rounded text-xs">
                Powered by
              </div>
              <div className="bg-white text-blue-600 px-3 py-1 rounded font-bold text-sm">
                mamaearth
              </div></div>
            </div>

            {/* Main heading */}
            <div className="mb-2">
              <h1 className="text-4xl md:text-5xl font-bold text-yellow-300 mb-1 tracking-wide">
                DON'T WAIT,
              </h1>
              <h1 className="text-4xl md:text-5xl font-bold text-yellow-300 tracking-wide">
                PRICES HAVE CRASHED
              </h1>
            </div>

            {/* Live now badge */}
            <div className="inline-block bg-red-600 text-white px-4 py-2 rounded font-bold text-lg mb-4">
              LIVE NOW
            </div>

            {/* Bank offers */}
<div className="flex justify-center gap-3 flex-wrap">
  {/* Axis Bank */}
  <div className="bg-white rounded shadow-sm px-4 py-2 flex items-center gap-3 border">
    <img src="Axis_Bank_logo.svg.png"  // put your Axis Bank logo inside public/axis.png
      alt="Axis Bank" 
      className="h-8 object-contain"
    />
    
  

  {/* ICICI Bank */}
  <div className="bg-white rounded shadow-sm  flex items-center gap-2 ">
    <img 
      src="/icici.svg.png"  // public/icici.png
      alt="ICICI Bank" 
      className="h-8 object-contain"
    />
    <div className="text-gray-800 text-sm font-medium">
      10% Instant Discount* 
      <span className="block text-xs text-gray-500">T&C Apply</span>
    </div>
  </div>
</div>
</div>
</div></div>

  <div className="w-full mt-6">
      <img
        src="adhu.svg.jpg"   // public/bigbillion.png
        alt="Big Billion Days"
        className="w-full rounded-lg shadow-md"
      />
    </div>

    {/* Top Deals Section */}
<div className="max-w-7xl mx-auto px-4 py-8">
  <h2 className="text-2xl font-bold mb-6">Top Deals</h2>

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
    {/* Product 1 */}
    <div className="bg-white rounded-lg shadow p-4">
      <img src="iphone.svg.jpg" alt="iPhone 15" className="h-40 mx-auto mb-3 object-contain" />
      <h3 className="font-semibold text-gray-800">iPhone 15</h3>
      <p className="text-gray-600 text-sm">128GB, Blue</p>
      <div className="mt-2 flex items-center space-x-2">
        <span className="text-xl font-bold">₹79,999</span>
        <span className="line-through text-gray-500 text-sm">₹89,999</span>
        <span className="text-green-600 text-sm font-medium">11% off</span>
      </div>
    </div>

    {/* Product 2 */}
    <div className="bg-white rounded-lg shadow p-4">
      <img src="sam.svg.jpg" alt="Samsung S24" className="h-40 mx-auto mb-3 object-contain" />
      <h3 className="font-semibold text-gray-800">Samsung Galaxy S24</h3>
      <p className="text-gray-600 text-sm">256GB, Black</p>
      <div className="mt-2 flex items-center space-x-2">
        <span className="text-xl font-bold">₹74,999</span>
        <span className="line-through text-gray-500 text-sm">₹84,999</span>
        <span className="text-green-600 text-sm font-medium">12% off</span>
      </div>
    </div>

    {/* Product 3 */}
    <div className="bg-white rounded-lg shadow p-4">
      <img src="mac.svg.jpg" alt="MacBook Air M2" className="h-40 mx-auto mb-3 object-contain" />
      <h3 className="font-semibold text-gray-800">MacBook Air M2</h3>
      <p className="text-gray-600 text-sm">13-inch, 8GB RAM</p>
      <div className="mt-2 flex items-center space-x-2">
        <span className="text-xl font-bold">₹1,14,900</span>
        <span className="line-through text-gray-500 text-sm">₹1,24,900</span>
        <span className="text-green-600 text-sm font-medium">8% off</span>
      </div>
    </div>

    {/* Product 4 */}
    <div className="bg-white rounded-lg shadow p-4">
      <img src="sony.svg.jpg" alt="Sony Headphones" className="h-40 mx-auto mb-3 object-contain" />
      <h3 className="font-semibold text-gray-800">Sony WH-1000XM5</h3>
      <p className="text-gray-600 text-sm">Wireless Headphones</p>
      <div className="mt-2 flex items-center space-x-2">
        <span className="text-xl font-bold">₹24,990</span>
        <span className="line-through text-gray-500 text-sm">₹29,990</span>
        <span className="text-green-600 text-sm font-medium">17% off</span>
      </div>
    </div>

    {/* Product 5 */}
    <div className="bg-white rounded-lg shadow p-4">
      <img src="watch.svg.jpg" alt="Smartwatch" className="h-40 mx-auto mb-3 object-contain" />
      <h3 className="font-semibold text-gray-800">Fire-Boltt Smartwatch</h3>
      <p className="text-gray-600 text-sm">1.78" AMOLED, Black</p>
      <div className="mt-2 flex items-center space-x-2">
        <span className="text-xl font-bold">₹2,499</span>
        <span className="line-through text-gray-500 text-sm">₹4,999</span>
        <span className="text-green-600 text-sm font-medium">50% off</span>
      </div>
    </div>

    {/* Product 6 */}
    <div className="bg-white rounded-lg shadow p-4">
      <img src="shoe.svg.jpg" alt="Nike Shoes" className="h-40 mx-auto mb-3 object-contain" />
      <h3 className="font-semibold text-gray-800">Nike Air Zoom</h3>
      <p className="text-gray-600 text-sm">Running Shoes</p>
      <div className="mt-2 flex items-center space-x-2">
        <span className="text-xl font-bold">₹6,999</span>
        <span className="line-through text-gray-500 text-sm">₹8,999</span>
        <span className="text-green-600 text-sm font-medium">22% off</span>
      </div>
    </div>
  </div>
</div>
{/* ⭐ Top Deals Section */}
<div className="max-w-7xl mx-auto px-4 py-8">
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
    {/* Product 1 */}
    <div className="bg-gradient-to-br from-purple-500 to-purple-700 text-white rounded-lg p-6 flex flex-col justify-between">
      <div>
        <p className="text-sm">Intel Core i3 13th Gen</p>
        <h3 className="text-lg font-bold">Samsung Galaxy Book4</h3>
        <p className="text-md font-semibold mt-2">From ₹33,990</p>
      </div>
      <img src="/samsung.png" alt="Samsung Galaxy Book4" className="h-32 mt-4 mx-auto" />
    </div>

    {/* Product 2 */}
    <div className="bg-gradient-to-br from-purple-500 to-purple-700 text-white rounded-lg p-6 flex flex-col justify-between">
      <div>
        <p className="text-sm">Sale on Sep 8 | 12PM</p>
        <h3 className="text-lg font-bold">moto buds BASS</h3>
        <p className="text-md font-semibold mt-2">Just ₹1,999</p>
      </div>
      <img src="/buds.png" alt="Moto Buds" className="h-32 mt-4 mx-auto" />
    </div>

    {/* Product 3 */}
    <div className="bg-gradient-to-br from-purple-500 to-purple-700 text-white rounded-lg p-6 flex flex-col justify-between">
      <div>
        <p className="text-sm">Smart TVs</p>
        <h3 className="text-lg font-bold">Price Drop Alert!</h3>
        <p className="text-md font-semibold mt-2">From ₹6,500*</p>
      </div>
      <img src="/tv.png" alt="Smart TV" className="h-32 mt-4 mx-auto" />
    </div>

    {/* Product 4 */}
    <div className="bg-gradient-to-br from-purple-500 to-purple-700 text-white rounded-lg p-6 flex flex-col justify-between">
      <div>
        <p className="text-sm">Nutrition Drinks</p>
        <h3 className="text-lg font-bold">Horlicks & more</h3>
        <p className="text-md font-semibold mt-2">Up to 65% Off</p>
      </div>
      <img src="/horlicks.png" alt="Horlicks" className="h-32 mt-4 mx-auto" />
    </div>

    {/* Product 5 */}
    <div className="bg-gradient-to-br from-purple-500 to-purple-700 text-white rounded-lg p-6 flex flex-col justify-between">
      <div>
        <p className="text-sm">Bedsheets, curtains & more</p>
        <h3 className="text-lg font-bold">Home & Living</h3>
        <p className="text-md font-semibold mt-2">From ₹169</p>
      </div>
      <img src="/bedsheet.png" alt="Home & Living" className="h-32 mt-4 mx-auto" />
    </div>

    {/* Product 6 */}
    <div className="bg-gradient-to-br from-purple-500 to-purple-700 text-white rounded-lg p-6 flex flex-col justify-between">
      <div>
        <p className="text-sm">Offers on footwear brands!</p>
        <h3 className="text-lg font-bold">Men's shoes, sandals...</h3>
        <p className="text-md font-semibold mt-2">Under ₹699</p>
      </div>
      <img src="/shoes.png" alt="Shoes" className="h-32 mt-4 mx-auto" />
    </div>
  </div>
</div>

{/* ✈️ Flight Offer Banner */}
<div className="relative max-w-7xl mx-auto px-4 pb-8">
  <div className="relative rounded-lg overflow-hidden">
    <img src="\flight.png" alt="Flight Offer" className="w-full h-64 object-cover" />
    <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center text-white">
      <h2 className="text-3xl font-bold">✈️ Flight Tickets</h2>
      <p className="text-lg mt-2">Starting from just ₹25,000</p>
    </div>
  </div>
</div>






          {/* Right side spacer */}
          <div className="flex-shrink-0 w-32"></div>
        

        {/* Background decorative elements */}
        <div className="absolute top-0 right-0 w-96 h-full bg-gradient-to-l from-pink-400/30 to-transparent"></div>
        <div className="absolute bottom-0 left-1/4 w-64 h-32 bg-white/10 rounded-full blur-3xl"></div>
      </div>
    </div>

    

    
  );
};

export default FlipkartHeader;
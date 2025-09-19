import React from 'react';

const Header = () => {
  return (
    <div className="bg-[#1a4a5c] text-white py-4 px-6">
      <div className="container mx-auto">
        <div className="flex items-center">
          {/* BriteCap Logo */}
          <div className="flex items-center space-x-3">
            {/* Compass/Star Icon */}
            <div className="relative w-8 h-8">
              <svg viewBox="0 0 32 32" className="w-8 h-8 fill-orange-400">
                <path d="M16 0l3.2 12.8L32 16l-12.8 3.2L16 32l-3.2-12.8L0 16l12.8-3.2L16 0z"/>
                <circle cx="16" cy="16" r="4" className="fill-[#1a4a5c]"/>
              </svg>
            </div>
            <div>
              <span className="text-xl font-bold tracking-wide">BRITECAP</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
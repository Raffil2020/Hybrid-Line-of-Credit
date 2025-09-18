import React from 'react';

const Header = () => {
  return (
    <div className="bg-[#1f4788] text-white py-4 px-6">
      <div className="container mx-auto">
        <div className="flex items-center">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="flex flex-col items-center justify-center">
              <div className="flex space-x-0.5">
                <div className="w-1.5 h-6 bg-white"></div>
                <div className="w-1.5 h-8 bg-white"></div>
                <div className="w-1.5 h-4 bg-white"></div>
                <div className="w-1.5 h-6 bg-white"></div>
              </div>
            </div>
            <div className="ml-2">
              <span className="text-xl font-bold">BBF</span>
              <div className="text-xs leading-tight">
                <div>Better</div>
                <div>Business</div>
                <div>Funding</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
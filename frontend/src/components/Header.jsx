import React from 'react';

const Header = () => {
  return (
    <div className="bg-[#00334f] text-white py-4 px-6">
      <div className="container mx-auto">
        <div className="flex items-center">
          {/* Actual Britecap Logo */}
          <div className="flex items-center space-x-3">
            <img 
              src="https://customer-assets.emergentagent.com/job_instant-lender/artifacts/2yjtv0zn_19.09.2025_09.09.15_REC.png" 
              alt="Britecap Logo" 
              className="h-8 w-auto object-contain"
              style={{
                filter: 'brightness(0) saturate(100%) invert(27%) sepia(95%) saturate(1352%) hue-rotate(184deg) brightness(91%) contrast(101%)'
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
import React from 'react';
import { Button } from './ui/button';

const QuoteResult = ({ quoteData }) => {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const handleApplyNow = () => {
    window.open('https://Apply.britecap.com', '_blank');
  };

  if (!quoteData) {
    return (
      <div className="bg-[#1a4a5c] rounded-lg p-8 flex items-center justify-center text-center text-white">
        <div>
          <h3 className="text-2xl font-bold mb-4">Get Your Quote</h3>
          <p className="text-lg opacity-90">
            Fast approval for your<br />
            Hybrid Line of Credit
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#1a4a5c] rounded-lg p-8 text-white">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold mb-6">Congratulations {quoteData.quote.name}!</h3>
        
        <div className="mb-6">
          <p className="text-lg mb-2 opacity-90">Estimated Hybrid Line of Credit Amount:</p>
          <div className="text-4xl font-bold text-[#e67e40] mb-4">
            {formatCurrency(quoteData.quote.creditLineAmount)}
          </div>
        </div>

        <Button
          onClick={handleApplyNow}
          className="bg-[#e67e40] hover:bg-[#d16d30] text-white font-bold px-8 py-3 text-lg mb-6 w-full transition-colors"
        >
          Apply Now
        </Button>
      </div>

      {/* Disclaimer */}
      <div className="border-t border-white/20 pt-4">
        <p className="text-xs leading-relaxed opacity-75 text-center">
          <strong>DISCLAIMER:</strong> The amount shown above is not a valid offer. Funding is not guaranteed. 
          To receive a credit decision and determine eligibility, a completed credit application must be 
          received and reviewed along with 4 months of business bank statements. The application and bank 
          statements will be reviewed by underwriting to determine eligibility. If underwriting determines 
          that your business is eligible for funding, a conditional offer will be provided to you.
        </p>
      </div>
    </div>
  );
};

export default QuoteResult;
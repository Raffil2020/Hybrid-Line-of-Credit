import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { useToast } from '../hooks/use-toast';

const QuoteForm = ({ onQuoteGenerated }) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    creditScore: '',
    yearsOwned: '',
    grossAnnualSales: '',
    endingBankBalance: ''
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Credit line calculation formula
  const calculateCreditLine = (formData) => {
    const creditScore = parseInt(formData.creditScore) || 0;
    const yearsOwned = parseInt(formData.yearsOwned) || 0;
    const grossSales = parseFloat(formData.grossAnnualSales.replace(/[$,]/g, '')) || 0;
    const bankBalance = parseFloat(formData.endingBankBalance.replace(/[$,]/g, '')) || 0;

    // Base calculation formula
    let creditLineAmount = 0;
    
    // Credit score factor (300-850 range)
    let creditScoreFactor = 0;
    if (creditScore >= 750) creditScoreFactor = 1.0;
    else if (creditScore >= 700) creditScoreFactor = 0.85;
    else if (creditScore >= 650) creditScoreFactor = 0.7;
    else if (creditScore >= 600) creditScoreFactor = 0.55;
    else if (creditScore >= 550) creditScoreFactor = 0.4;
    else creditScoreFactor = 0.25;

    // Years in business factor
    let yearsFactor = 0;
    if (yearsOwned >= 5) yearsFactor = 1.0;
    else if (yearsOwned >= 3) yearsFactor = 0.8;
    else if (yearsOwned >= 2) yearsFactor = 0.6;
    else if (yearsOwned >= 1) yearsFactor = 0.4;
    else yearsFactor = 0.2;

    // Revenue-based calculation (10-15% of annual sales)
    const revenueBasedCredit = grossSales * 0.12;

    // Bank balance factor (up to 50% of balance)
    const balanceBasedCredit = bankBalance * 0.5;

    // Calculate final amount
    creditLineAmount = (revenueBasedCredit + balanceBasedCredit) * creditScoreFactor * yearsFactor;

    // Set minimum and maximum limits
    creditLineAmount = Math.max(creditLineAmount, 10000); // Minimum $10,000
    creditLineAmount = Math.min(creditLineAmount, 500000); // Maximum $500,000

    return Math.round(creditLineAmount);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.creditScore || !formData.yearsOwned || !formData.grossAnnualSales || !formData.endingBankBalance) {
      toast({
        title: "Please fill in all fields",
        description: "All information is required for your quote estimate.",
        variant: "destructive",
      });
      return;
    }

    // Validate credit score range
    const creditScore = parseInt(formData.creditScore);
    if (creditScore < 300 || creditScore > 850) {
      toast({
        title: "Invalid Credit Score",
        description: "Please enter a credit score between 300 and 850.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const creditLineAmount = calculateCreditLine(formData);
      
      const quoteResult = {
        success: true,
        quote: {
          name: formData.name,
          creditLineAmount: creditLineAmount,
          formData: formData
        }
      };

      // Pass the result to parent component
      onQuoteGenerated(quoteResult);
      
      toast({
        title: "Quote Generated Successfully!",
        description: `Your estimated credit line amount has been calculated.`,
      });
      
    } catch (error) {
      toast({
        title: "Error",
        description: "Unable to generate quote. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold text-[#1a4a5c] text-center mb-8">QUICK QUOTE</h1>
        
        <div className="mb-6">
          <h2 className="text-xl text-[#1a4a5c] font-medium mb-2">Hi {formData.name || '[Your Name]'} -</h2>
          <p className="text-[#1a4a5c] text-sm">Please provide the following info to see your Hybrid Line of Credit estimate.</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            type="text"
            name="name"
            placeholder="Please enter your name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border-gray-300 focus:border-[#e67e40] focus:ring-[#e67e40]"
          />

          <Input
            type="number"
            name="creditScore"
            placeholder="Please enter credit score (300-850)"
            value={formData.creditScore}
            onChange={handleChange}
            className="w-full border-gray-300 focus:border-[#e67e40] focus:ring-[#e67e40]"
            min="300"
            max="850"
          />
          
          <Input
            type="number"
            name="yearsOwned"
            placeholder="How many years have you owned the business?"
            value={formData.yearsOwned}
            onChange={handleChange}
            className="w-full border-gray-300 focus:border-[#e67e40] focus:ring-[#e67e40]"
            min="0"
            max="50"
          />
          
          <Input
            type="text"
            name="grossAnnualSales"
            placeholder="What is your gross annual sales? (e.g., $500,000)"
            value={formData.grossAnnualSales}
            onChange={handleChange}
            className="w-full border-gray-300 focus:border-[#e67e40] focus:ring-[#e67e40]"
          />
          
          <Input
            type="text"
            name="endingBankBalance"
            placeholder="What is your ending bank balance? (e.g., $50,000)"
            value={formData.endingBankBalance}
            onChange={handleChange}
            className="w-full border-gray-300 focus:border-[#e67e40] focus:ring-[#e67e40]"
          />
          
          <Button 
            type="submit" 
            disabled={loading}
            className="bg-[#e67e40] hover:bg-[#d16d30] text-white font-medium px-6 py-2 mt-6 disabled:opacity-50 transition-colors"
          >
            {loading ? 'Calculating...' : 'Submit'}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default QuoteForm;
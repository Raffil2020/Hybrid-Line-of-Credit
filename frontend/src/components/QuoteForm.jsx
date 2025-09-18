import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { mockQuoteResponse } from '../mock';
import { useToast } from '../hooks/use-toast';

const QuoteForm = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    creditScore: '',
    yearsOwned: '',
    grossAnnualSales: '',
    endingBankBalance: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.creditScore || !formData.yearsOwned || !formData.grossAnnualSales || !formData.endingBankBalance) {
      toast({
        title: "Please fill in all fields",
        description: "All information is required for your quote estimate.",
        variant: "destructive",
      });
      return;
    }

    // Mock API call
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast({
        title: "Quote Generated Successfully!",
        description: `Based on your information, you may qualify for ${mockQuoteResponse.quote.creditLineAmount}`,
      });
      
      // Store quote in localStorage for demo purposes
      localStorage.setItem('quoteResult', JSON.stringify(mockQuoteResponse));
      
    } catch (error) {
      toast({
        title: "Error",
        description: "Unable to generate quote. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold text-[#1f4788] text-center mb-8">QUICK QUOTE</h1>
        
        <div className="mb-6">
          <h2 className="text-xl text-[#1f4788] font-medium mb-2">Hi None -</h2>
          <p className="text-[#1f4788] text-sm">Please provide the following info to see your Hybrid Line of Credit estimate.</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            type="text"
            name="creditScore"
            placeholder="Please enter credit score"
            value={formData.creditScore}
            onChange={handleChange}
            className="w-full"
          />
          
          <Input
            type="text"
            name="yearsOwned"
            placeholder="How many years have you owned the business?"
            value={formData.yearsOwned}
            onChange={handleChange}
            className="w-full"
          />
          
          <Input
            type="text"
            name="grossAnnualSales"
            placeholder="What is your gross annual sales?"
            value={formData.grossAnnualSales}
            onChange={handleChange}
            className="w-full"
          />
          
          <Input
            type="text"
            name="endingBankBalance"
            placeholder="What is your ending bank balance?"
            value={formData.endingBankBalance}
            onChange={handleChange}
            className="w-full"
          />
          
          <Button 
            type="submit" 
            className="bg-[#1f4788] hover:bg-[#1a3f7a] text-white font-medium px-6 py-2 mt-6"
          >
            Submit
          </Button>
        </form>
      </div>
    </div>
  );
};

export default QuoteForm;
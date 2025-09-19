import React, { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import QuoteForm from "./components/QuoteForm";
import QuoteResult from "./components/QuoteResult";
import ReviewsSection from "./components/ReviewsSection";
import { Toaster } from "./components/ui/toaster";

function App() {
  const [quoteResult, setQuoteResult] = useState(null);

  const handleQuoteGenerated = (result) => {
    setQuoteResult(result);
  };

  return (
    <div className="App min-h-screen bg-gray-100">
      <Header />
      
      {/* Main Content */}
      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 min-h-[500px]">
          {/* Left Side - Form */}
          <div className="bg-white rounded-lg p-8 shadow-sm">
            <QuoteForm onQuoteGenerated={handleQuoteGenerated} />
          </div>
          
          {/* Right Side - Quote Result or Default */}
          <QuoteResult quoteData={quoteResult} />
        </div>
      </div>
      
      {/* Reviews Section */}
      <ReviewsSection />
      
      <Toaster />
    </div>
  );
}

export default App;
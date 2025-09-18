import React from "react";
import "./App.css";
import Header from "./components/Header";
import QuoteForm from "./components/QuoteForm";
import ReviewsSection from "./components/ReviewsSection";
import { Toaster } from "./components/ui/toaster";

function App() {
  return (
    <div className="App min-h-screen bg-gray-100">
      <Header />
      
      {/* Main Content */}
      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 min-h-[500px]">
          {/* Left Side - Form */}
          <div className="bg-white rounded-lg p-8 shadow-sm">
            <QuoteForm />
          </div>
          
          {/* Right Side - Blue Placeholder Area */}
          <div className="bg-[#1f4788] rounded-lg p-8 flex items-center justify-center">
            <div className="text-center text-white">
              <h3 className="text-2xl font-bold mb-4">Get Your Quote</h3>
              <p className="text-lg opacity-90">
                Fast approval for your<br />
                Hybrid Line of Credit
              </p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Reviews Section */}
      <ReviewsSection />
      
      <Toaster />
    </div>
  );
}

export default App;
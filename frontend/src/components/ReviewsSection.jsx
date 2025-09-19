import React, { useState, useEffect } from 'react';
import { Star, CheckCircle } from 'lucide-react';
import { mockReviews, mockStats } from '../mock';

const ReviewsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  // Auto-slide functionality - moves from right to left
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => {
        return prevIndex >= mockReviews.length - 3 ? 0 : prevIndex + 1;
      });
    }, 4000); // Change every 4 seconds

    return () => clearInterval(interval);
  }, []);

  // Get 3 visible reviews
  const getVisibleReviews = () => {
    const reviews = [];
    for (let i = 0; i < 3; i++) {
      const index = (currentIndex + i) % mockReviews.length;
      reviews.push(mockReviews[index]);
    }
    return reviews;
  };

  const visibleReviews = getVisibleReviews();

  const StarRating = ({ rating }) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    return (
      <div className="flex space-x-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < fullStars 
                ? 'fill-[#04da8d] text-[#04da8d]' 
                : i === fullStars && hasHalfStar
                ? 'fill-[#04da8d] text-[#04da8d] opacity-50'
                : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="bg-gray-50 py-12 px-6">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row items-start justify-between gap-8">
          {/* Rating Summary */}
          <div className="flex-shrink-0 text-center">
            <h3 className="text-2xl font-bold text-[#00334f] mb-2">{mockStats.ratingText}</h3>
            <StarRating rating={mockStats.averageRating} />
            <p className="text-sm text-gray-600 mt-2">
              Based on <span className="font-medium underline cursor-pointer text-[#00334f]">{mockStats.totalReviews} reviews</span>
            </p>
            <div className="flex items-center justify-center mt-2">
              <svg width="80" height="20" viewBox="0 0 80 20" className="fill-[#00b67a]">
                <path d="M78.4 6.3c.9.9.9 2.4 0 3.3l-6.2 6.2c-.9.9-2.4.9-3.3 0L62.7 9.6l-6.2 6.2c-.9.9-2.4.9-3.3 0-.9-.9-.9-2.4 0-3.3l6.2-6.2-6.2-6.2c-.9-.9-.9-2.4 0-3.3.9-.9 2.4-.9 3.3 0L62.7.2l6.2 6.2c.9.8 2.4.8 3.3-.1z"/>
                <text x="2" y="15" fontSize="12" className="fill-[#00b67a] font-bold">Trustpilot</text>
              </svg>
            </div>
          </div>

          {/* Sliding Reviews Carousel */}
          <div className="flex-1 relative overflow-hidden">
            <div 
              className="flex gap-4 transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(0)` }}
            >
              {visibleReviews.map((review, index) => (
                <div 
                  key={`${review.id}-${currentIndex}-${index}`} 
                  className="flex-1 min-w-0 bg-white rounded-lg p-4 shadow-sm border-l-4 border-[#e7803e] animate-slideIn"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex items-center justify-center w-10 h-10 bg-[#00334f] text-white rounded-full font-medium text-sm">
                      {review.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-medium text-[#00334f] truncate">{review.name}</h4>
                        {review.verified && (
                          <CheckCircle className="w-4 h-4 text-green-500" />
                        )}
                      </div>
                      <p className="text-xs text-gray-500 mb-2">{review.date}</p>
                      <StarRating rating={review.rating} />
                      <div className="flex items-center gap-1 mt-1 mb-2">
                        <span className="text-xs text-gray-500">Verified review from Trustpilot</span>
                      </div>
                      <p className="text-sm text-gray-700 leading-relaxed">{review.text}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Sliding indicators */}
            <div className="flex justify-center gap-2 mt-4">
              {Array.from({ length: Math.ceil(mockReviews.length / 3) }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index * 3)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    Math.floor(currentIndex / 3) === index 
                      ? 'bg-[#e7803e]' 
                      : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
        
        <div className="text-center mt-6">
          <p className="text-sm text-gray-500 flex items-center justify-center gap-2">
            <span>Showing reviews from</span>
            <svg width="60" height="15" viewBox="0 0 60 15" className="fill-[#00b67a]">
              <path d="M7.5 0L9.7 4.6H15L10.7 7.5L12.9 12.1L7.5 9.2L2.1 12.1L4.3 7.5L0 4.6H5.3L7.5 0Z"/>
              <text x="18" y="11" fontSize="8" className="fill-[#00b67a] font-bold">Trustpilot</text>
            </svg>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ReviewsSection;
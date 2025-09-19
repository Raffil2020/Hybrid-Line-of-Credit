import React from 'react';
import { Star, ChevronRight, ChevronLeft } from 'lucide-react';
import { mockReviews, mockStats } from '../mock';

const ReviewsSection = () => {
  const [currentReviewIndex, setCurrentReviewIndex] = React.useState(0);
  
  const visibleReviews = mockReviews.slice(currentReviewIndex, currentReviewIndex + 3);
  
  const nextReviews = () => {
    if (currentReviewIndex + 3 < mockReviews.length) {
      setCurrentReviewIndex(currentReviewIndex + 1);
    }
  };
  
  const prevReviews = () => {
    if (currentReviewIndex > 0) {
      setCurrentReviewIndex(currentReviewIndex - 1);
    }
  };

  const StarRating = ({ rating }) => (
    <div className="flex space-x-1">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${i < rating ? 'fill-[#e67e40] text-[#e67e40]' : 'text-gray-300'}`}
        />
      ))}
    </div>
  );

  return (
    <div className="bg-gray-50 py-12 px-6">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row items-start justify-between gap-8">
          {/* Rating Summary */}
          <div className="flex-shrink-0 text-center">
            <h3 className="text-2xl font-bold text-[#1a4a5c] mb-2">{mockStats.ratingText}</h3>
            <StarRating rating={mockStats.averageRating} />
            <p className="text-sm text-gray-600 mt-2">
              Based on <span className="font-medium underline cursor-pointer text-[#1a4a5c]">{mockStats.totalReviews} reviews</span>
            </p>
            <div className="flex items-center justify-center mt-2">
              <img 
                src="https://cdn.trustindex.io/assets/platform/Google/logo.svg" 
                alt="Google" 
                className="h-6"
              />
            </div>
          </div>

          {/* Reviews Carousel */}
          <div className="flex-1 relative">
            <div className="flex gap-4 overflow-hidden">
              {visibleReviews.map((review) => (
                <div key={review.id} className="flex-1 min-w-0 bg-white rounded-lg p-4 shadow-sm border-l-4 border-[#e67e40]">
                  <div className="flex items-start gap-3">
                    <div className="flex items-center justify-center w-10 h-10 bg-[#1a4a5c] text-white rounded-full font-medium">
                      {review.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-medium text-[#1a4a5c] truncate">{review.name}</h4>
                        <img 
                          src="https://cdn.trustindex.io/assets/platform/Google/icon.svg" 
                          alt="Google" 
                          className="w-4 h-4"
                        />
                      </div>
                      <p className="text-xs text-gray-500 mb-2">{review.date}</p>
                      <StarRating rating={review.rating} />
                      <div className="flex items-center gap-1 mt-1 mb-2">
                        <span className="text-xs text-gray-500">Trustindex verifies that the original source of the review is Google.</span>
                      </div>
                      <p className="text-sm text-gray-700 line-clamp-3">{review.text}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Navigation Arrows */}
            {mockReviews.length > 3 && (
              <div className="flex justify-end gap-2 mt-4">
                <button
                  onClick={prevReviews}
                  disabled={currentReviewIndex === 0}
                  className="p-2 rounded-full border border-[#1a4a5c] text-[#1a4a5c] hover:bg-[#1a4a5c] hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={nextReviews}
                  disabled={currentReviewIndex + 3 >= mockReviews.length}
                  className="p-2 rounded-full border border-[#1a4a5c] text-[#1a4a5c] hover:bg-[#1a4a5c] hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
        
        <div className="text-center mt-6">
          <p className="text-sm text-gray-500">Showing only 5 star reviews</p>
        </div>
      </div>
    </div>
  );
};

export default ReviewsSection;
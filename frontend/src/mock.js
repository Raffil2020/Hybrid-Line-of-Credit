// Mock data for Hybrid Line of Credit Quote App

export const mockReviews = [
  {
    id: 1,
    name: "Chris Toomes",
    date: "16 September 2025",
    rating: 5,
    text: "Thompson did a great job. Easy!",
    avatar: "C",
    platform: "Google"
  },
  {
    id: 2,
    name: "Adam Marcus", 
    date: "8 September 2025",
    rating: 5,
    text: "Thompson is the man!!! Professional, caring, hardworking and just really has your best interest in heart. If you're looking to get creative with funding your company for growth or other reason, give him a call for sure.",
    avatar: "A",
    platform: "Google"
  },
  {
    id: 3,
    name: "Edge Life",
    date: "28 August 2025", 
    rating: 5,
    text: "Great experience!!! Brian is very professional and knowledgeable. Highly recommended.",
    avatar: "E",
    platform: "Google"
  },
  {
    id: 4,
    name: "Mariano Sanchez",
    date: "21 August 2025",
    rating: 5,
    text: "Very professional easy to work with and very knowledgeable",
    avatar: "M", 
    platform: "Google"
  },
  {
    id: 5,
    name: "1396 inc",
    date: "4 August 2025",
    rating: 5,
    text: "Thompson Teague did a great job in bringing our deal together. He has great communication excellent follow through and most importantly he had a very positive get it done attitude. It actually took us a few months before we reached the deal but he did circle back as promised and we were able to get something done. We highly recommend Thompson Teague.",
    avatar: "1",
    platform: "Google"
  }
];

export const mockStats = {
  totalReviews: 170,
  averageRating: 5.0,
  ratingText: "EXCELLENT"
};

export const mockFormData = {
  creditScore: "",
  yearsOwned: "",
  grossAnnualSales: "",
  endingBankBalance: ""
};

// Mock API response for form submission
export const mockQuoteResponse = {
  success: true,
  quote: {
    creditLineAmount: "$50,000 - $150,000",
    interestRate: "8.5% - 12.5%",
    monthlyPayment: "$450 - $1,250",
    approvalProbability: "High",
    nextSteps: "Pre-approval in 24 hours"
  }
};
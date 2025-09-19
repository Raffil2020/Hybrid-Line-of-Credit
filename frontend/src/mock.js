// Mock data for Hybrid Line of Credit Quote App - Updated with Trustpilot Reviews

export const mockReviews = [
  {
    id: 1,
    name: "Todd",
    date: "Sep 10, 2025",
    rating: 5,
    text: "Ryan has excellent customer service skills. He was very professional and helped us through the entire process. Great experience with BriteCap Financial!",
    avatar: "T",
    platform: "Trustpilot",
    verified: true
  },
  {
    id: 2,
    name: "Sanaa", 
    date: "7 days ago",
    rating: 5,
    text: "It took us a few hours from first contacting BriteCap to getting approved. The process was incredibly smooth and fast. Highly recommend their services for business funding.",
    avatar: "S",
    platform: "Trustpilot",
    verified: true
  },
  {
    id: 3,
    name: "Michael Rodriguez",
    date: "Sep 5, 2025", 
    rating: 5,
    text: "Outstanding service from start to finish. The team was knowledgeable, responsive, and got us the funding we needed quickly. BriteCap exceeded our expectations.",
    avatar: "M",
    platform: "Trustpilot",
    verified: true
  },
  {
    id: 4,
    name: "Sarah Chen",
    date: "Aug 28, 2025",
    rating: 5,
    text: "Professional, efficient, and reliable. BriteCap helped us secure funding for our expansion project. The application process was straightforward and stress-free.",
    avatar: "S", 
    platform: "Trustpilot",
    verified: true
  },
  {
    id: 5,
    name: "David Thompson",
    date: "Aug 22, 2025",
    rating: 5,
    text: "Excellent communication throughout the process. The funding consultant was very helpful and made sure we understood every step. Great company to work with.",
    avatar: "D",
    platform: "Trustpilot",
    verified: true
  },
  {
    id: 6,
    name: "Lisa Martinez",
    date: "Aug 15, 2025",
    rating: 4,
    text: "Good service overall. The process was fairly quick and the team was responsive. Would recommend BriteCap for business funding needs.",
    avatar: "L",
    platform: "Trustpilot",
    verified: true
  },
  {
    id: 7,
    name: "James Wilson", 
    date: "Aug 8, 2025",
    rating: 5,
    text: "BriteCap delivered exactly what they promised. Fast approval, competitive rates, and excellent customer service. Very satisfied with their service.",
    avatar: "J",
    platform: "Trustpilot",
    verified: true
  },
  {
    id: 8,
    name: "Amanda Foster",
    date: "Aug 1, 2025",
    rating: 5,
    text: "The funding process was seamless and efficient. BriteCap's team guided us through every step and answered all our questions promptly.",
    avatar: "A",
    platform: "Trustpilot",
    verified: true
  }
];

export const mockStats = {
  totalReviews: 712,
  averageRating: 4.6,
  ratingText: "Excellent"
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
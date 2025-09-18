# Hybrid Line of Credit Quick Quote App - API Contracts

## Overview
This document outlines the API contracts, data flow, and integration plan for transforming the frontend-only Hybrid Line of Credit Quick Quote app into a full-stack application.

## A. API Contracts

### 1. POST /api/quotes
**Purpose**: Submit quote request and generate loan estimate
**Request Body**:
```json
{
  "creditScore": "750",
  "yearsOwned": "5", 
  "grossAnnualSales": "$500,000",
  "endingBankBalance": "$50,000"
}
```

**Response**:
```json
{
  "success": true,
  "quoteId": "quote_123456789",
  "quote": {
    "creditLineAmount": "$50,000 - $150,000",
    "interestRate": "8.5% - 12.5%",
    "monthlyPayment": "$450 - $1,250", 
    "approvalProbability": "High",
    "nextSteps": "Pre-approval in 24 hours"
  },
  "createdAt": "2025-07-18T10:30:00Z"
}
```

### 2. GET /api/quotes/{quoteId}
**Purpose**: Retrieve existing quote by ID
**Response**: Same as POST /api/quotes response

### 3. GET /api/reviews
**Purpose**: Fetch customer reviews for display
**Response**:
```json
{
  "reviews": [...],
  "stats": {
    "totalReviews": 170,
    "averageRating": 5.0,
    "ratingText": "EXCELLENT"
  }
}
```

## B. Mocked Data in mock.js to Replace

### Current Mock Data:
- `mockReviews`: Static review data (5 reviews)
- `mockStats`: Review statistics
- `mockQuoteResponse`: Hardcoded quote response

### Backend Integration:
- Reviews will be fetched from `/api/reviews` endpoint
- Quote submission will call `/api/quotes` endpoint
- Form data will be validated and processed server-side

## C. Backend Implementation Plan

### 1. Database Models
```python
class Quote:
    - id: ObjectId
    - credit_score: str
    - years_owned: str  
    - gross_annual_sales: str
    - ending_bank_balance: str
    - quote_result: dict (contains creditLineAmount, interestRate, etc.)
    - created_at: datetime

class Review:
    - id: ObjectId
    - name: str
    - date: str
    - rating: int
    - text: str
    - avatar: str
    - platform: str
    - created_at: datetime
```

### 2. Quote Calculation Logic
- Credit score-based risk assessment
- Business age factor calculation
- Revenue-to-credit ratio analysis
- Cash flow evaluation
- Dynamic interest rate and credit limit determination

### 3. API Endpoints to Implement
- Quote submission with business logic
- Quote retrieval by ID
- Reviews management
- Input validation and sanitization
- Error handling for edge cases

## D. Frontend & Backend Integration

### 1. Remove Mock Dependencies
- Remove mock.js imports from components
- Replace localStorage quote storage with API calls
- Update QuoteForm.jsx to call actual endpoints
- Update ReviewsSection.jsx to fetch real reviews

### 2. API Integration Points
- `QuoteForm.jsx`: Replace mock API call with axios POST to `/api/quotes`
- `ReviewsSection.jsx`: Replace mockReviews with API call to `/api/reviews`
- Add proper error handling and loading states
- Implement quote result display/storage

### 3. Enhanced UX Features
- Loading spinners during API calls
- Proper error messages for API failures
- Quote result persistence and retrieval
- Form validation feedback

## E. Technical Implementation Notes

### Backend Dependencies Required:
- MongoDB models for Quote and Review
- Input validation (pydantic models)
- Business logic for quote calculations
- CORS configuration for frontend requests

### Frontend Updates Required:
- Replace mock data imports
- Add API service layer
- Enhanced error handling
- Loading state management
- Toast notifications for API responses

This contract ensures seamless transition from mock data to full backend functionality while maintaining the existing UI/UX design.
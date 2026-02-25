# AI Real Estate Investment Analyzer

An AI-powered real estate investment analysis tool that evaluates properties based on ROI, rental yield, appreciation forecasting, and risk evaluation.

## Features

1. **ROI Projection** - Cash-on-cash return, cap rate, gross/net rental yield, 5/10-year ROI
2. **Risk Assessment** - Risk score, factors, and mitigation strategies
3. **Market Trend Analysis** - Location growth potential, price-to-rent ratio
4. **Cash Flow Analysis** - Monthly/annual cash flow, break-even occupancy
5. **Exit Strategy** - Optimal hold period, estimated future sale prices
6. **Investment Recommendation** - Score (0-100), verdict (Strong Buy/Buy/Hold/Pass)
7. **AI-Enhanced Insights** - OpenAI-powered additional analysis

## Prerequisites

- Node.js 18+
- npm or yarn

## Setup

### 1. Backend Setup

```
bash
cd backend
npm install
```

### 2. Configure OpenAI API Key (Optional - for AI features)

Create a `.env` file in the backend directory:

```
bash
cp .env.example .env
```

Edit `.env` and add your OpenAI API key:

```
OPENAI_API_KEY=sk-your-api-key-here
```

Get your API key from: https://platform.openai.com/api-keys

**Note:** Without an API key, the app uses algorithmic fallback for analysis.

### 3. Frontend Setup

```
bash
cd frontend
npm install
```

## Running the Application

### Start Backend (Terminal 1)

```
bash
cd backend
npm run start:dev
```

The backend will run on http://localhost:3001

### Start Frontend (Terminal 2)

```
bash
cd frontend
npm run dev
```

The frontend will run on http://localhost:5173

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| OPENAI_API_KEY | OpenAI API key for AI insights | (not set) |
| PORT | Server port | 3001 |

## API Endpoints

- `POST /real-estate/analyze` - Analyze a property

## Example Request

```
json
{
  "propertyName": "Downtown Condo",
  "propertyType": "condo",
  "location": "Austin, TX",
  "purchasePrice": 350000,
  "monthlyRent": 2200,
  "downPayment": 70000,
  "interestRate": 6.5,
  "loanTermYears": 30,
  "closingCosts": 7000,
  "propertyTaxes": 4200,
  "insurance": 1200,
  "maintenance": 1500,
  "propertyManagement": 8,
  "hoaFees": 250,
  "utilities": 150,
  "vacancyRate": 5,
  "appreciationRate": 3
}
```

## Tech Stack

- **Backend:** NestJS, OpenAI
- **Frontend:** React, Vite, Tailwind CSS

export interface PropertyData {
  propertyName: string;
  propertyType: string;
  location: string;
  purchasePrice: number;
  monthlyRent: number;
  downPayment: number;
  interestRate: number;
  loanTermYears: number;
  closingCosts: number;
  propertyTaxes: number;
  insurance: number;
  maintenance: number;
  propertyManagement: number;
  hoaFees: number;
  utilities: number;
  vacancyRate: number;
  appreciationRate: number;
}

export interface ROIProjection {
  cashOnCashReturn: number;
  capRate: number;
  grossRentalYield: number;
  netRentalYield: number;
  totalROI5Year: number;
  totalROI10Year: number;
}

export interface RiskAssessment {
  riskScore: number;
  riskLevel: 'Low' | 'Moderate' | 'High';
  riskFactors: string[];
  mitigationStrategies: string[];
}

export interface MarketTrendAnalysis {
  locationGrowth: 'Growing' | 'Stable' | 'Declining';
  marketOutlook: string;
  comparableRent: number;
  priceToRentRatio: number;
}

export interface CashFlowAnalysis {
  grossMonthlyIncome: number;
  netOperatingIncome: number;
  monthlyMortgage: number;
  monthlyCashFlow: number;
  annualCashFlow: number;
  breakEvenOccupancy: number;
}

export interface ExitStrategy {
  recommendedStrategy: string;
  optimalHoldPeriod: number;
  estimatedSalePrice5Year: number;
  estimatedSalePrice10Year: number;
  taxImplications: string;
}

export interface Recommendation {
  score: number;
  verdict: 'Strong Buy' | 'Buy' | 'Hold' | 'Pass';
  summary: string;
  keyStrengths: string[];
  keyConcerns: string[];
}

export interface AnalysisResult {
  roiProjection: ROIProjection;
  riskAssessment: RiskAssessment;
  marketTrendAnalysis: MarketTrendAnalysis;
  cashFlowAnalysis: CashFlowAnalysis;
  exitStrategy: ExitStrategy;
  recommendation: Recommendation;
}

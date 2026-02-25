import { IsString, IsNumber, IsOptional, Min, Max } from 'class-validator';

export class PropertyDataDto {
  @IsString()
  propertyName: string;

  @IsString()
  propertyType: string; // 'single-family', 'multi-family', 'condo', 'townhouse', 'apartment'

  @IsString()
  location: string;

  @IsNumber()
  @Min(0)
  purchasePrice: number;

  @IsNumber()
  @Min(0)
  downPayment: number;

  @IsNumber()
  @Min(0)
  closingCosts: number;

  @IsNumber()
  @Min(0)
  @Max(100)
  interestRate: number;

  @IsNumber()
  @Min(1)
  loanTermYears: number;

  @IsNumber()
  @Min(0)
  monthlyRent: number;

  @IsNumber()
  @Min(0)
  propertyTaxes: number; // annual

  @IsNumber()
  @Min(0)
  insurance: number; // annual

  @IsNumber()
  @Min(0)
  maintenance: number; // annual

  @IsNumber()
  @Min(0)
  propertyManagement: number; // annual (percentage of rent)

  @IsNumber()
  @Min(0)
  hoaFees: number; // monthly

  @IsNumber()
  @Min(0)
  vacancyRate: number; // percentage

  @IsNumber()
  @Min(0)
  utilities: number; // monthly (if included)

  @IsNumber()
  @Min(0)
  @Max(100)
  appreciationRate: number; // expected annual appreciation

  @IsOptional()
  @IsNumber()
  @Min(0)
  currentValue?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  squareFootage?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  yearBuilt?: number;

  @IsOptional()
  @IsNumber()
  bedrooms?: number;

  @IsOptional()
  @IsNumber()
  bathrooms?: number;
}

export class InvestmentAnalysisDto {
  propertyData: PropertyDataDto;
  
  // Calculated analysis results
  roiProjection: {
    cashOnCashReturn: number;
    capRate: number;
    grossRentalYield: number;
    netRentalYield: number;
    totalROI5Year: number;
    totalROI10Year: number;
  };
  
  riskAssessment: {
    riskScore: number;
    riskLevel: 'Low' | 'Moderate' | 'High';
    riskFactors: string[];
    mitigationStrategies: string[];
  };
  
  marketTrendAnalysis: {
    locationGrowth: 'Growing' | 'Stable' | 'Declining';
    marketOutlook: string;
    comparableRent: number;
    priceToRentRatio: number;
  };
  
  cashFlowAnalysis: {
    grossMonthlyIncome: number;
    netOperatingIncome: number;
    monthlyMortgage: number;
    monthlyCashFlow: number;
    annualCashFlow: number;
    breakEvenOccupancy: number;
  };
  
  exitStrategy: {
    recommendedStrategy: string;
    optimalHoldPeriod: number;
    estimatedSalePrice5Year: number;
    estimatedSalePrice10Year: number;
    taxImplications: string;
  };
  
  recommendation: {
    score: number;
    verdict: 'Strong Buy' | 'Buy' | 'Hold' | 'Pass';
    summary: string;
    keyStrengths: string[];
    keyConcerns: string[];
  };
}

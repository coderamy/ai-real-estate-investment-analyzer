import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PropertyDataDto } from './dto/property.dto';
import { AiService } from '../ai/ai.service';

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

@Injectable()
export class RealEstateService {
  private readonly logger = new Logger(RealEstateService.name);

  constructor(
    private aiService: AiService,
    private configService: ConfigService,
  ) {}

  async analyzeProperty(data: PropertyDataDto): Promise<{
    roiProjection: ROIProjection;
    riskAssessment: RiskAssessment;
    marketTrendAnalysis: MarketTrendAnalysis;
    cashFlowAnalysis: CashFlowAnalysis;
    exitStrategy: ExitStrategy;
    recommendation: Recommendation;
  }> {
    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 500));

    // Calculate all the metrics
    const cashFlowAnalysis = this.calculateCashFlow(data);
    const roiProjection = this.calculateROI(data, cashFlowAnalysis);
    const riskAssessment = this.assessRisk(data, cashFlowAnalysis);
    const marketTrendAnalysis = this.analyzeMarket(data);
    const exitStrategy = this.calculateExitStrategy(data);
    const recommendation = this.generateRecommendation(
      data,
      roiProjection,
      riskAssessment,
      marketTrendAnalysis,
      cashFlowAnalysis,
    );

    // If AI is configured, get AI-enhanced insights
    if (this.aiService.isAiConfigured()) {
      try {
        const aiInsights = await this.aiService.generateRealEstateInsights({
          propertyName: data.propertyName,
          propertyType: data.propertyType,
          location: data.location,
          purchasePrice: data.purchasePrice,
          monthlyRent: data.monthlyRent,
          downPayment: data.downPayment,
          interestRate: data.interestRate,
          cashOnCashReturn: roiProjection.cashOnCashReturn,
          capRate: roiProjection.capRate,
          monthlyCashFlow: cashFlowAnalysis.monthlyCashFlow,
          riskLevel: riskAssessment.riskLevel,
        });

        // Merge AI insights with recommendations
        recommendation.keyStrengths = [...recommendation.keyStrengths, ...aiInsights.additionalStrengths].slice(0, 5);
        recommendation.keyConcerns = [...recommendation.keyConcerns, ...aiInsights.additionalConcerns].slice(0, 5);
      } catch (error) {
        this.logger.error('AI insights error:', error);
      }
    }

    return {
      roiProjection,
      riskAssessment,
      marketTrendAnalysis,
      cashFlowAnalysis,
      exitStrategy,
      recommendation,
    };
  }

  private calculateCashFlow(data: PropertyDataDto): CashFlowAnalysis {
    // Calculate loan amount
    const loanAmount = data.purchasePrice - data.downPayment;
    
    // Monthly mortgage payment (P&I)
    const monthlyRate = data.interestRate / 100 / 12;
    const numberOfPayments = data.loanTermYears * 12;
    const monthlyMortgage = loanAmount * 
      (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) / 
      (Math.pow(1 + monthlyRate, numberOfPayments) - 1);

    // Gross monthly income
    const grossMonthlyIncome = data.monthlyRent;

    // Vacancy loss
    const vacancyLoss = data.monthlyRent * (data.vacancyRate / 100);

    // Operating expenses (monthly)
    const monthlyPropertyTax = data.propertyTaxes / 12;
    const monthlyInsurance = data.insurance / 12;
    const monthlyMaintenance = data.maintenance / 12;
    const monthlyPropertyManagement = data.monthlyRent * (data.propertyManagement / 100);
    const monthlyHOA = data.hoaFees;
    const monthlyUtilities = data.utilities;

    const totalOperatingExpenses = 
      monthlyPropertyTax + 
      monthlyInsurance + 
      monthlyMaintenance + 
      monthlyPropertyManagement + 
      monthlyHOA + 
      monthlyUtilities;

    // Net Operating Income (NOI)
    const netOperatingIncome = grossMonthlyIncome - vacancyLoss - totalOperatingExpenses;

    // Monthly cash flow
    const monthlyCashFlow = netOperatingIncome - monthlyMortgage;

    // Annual cash flow
    const annualCashFlow = monthlyCashFlow * 12;

    // Break-even occupancy (what occupancy rate covers all expenses)
    const totalMonthlyExpenses = monthlyMortgage + totalOperatingExpenses;
    const breakEvenOccupancy = (totalMonthlyExpenses / data.monthlyRent) * 100;

    return {
      grossMonthlyIncome,
      netOperatingIncome,
      monthlyMortgage,
      monthlyCashFlow,
      annualCashFlow,
      breakEvenOccupancy: Math.min(100, breakEvenOccupancy),
    };
  }

  private calculateROI(data: PropertyDataDto, cashFlow: CashFlowAnalysis): ROIProjection {
    // Total cash invested
    const totalCashInvested = data.downPayment + data.closingCosts;

    // Cash on Cash Return (annual)
    const cashOnCashReturn = (cashFlow.annualCashFlow / totalCashInvested) * 100;

    // Cap Rate (NOI / Purchase Price)
    const annualNOI = cashFlow.netOperatingIncome * 12;
    const capRate = (annualNOI / data.purchasePrice) * 100;

    // Gross Rental Yield (Annual Rent / Purchase Price)
    const grossRentalYield = ((data.monthlyRent * 12) / data.purchasePrice) * 100;

    // Net Rental Yield (NOI / Purchase Price)
    const netRentalYield = (annualNOI / data.purchasePrice) * 100;

    // 5-Year and 10-Year ROI projections
    const totalROI5Year = this.calculateTotalROI(data, cashFlow, 5);
    const totalROI10Year = this.calculateTotalROI(data, cashFlow, 10);

    return {
      cashOnCashReturn: Math.round(cashOnCashReturn * 100) / 100,
      capRate: Math.round(capRate * 100) / 100,
      grossRentalYield: Math.round(grossRentalYield * 100) / 100,
      netRentalYield: Math.round(netRentalYield * 100) / 100,
      totalROI5Year: Math.round(totalROI5Year * 100) / 100,
      totalROI10Year: Math.round(totalROI10Year * 100) / 100,
    };
  }

  private calculateTotalROI(data: PropertyDataDto, cashFlow: CashFlowAnalysis, years: number): number {
    const totalCashInvested = data.downPayment + data.closingCosts;
    
    // Cumulative cash flow over the period
    const cumulativeCashFlow = cashFlow.annualCashFlow * years;
    
    // Property appreciation
    const futureValue = data.purchasePrice * Math.pow(1 + data.appreciationRate / 100, years);
    const appreciation = futureValue - data.purchasePrice;
    
    // Remaining loan balance (simplified - assumes interest-only for estimation)
    const loanAmount = data.purchasePrice - data.downPayment;
    const monthlyRate = data.interestRate / 100 / 12;
    const numberOfPayments = data.loanTermYears * 12;
    const monthlyMortgage = loanAmount * 
      (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) / 
      (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
    
    // Simplified principal paydown estimate
    const annualPrincipal = (monthlyMortgage * 12) - (loanAmount * data.interestRate / 100);
    const totalPrincipalPaid = annualPrincipal * years;
    
    // Total return = Cash flow + Appreciation + Principal paydown
    const totalReturn = cumulativeCashFlow + appreciation + totalPrincipalPaid;
    
    // ROI = Total Return / Initial Investment
    return (totalReturn / totalCashInvested) * 100;
  }

  private assessRisk(data: PropertyDataDto, cashFlow: CashFlowAnalysis): RiskAssessment {
    const riskFactors: string[] = [];
    const mitigationStrategies: string[] = [];
    let riskScore = 0;

    // Cash flow risk
    if (cashFlow.monthlyCashFlow < 0) {
      riskFactors.push('Negative cash flow - property operates at a loss');
      mitigationStrategies.push('Consider reducing purchase price or increasing rent');
      riskScore += 30;
    } else if (cashFlow.monthlyCashFlow < 200) {
      riskFactors.push('Low cash flow - limited buffer for expenses');
      mitigationStrategies.push('Build larger reserve fund for unexpected repairs');
      riskScore += 15;
    }

    // Vacancy risk
    if (data.vacancyRate > 10) {
      riskFactors.push('High vacancy rate assumption');
      mitigationStrategies.push('Budget for potential longer vacancy periods');
      riskScore += 10;
    }

    // Loan risk (high LTV)
    const ltv = ((data.purchasePrice - data.downPayment) / data.purchasePrice) * 100;
    if (ltv > 80) {
      riskFactors.push('High loan-to-value ratio (LTV > 80%)');
      mitigationStrategies.push('Consider PMI costs and higher down payment');
      riskScore += 15;
    }

    // Interest rate risk
    if (data.interestRate > 8) {
      riskFactors.push('High interest rate environment');
      mitigationStrategies.push('Consider refinancing when rates drop');
      riskScore += 10;
    }

    // Property type risk
    if (data.propertyType === 'multi-family' || data.propertyType === 'apartment') {
      riskFactors.push('Multi-unit properties have higher management complexity');
      mitigationStrategies.push('Hire professional property management');
      riskScore += 10;
    }

    // Location risk (basic)
    if (data.appreciationRate < 2) {
      riskFactors.push('Low projected appreciation');
      mitigationStrategies.push('Focus on cash flow rather than appreciation');
      riskScore += 10;
    }

    // Break-even occupancy risk
    if (cashFlow.breakEvenOccupancy > 80) {
      riskFactors.push('High break-even occupancy required');
      mitigationStrategies.push('Property is sensitive to vacancy');
      riskScore += 15;
    }

    // Cap rate risk (too low = overpayed)
    const annualNOI = cashFlow.netOperatingIncome * 12;
    const capRate = (annualNOI / data.purchasePrice) * 100;
    if (capRate < 4) {
      riskFactors.push('Low cap rate indicates potential overvaluation');
      mitigationStrategies.push('Verify comparable property values');
      riskScore += 10;
    }

    // Determine risk level
    let riskLevel: 'Low' | 'Moderate' | 'High' = 'Low';
    if (riskScore >= 30) {
      riskLevel = 'High';
    } else if (riskScore >= 15) {
      riskLevel = 'Moderate';
    }

    return {
      riskScore,
      riskLevel,
      riskFactors,
      mitigationStrategies,
    };
  }

  private analyzeMarket(data: PropertyDataDto): MarketTrendAnalysis {
    // Price-to-Rent ratio analysis
    const annualRent = data.monthlyRent * 12;
    const priceToRentRatio = data.purchasePrice / annualRent;

    // Determine market outlook based on various factors
    let locationGrowth: 'Growing' | 'Stable' | 'Declining' = 'Stable';
    let marketOutlook = '';

    if (priceToRentRatio < 10) {
      locationGrowth = 'Growing';
      marketOutlook = "Strong buyer's market with excellent rental returns. High demand for rentals suggests strong occupancy potential.";
    } else if (priceToRentRatio < 15) {
      locationGrowth = 'Stable';
      marketOutlook = 'Balanced market with reasonable rental yields. Good opportunity for both cash flow and appreciation.';
    } else {
      locationGrowth = 'Declining';
      marketOutlook = 'Buyer may want to negotiate lower price or wait. High purchase price relative to rental income.';
    }

    // Comparable rent estimate (based on 1% rule as a rough guide)
    const comparableRent = data.purchasePrice * 0.01;

    return {
      locationGrowth,
      marketOutlook,
      comparableRent: Math.round(comparableRent),
      priceToRentRatio: Math.round(priceToRentRatio * 100) / 100,
    };
  }

  private calculateExitStrategy(data: PropertyDataDto): ExitStrategy {
    const futureValue5Year = data.purchasePrice * Math.pow(1 + data.appreciationRate / 100, 5);
    const futureValue10Year = data.purchasePrice * Math.pow(1 + data.appreciationRate / 100, 10);

    // Estimate selling costs (typically 6-10% of sale price)
    const sellingCosts5Year = futureValue5Year * 0.08;
    const sellingCosts10Year = futureValue10Year * 0.08;

    // Remaining loan balance (simplified)
    const loanAmount = data.purchasePrice - data.downPayment;
    const monthsPassed5Year = 60;
    const monthlyRate = data.interestRate / 100 / 12;
    const numberOfPayments = data.loanTermYears * 12;
    
    // Simplified remaining balance calculation
    const remainingBalance5Year = loanAmount * Math.max(0, 1 - (monthsPassed5Year / numberOfPayments));
    const remainingBalance10Year = loanAmount * Math.max(0, 1 - (120 / numberOfPayments));

    // Net sale proceeds
    const netSalePrice5Year = futureValue5Year - sellingCosts5Year - remainingBalance5Year;
    const netSalePrice10Year = futureValue10Year - sellingCosts10Year - remainingBalance10Year;

    // Determine optimal hold period based on cash flow and appreciation
    let optimalHoldPeriod = 5;
    if (data.appreciationRate > 5 && data.monthlyRent > 0) {
      optimalHoldPeriod = 7; // Hold longer for appreciation
    } else if (data.monthlyRent / data.purchasePrice > 0.01) {
      optimalHoldPeriod = 3; // Hold shorter for cash flow
    }

    // Tax implications
    const taxImplications = `Capital gains tax may apply upon sale. Consider 1031 exchange for reinvestment. Depreciation recapture tax may apply for residential rental property. Consult tax professional for specific advice.`;

    return {
      recommendedStrategy: optimalHoldPeriod >= 7 ? 'Long-term hold for appreciation' : 'Cash flow focused hold',
      optimalHoldPeriod,
      estimatedSalePrice5Year: Math.round(netSalePrice5Year),
      estimatedSalePrice10Year: Math.round(netSalePrice10Year),
      taxImplications,
    };
  }

  private generateRecommendation(
    data: PropertyDataDto,
    roi: ROIProjection,
    risk: RiskAssessment,
    market: MarketTrendAnalysis,
    cashFlow: CashFlowAnalysis,
  ): Recommendation {
    let score = 50; // Base score

    // Cash flow contribution (up to 25 points)
    if (cashFlow.monthlyCashFlow > 500) score += 25;
    else if (cashFlow.monthlyCashFlow > 300) score += 20;
    else if (cashFlow.monthlyCashFlow > 100) score += 15;
    else if (cashFlow.monthlyCashFlow > 0) score += 10;
    else score -= 20;

    // ROI contribution (up to 25 points)
    if (roi.cashOnCashReturn > 12) score += 25;
    else if (roi.cashOnCashReturn > 8) score += 20;
    else if (roi.cashOnCashReturn > 5) score += 15;
    else if (roi.cashOnCashReturn > 0) score += 10;

    // Cap rate contribution (up to 15 points)
    if (roi.capRate > 8) score += 15;
    else if (roi.capRate > 6) score += 12;
    else if (roi.capRate > 4) score += 8;
    else if (roi.capRate > 2) score += 5;

    // Risk adjustment (up to -20 points)
    score -= risk.riskScore / 2;

    // Market contribution (up to 15 points)
    if (market.locationGrowth === 'Growing') score += 15;
    else if (market.locationGrowth === 'Stable') score += 10;
    else score -= 10;

    // Ensure score is within bounds
    score = Math.max(0, Math.min(100, score));

    // Determine verdict
    let verdict: 'Strong Buy' | 'Buy' | 'Hold' | 'Pass';
    if (score >= 80) verdict = 'Strong Buy';
    else if (score >= 65) verdict = 'Buy';
    else if (score >= 50) verdict = 'Hold';
    else verdict = 'Pass';

    // Generate summary
    const summary = this.generateSummary(data, roi, risk, market, cashFlow, score, verdict);

    // Key strengths
    const keyStrengths: string[] = [];
    if (roi.cashOnCashReturn > 8) keyStrengths.push(`Strong cash-on-cash return of ${roi.cashOnCashReturn.toFixed(1)}%`);
    if (roi.capRate > 6) keyStrengths.push(`Healthy cap rate of ${roi.capRate.toFixed(1)}%`);
    if (cashFlow.monthlyCashFlow > 300) keyStrengths.push(`Excellent monthly cash flow of $${Math.round(cashFlow.monthlyCashFlow)}`);
    if (market.locationGrowth === 'Growing') keyStrengths.push(`Located in a growing market`);
    if (risk.riskScore < 20) keyStrengths.push(`Low risk profile`);

    // Key concerns
    const keyConcerns: string[] = [];
    if (cashFlow.monthlyCashFlow < 0) keyConcerns.push('Negative cash flow');
    if (risk.riskScore > 30) keyConcerns.push('High risk factors identified');
    if (roi.cashOnCashReturn < 5) keyConcerns.push('Below average cash-on-cash return');
    if (market.locationGrowth === 'Declining') keyConcerns.push('Market may be declining');
    if (data.vacancyRate > 10) keyConcerns.push('High vacancy assumption');

    return {
      score: Math.round(score),
      verdict,
      summary,
      keyStrengths,
      keyConcerns,
    };
  }

  private generateSummary(
    data: PropertyDataDto,
    roi: ROIProjection,
    risk: RiskAssessment,
    market: MarketTrendAnalysis,
    cashFlow: CashFlowAnalysis,
    score: number,
    verdict: 'Strong Buy' | 'Buy' | 'Hold' | 'Pass',
  ): string {
    const parts: string[] = [];

    // Cash flow summary
    if (cashFlow.monthlyCashFlow > 0) {
      parts.push(`This property generates $${Math.round(cashFlow.monthlyCashFlow)} monthly cash flow (${Math.round(cashFlow.annualCashFlow)}/year)`);
    } else {
      parts.push(`Warning: This property has negative cash flow of $${Math.round(Math.abs(cashFlow.monthlyCashFlow))}/month`);
    }

    // ROI summary
    parts.push(`Cash-on-cash return: ${roi.cashOnCashReturn.toFixed(1)}%, Cap Rate: ${roi.capRate.toFixed(1)}%`);

    // Market summary
    parts.push(`Market: ${market.locationGrowth.toLowerCase()} with ${market.priceToRentRatio.toFixed(1)} price-to-rent ratio`);

    // Risk summary
    parts.push(`Risk Level: ${risk.riskLevel} (Score: ${risk.riskScore})`);

    return parts.join('. ') + '.';
  }
}

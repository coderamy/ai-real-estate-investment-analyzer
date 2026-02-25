import React from 'react';
import type { AnalysisResult } from '../types';

interface Props {
  result: AnalysisResult;
}

export default function AnalysisDashboard({ result }: Props) {
  const { roiProjection, riskAssessment, marketTrendAnalysis, cashFlowAnalysis, exitStrategy, recommendation } = result;

  const getVerdictColor = (verdict: string) => {
    switch (verdict) {
      case 'Strong Buy': return 'bg-green-100 text-green-800 border-green-300';
      case 'Buy': return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'Hold': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'Pass': return 'bg-red-100 text-red-800 border-red-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'Low': return 'text-green-600';
      case 'Moderate': return 'text-yellow-600';
      case 'High': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-500 to-blue-700 rounded-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-blue-100 text-sm">Investment Score</p>
            <p className="text-5xl font-bold">{recommendation.score}</p>
            <p className="text-blue-100 text-sm mt-1">/ 100</p>
          </div>
          <div className={`px-6 py-3 rounded-lg text-xl font-bold border-2 ${getVerdictColor(recommendation.verdict)}`}>
            {recommendation.verdict}
          </div>
        </div>
      </div>

      <div className="bg-gray-50 rounded-lg p-4">
        <h4 className="font-semibold text-gray-800 mb-2">Summary</h4>
        <p className="text-gray-600">{recommendation.summary}</p>
      </div>

      <div className="bg-white border rounded-lg p-4">
        <h4 className="font-semibold text-gray-800 mb-3">ROI Projection</h4>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-blue-50 rounded-lg p-3">
            <p className="text-sm text-gray-600">Cash-on-Cash Return</p>
            <p className="text-2xl font-bold text-blue-600">{roiProjection.cashOnCashReturn.toFixed(1)}%</p>
          </div>
          <div className="bg-blue-50 rounded-lg p-3">
            <p className="text-sm text-gray-600">Cap Rate</p>
            <p className="text-2xl font-bold text-blue-600">{roiProjection.capRate.toFixed(1)}%</p>
          </div>
          <div className="bg-blue-50 rounded-lg p-3">
            <p className="text-sm text-gray-600">Gross Rental Yield</p>
            <p className="text-2xl font-bold text-blue-600">{roiProjection.grossRentalYield.toFixed(1)}%</p>
          </div>
          <div className="bg-blue-50 rounded-lg p-3">
            <p className="text-sm text-gray-600">Net Rental Yield</p>
            <p className="text-2xl font-bold text-blue-600">{roiProjection.netRentalYield.toFixed(1)}%</p>
          </div>
          <div className="bg-green-50 rounded-lg p-3">
            <p className="text-sm text-gray-600">5-Year ROI</p>
            <p className="text-2xl font-bold text-green-600">{roiProjection.totalROI5Year.toFixed(1)}%</p>
          </div>
          <div className="bg-green-50 rounded-lg p-3">
            <p className="text-sm text-gray-600">10-Year ROI</p>
            <p className="text-2xl font-bold text-green-600">{roiProjection.totalROI10Year.toFixed(1)}%</p>
          </div>
        </div>
      </div>

      <div className="bg-white border rounded-lg p-4">
        <h4 className="font-semibold text-gray-800 mb-3">Cash Flow Analysis</h4>
        <div className="grid grid-cols-2 gap-4">
          <div><p className="text-sm text-gray-600">Gross Monthly</p><p className="text-lg font-semibold">${cashFlowAnalysis.grossMonthlyIncome.toLocaleString()}</p></div>
          <div><p className="text-sm text-gray-600">Net Operating</p><p className="text-lg font-semibold">${cashFlowAnalysis.netOperatingIncome.toLocaleString()}</p></div>
          <div><p className="text-sm text-gray-600">Monthly Mortgage</p><p className="text-lg font-semibold">${cashFlowAnalysis.monthlyMortgage.toLocaleString()}</p></div>
          <div><p className="text-sm text-gray-600">Monthly Cash Flow</p><p className={`text-lg font-semibold ${cashFlowAnalysis.monthlyCashFlow >= 0 ? 'text-green-600' : 'text-red-600'}`}>${cashFlowAnalysis.monthlyCashFlow.toLocaleString()}</p></div>
          <div><p className="text-sm text-gray-600">Annual Cash Flow</p><p className={`text-lg font-semibold ${cashFlowAnalysis.annualCashFlow >= 0 ? 'text-green-600' : 'text-red-600'}`}>${cashFlowAnalysis.annualCashFlow.toLocaleString()}</p></div>
          <div><p className="text-sm text-gray-600">Break-Even</p><p className="text-lg font-semibold">{cashFlowAnalysis.breakEvenOccupancy.toFixed(1)}%</p></div>
        </div>
      </div>

      <div className="bg-white border rounded-lg p-4">
        <h4 className="font-semibold text-gray-800 mb-3">Risk Assessment</h4>
        <div className="flex items-center gap-4 mb-3">
          <div className="flex-1 bg-gray-200 rounded-full h-3">
            <div className={`h-3 rounded-full ${riskAssessment.riskLevel === 'Low' ? 'bg-green-500' : riskAssessment.riskLevel === 'Moderate' ? 'bg-yellow-500' : 'bg-red-500'}`} style={{ width: `${Math.min(riskAssessment.riskScore, 100)}%` }}></div>
          </div>
          <span className={`font-semibold ${getRiskColor(riskAssessment.riskLevel)}`}>{riskAssessment.riskLevel} (Score: {riskAssessment.riskScore})</span>
        </div>
        {riskAssessment.riskFactors.length > 0 && (
          <div className="mt-3">
            <p className="text-sm font-medium text-gray-700 mb-1">Risk Factors:</p>
            <ul className="list-disc list-inside text-sm text-gray-600">
              {riskAssessment.riskFactors.map((factor, i) => (<li key={i}>{factor}</li>))}
            </ul>
          </div>
        )}
      </div>

      <div className="bg-white border rounded-lg p-4">
        <h4 className="font-semibold text-gray-800 mb-3">Market Trend Analysis</h4>
        <div className="space-y-2">
          <div className="flex justify-between"><span className="text-gray-600">Location Growth:</span><span className={`font-semibold ${marketTrendAnalysis.locationGrowth === 'Growing' ? 'text-green-600' : marketTrendAnalysis.locationGrowth === 'Stable' ? 'text-yellow-600' : 'text-red-600'}`}>{marketTrendAnalysis.locationGrowth}</span></div>
          <div className="flex justify-between"><span className="text-gray-600">Price-to-Rent Ratio:</span><span className="font-semibold">{marketTrendAnalysis.priceToRentRatio.toFixed(1)}</span></div>
          <div className="flex justify-between"><span className="text-gray-600">Comparable Rent:</span><span className="font-semibold">${marketTrendAnalysis.comparableRent.toLocaleString()}/mo</span></div>
          <p className="text-sm text-gray-600 mt-2">{marketTrendAnalysis.marketOutlook}</p>
        </div>
      </div>

      <div className="bg-white border rounded-lg p-4">
        <h4 className="font-semibold text-gray-800 mb-3">Exit Strategy</h4>
        <div className="space-y-2">
          <div className="flex justify-between"><span className="text-gray-600">Strategy:</span><span className="font-semibold">{exitStrategy.recommendedStrategy}</span></div>
          <div className="flex justify-between"><span className="text-gray-600">Hold Period:</span><span className="font-semibold">{exitStrategy.optimalHoldPeriod} years</span></div>
          <div className="flex justify-between"><span className="text-gray-600">Est. Sale (5Y):</span><span className="font-semibold">${exitStrategy.estimatedSalePrice5Year.toLocaleString()}</span></div>
          <div className="flex justify-between"><span className="text-gray-600">Est. Sale (10Y):</span><span className="font-semibold">${exitStrategy.estimatedSalePrice10Year.toLocaleString()}</span></div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <h4 className="font-semibold text-green-800 mb-2">Key Strengths</h4>
          <ul className="list-disc list-inside text-sm text-green-700 space-y-1">
            {recommendation.keyStrengths.map((strength, i) => (<li key={i}>{strength}</li>))}
          </ul>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <h4 className="font-semibold text-red-800 mb-2">Key Concerns</h4>
          <ul className="list-disc list-inside text-sm text-red-700 space-y-1">
            {recommendation.keyConcerns.map((concern, i) => (<li key={i}>{concern}</li>))}
          </ul>
        </div>
      </div>
    </div>
  );
}

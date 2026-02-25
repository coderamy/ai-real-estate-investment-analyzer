import React, { useState } from 'react';
import type { PropertyData } from '../types';

interface Props {
  onSubmit: (data: PropertyData) => void;
  isLoading: boolean;
}

export default function PropertyInputForm({ onSubmit, isLoading }: Props) {
  const [formData, setFormData] = useState<PropertyData>({
    propertyName: 'Downtown Condo',
    propertyType: 'condo',
    location: 'Austin, TX',
    purchasePrice: 350000,
    monthlyRent: 2200,
    downPayment: 70000,
    interestRate: 6.5,
    loanTermYears: 30,
    closingCosts: 7000,
    propertyTaxes: 4200,
    insurance: 1200,
    maintenance: 1500,
    propertyManagement: 8,
    hoaFees: 250,
    utilities: 150,
    vacancyRate: 5,
    appreciationRate: 3,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'number' ? parseFloat(value) || 0 : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const inputClass = "w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 transition-all duration-200 outline-none text-slate-800 font-medium placeholder-slate-400";
  const labelClass = "block text-sm font-bold text-slate-700 mb-2";
  const sectionTitleClass = "text-lg font-bold text-slate-800 mb-4 flex items-center gap-2";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Property Information */}
      <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl p-5 border border-slate-200">
        <h3 className={sectionTitleClass}>
          <span className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </span>
          Property Information
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className={labelClass}>Property Name</label>
            <input type="text" name="propertyName" value={formData.propertyName} onChange={handleChange} className={inputClass} placeholder="Enter property name" />
          </div>
          <div>
            <label className={labelClass}>Property Type</label>
            <select name="propertyType" value={formData.propertyType} onChange={handleChange} className={inputClass}>
              <option value="single-family">🏠 Single Family</option>
              <option value="condo">🏢 Condo</option>
              <option value="townhouse">🏘️ Townhouse</option>
              <option value="multi-family">🏬 Multi-Family</option>
            </select>
          </div>
          <div>
            <label className={labelClass}>Location</label>
            <input type="text" name="location" value={formData.location} onChange={handleChange} className={inputClass} placeholder="City, State" />
          </div>
        </div>
      </div>

      {/* Purchase Details */}
      <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl p-5 border border-slate-200">
        <h3 className={sectionTitleClass}>
          <span className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </span>
          Purchase Details
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Purchase Price</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
              <input type="number" name="purchasePrice" value={formData.purchasePrice} onChange={handleChange} className={`${inputClass} pl-8`} />
            </div>
          </div>
          <div>
            <label className={labelClass}>Down Payment</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
              <input type="number" name="downPayment" value={formData.downPayment} onChange={handleChange} className={`${inputClass} pl-8`} />
            </div>
          </div>
          <div>
            <label className={labelClass}>Interest Rate</label>
            <div className="relative">
              <input type="number" name="interestRate" value={formData.interestRate} onChange={handleChange} className={`${inputClass} pr-8`} />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">%</span>
            </div>
          </div>
          <div>
            <label className={labelClass}>Loan Term</label>
            <div className="relative">
              <input type="number" name="loanTermYears" value={formData.loanTermYears} onChange={handleChange} className={`${inputClass} pr-12`} />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">years</span>
            </div>
          </div>
          <div className="md:col-span-2">
            <label className={labelClass}>Closing Costs</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
              <input type="number" name="closingCosts" value={formData.closingCosts} onChange={handleChange} className={`${inputClass} pl-8`} />
            </div>
          </div>
        </div>
      </div>

      {/* Rental Income */}
      <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl p-5 border border-slate-200">
        <h3 className={sectionTitleClass}>
          <span className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </span>
          Rental Income
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Monthly Rent</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
              <input type="number" name="monthlyRent" value={formData.monthlyRent} onChange={handleChange} className={`${inputClass} pl-8`} />
            </div>
          </div>
          <div>
            <label className={labelClass}>Vacancy Rate</label>
            <div className="relative">
              <input type="number" name="vacancyRate" value={formData.vacancyRate} onChange={handleChange} className={`${inputClass} pr-8`} />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Monthly Expenses */}
      <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl p-5 border border-slate-200">
        <h3 className={sectionTitleClass}>
          <span className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2zM10 8.5a.5.5 0 11-1 0 .5.5 0 011 0zm5 5a.5.5 0 11-1 0 .5.5 0 011 0z" />
            </svg>
          </span>
          Monthly Expenses
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Property Taxes (yearly)</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
              <input type="number" name="propertyTaxes" value={formData.propertyTaxes} onChange={handleChange} className={`${inputClass} pl-8`} />
            </div>
          </div>
          <div>
            <label className={labelClass}>Insurance (yearly)</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
              <input type="number" name="insurance" value={formData.insurance} onChange={handleChange} className={`${inputClass} pl-8`} />
            </div>
          </div>
          <div>
            <label className={labelClass}>Maintenance (yearly)</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
              <input type="number" name="maintenance" value={formData.maintenance} onChange={handleChange} className={`${inputClass} pl-8`} />
            </div>
          </div>
          <div>
            <label className={labelClass}>Property Management</label>
            <div className="relative">
              <input type="number" name="propertyManagement" value={formData.propertyManagement} onChange={handleChange} className={`${inputClass} pr-8`} />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">%</span>
            </div>
          </div>
          <div>
            <label className={labelClass}>HOA Fees (monthly)</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
              <input type="number" name="hoaFees" value={formData.hoaFees} onChange={handleChange} className={`${inputClass} pl-8`} />
            </div>
          </div>
          <div>
            <label className={labelClass}>Utilities (monthly)</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
              <input type="number" name="utilities" value={formData.utilities} onChange={handleChange} className={`${inputClass} pl-8`} />
            </div>
          </div>
        </div>
      </div>

      {/* Projections */}
      <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl p-5 border border-slate-200">
        <h3 className={sectionTitleClass}>
          <span className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          </span>
          Projections
        </h3>
        <div>
          <label className={labelClass}>Appreciation Rate (yearly)</label>
          <div className="relative">
            <input type="number" name="appreciationRate" value={formData.appreciationRate} onChange={handleChange} className={`${inputClass} pr-10`} />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">%</span>
          </div>
        </div>
      </div>

      {/* Submit Button */}
      <button 
        type="submit" 
        disabled={isLoading} 
        className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-4 px-6 rounded-2xl shadow-lg shadow-blue-500/30 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-3 text-lg"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Analyzing Investment...
          </>
        ) : (
          <>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            Analyze Investment
          </>
        )}
      </button>
    </form>
  );
}

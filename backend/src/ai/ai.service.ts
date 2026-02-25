import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import OpenAI from 'openai';

@Injectable()
export class AiService {
  private readonly logger = new Logger(AiService.name);
  private openai: OpenAI | null = null;
  private isConfigured: boolean = false;

  constructor(private configService: ConfigService) {
    const apiKey = this.configService.get<string>('OPENAI_API_KEY');
    if (apiKey && apiKey !== 'your-openai-api-key-here') {
      this.openai = new OpenAI({ apiKey });
      this.isConfigured = true;
      this.logger.log('OpenAI API configured successfully');
    } else {
      this.logger.warn('OpenAI API key not configured. Using algorithmic fallback.');
    }
  }

  isAiConfigured(): boolean {
    return this.isConfigured;
  }

  async generateRealEstateInsights(data: {
    propertyName: string;
    propertyType: string;
    location: string;
    purchasePrice: number;
    monthlyRent: number;
    downPayment: number;
    interestRate: number;
    cashOnCashReturn: number;
    capRate: number;
    monthlyCashFlow: number;
    riskLevel: string;
  }): Promise<{
    additionalStrengths: string[];
    additionalConcerns: string[];
  }> {
    if (!this.isConfigured || !this.openai) {
      return this.getFallbackInsights(data);
    }

    try {
      const prompt = `As a real estate investment AI analyst, analyze the following property and provide additional insights:

Property Details:
- Name: ${data.propertyName}
- Type: ${data.propertyType}
- Location: ${data.location}
- Purchase Price: $${data.purchasePrice.toLocaleString()}
- Monthly Rent: $${data.monthlyRent}
- Down Payment: $${data.downPayment}
- Interest Rate: ${data.interestRate}%
- Cash-on-Cash Return: ${data.cashOnCashReturn}%
- Cap Rate: ${data.capRate}%
- Monthly Cash Flow: $${data.monthlyCashFlow}
- Risk Level: ${data.riskLevel}

Please provide:
1. 2-3 additional strengths not already identified
2. 2-3 additional concerns or risks to consider

Format the response as JSON with this structure:
{
  "additionalStrengths": ["strength1", "strength2", "strength3"],
  "additionalConcerns": ["concern1", "concern2", "concern3"]
}`;

      const response = await this.openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: 'You are a professional real estate investment analyst AI. Provide helpful, accurate, and personalized investment insights.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        response_format: { type: 'json_object' },
        max_tokens: 500,
      });

      const content = response.choices[0]?.message?.content;
      if (content) {
        const parsed = JSON.parse(content);
        return {
          additionalStrengths: parsed.additionalStrengths || [],
          additionalConcerns: parsed.additionalConcerns || []
        };
      }
    } catch (error) {
      this.logger.error('Error generating AI insights:', error);
    }

    return this.getFallbackInsights(data);
  }

  private getFallbackInsights(data: {
    cashOnCashReturn: number;
    capRate: number;
    monthlyCashFlow: number;
    riskLevel: string;
    interestRate: number;
  }): {
    additionalStrengths: string[];
    additionalConcerns: string[];
  } {
    const strengths: string[] = [];
    const concerns: string[] = [];

    if (data.cashOnCashReturn > 8) {
      strengths.push('Strong cash-on-cash return - excellent initial investment performance');
    }
    if (data.capRate > 6) {
      strengths.push('Healthy cap rate indicates good income potential');
    }
    if (data.monthlyCashFlow > 300) {
      strengths.push('Strong positive cash flow provides good buffer');
    }
    if (data.riskLevel === 'Low') {
      strengths.push('Low risk profile with stable returns');
    }

    if (data.cashOnCashReturn < 5) {
      concerns.push('Below average returns - verify purchase price');
    }
    if (data.capRate < 4) {
      concerns.push('Low cap rate may indicate overvaluation');
    }
    if (data.monthlyCashFlow < 0) {
      concerns.push('Negative cash flow requires careful consideration');
    }
    if (data.interestRate > 7) {
      concerns.push('High interest rate impacts overall returns');
    }

    return {
      additionalStrengths: strengths.slice(0, 3),
      additionalConcerns: concerns.slice(0, 3),
    };
  }
}

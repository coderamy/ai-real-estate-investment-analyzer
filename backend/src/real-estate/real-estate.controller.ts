import { Controller, Post, Body, Get } from '@nestjs/common';
import { RealEstateService } from './real-estate.service';
import { PropertyDataDto } from './dto/property.dto';

@Controller('real-estate')
export class RealEstateController {
  constructor(private readonly realEstateService: RealEstateService) {}

  @Post('analyze')
  async analyzeProperty(@Body() data: PropertyDataDto) {
    return this.realEstateService.analyzeProperty(data);
  }

  @Get('health')
  getHealth() {
    return { status: 'ok', service: 'Real Estate Investment Analyzer' };
  }
}

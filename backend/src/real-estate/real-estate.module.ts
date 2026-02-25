import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { RealEstateService } from './real-estate.service';
import { RealEstateController } from './real-estate.controller';
import { AiModule } from '../ai/ai.module';

@Module({
  imports: [ConfigModule, AiModule],
  providers: [RealEstateService],
  controllers: [RealEstateController],
  exports: [RealEstateService],
})
export class RealEstateModule {}

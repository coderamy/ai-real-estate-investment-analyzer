import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { RealEstateModule } from './real-estate/real-estate.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }), 
    RealEstateModule
  ],
})
export class AppModule {}

import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { HealthController } from './health.controller';
import { FeatureModule } from './feature.module';
@Module({
  imports: [MongooseModule.forRoot(process.env.MONGO_URI || 'mongodb://localhost:27017/recommendations_service'), FeatureModule],
  controllers: [HealthController],
})
export class AppModule {}

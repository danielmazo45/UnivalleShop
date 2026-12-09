import { Module } from '@nestjs/common';
import { PreferencesStore, ProductCatalog } from './domain/recommendation';
import { SetPreferenceUseCase, RecommendProductsUseCase } from './application/recommendations';
import { MongoPreferencesStore } from './infrastructure/mongo-preferences.store';
import { HttpProductCatalog } from './infrastructure/http-product.catalog';
import { RecommendationsController } from './infrastructure/recommendations.controller';
@Module({
  controllers: [RecommendationsController],
  providers: [
    { provide: PreferencesStore, useClass: MongoPreferencesStore },
    { provide: ProductCatalog, useClass: HttpProductCatalog },
    { provide: SetPreferenceUseCase, useFactory: (p: PreferencesStore) => new SetPreferenceUseCase(p), inject: [PreferencesStore] },
    { provide: RecommendProductsUseCase, useFactory: (p: PreferencesStore, c: ProductCatalog) =>
      new RecommendProductsUseCase(p, c), inject: [PreferencesStore, ProductCatalog] },
  ],
})
export class FeatureModule {}

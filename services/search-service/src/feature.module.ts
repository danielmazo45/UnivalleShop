import { Module } from '@nestjs/common';
import { CatalogSource, SearchIndex } from './domain/search';
import { SearchProductsUseCase, CountSearchIndexUseCase } from './application/search';
import { HttpCatalogSource } from './infrastructure/http-catalog.source';
import { MongoSearchIndex } from './infrastructure/mongo-search.index';
import { SearchController } from './infrastructure/search.controller';
@Module({
  controllers: [SearchController],
  providers: [
    { provide: CatalogSource, useClass: HttpCatalogSource },
    { provide: SearchIndex, useClass: MongoSearchIndex },
    { provide: SearchProductsUseCase, useFactory: (i: SearchIndex, c: CatalogSource) => new SearchProductsUseCase(i, c),
      inject: [SearchIndex, CatalogSource] },
    { provide: CountSearchIndexUseCase, useFactory: (i: SearchIndex) => new CountSearchIndexUseCase(i), inject: [SearchIndex] },
  ],
})
export class FeatureModule {}

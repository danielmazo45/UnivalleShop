import { randomUUID } from 'node:crypto';
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { CreateProductUseCase } from './application/use-cases/create-product.use-case';
import { GetProductUseCase } from './application/use-cases/get-product.use-case';
import { ListProductsUseCase } from './application/use-cases/list-products.use-case';
import { PRODUCT_REPOSITORY_PORT, ProductRepositoryPort } from './domain/ports/product-repository.port';
import { MongoProductRepository } from './infrastructure/adapters/mongo-product.repository';
import { ProductsController } from './infrastructure/http/products.controller';
import { ProductMongo, ProductSchema } from './infrastructure/schemas/product.schema';
@Module({
  imports: [MongooseModule.forFeature([{ name: ProductMongo.name, schema: ProductSchema }])],
  controllers: [ProductsController],
  providers: [
    { provide: PRODUCT_REPOSITORY_PORT, useClass: MongoProductRepository },
    { provide: CreateProductUseCase,
      useFactory: (repo: ProductRepositoryPort) => new CreateProductUseCase(repo, randomUUID),
      inject: [PRODUCT_REPOSITORY_PORT] },
    { provide: GetProductUseCase,
      useFactory: (repo: ProductRepositoryPort) => new GetProductUseCase(repo),
      inject: [PRODUCT_REPOSITORY_PORT] },
    { provide: ListProductsUseCase,
      useFactory: (repo: ProductRepositoryPort) => new ListProductsUseCase(repo),
      inject: [PRODUCT_REPOSITORY_PORT] },
  ],
})
export class ProductsModule {}

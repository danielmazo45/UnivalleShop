import { randomUUID } from 'node:crypto';
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { CreateOrderUseCase } from './application/use-cases/create-order.use-case';
import { GetOrderUseCase } from './application/use-cases/get-order.use-case';
import { ListOrdersUseCase } from './application/use-cases/list-orders.use-case';
import { ORDER_REPOSITORY_PORT, OrderRepositoryPort } from './domain/ports/order-repository.port';
import { CatalogReaderPort } from './domain/ports/catalog-reader.port';
import { HttpCatalogReader } from './infrastructure/adapters/http-catalog-reader';
import { MongoOrderRepository } from './infrastructure/adapters/mongo-order.repository';
import { OrdersController } from './infrastructure/http/orders.controller';
import { OrderMongo, OrderSchema } from './infrastructure/schemas/order.schema';
@Module({
  imports: [MongooseModule.forFeature([{ name: OrderMongo.name, schema: OrderSchema }])],
  controllers: [OrdersController],
  providers: [
    { provide: ORDER_REPOSITORY_PORT, useClass: MongoOrderRepository },
    { provide: CatalogReaderPort, useClass: HttpCatalogReader },
    { provide: CreateOrderUseCase,
      useFactory: (repo: OrderRepositoryPort, catalog: CatalogReaderPort) => new CreateOrderUseCase(repo, catalog, randomUUID),
      inject: [ORDER_REPOSITORY_PORT, CatalogReaderPort] },
    { provide: GetOrderUseCase,
      useFactory: (repo: OrderRepositoryPort) => new GetOrderUseCase(repo), inject: [ORDER_REPOSITORY_PORT] },
    { provide: ListOrdersUseCase,
      useFactory: (repo: OrderRepositoryPort) => new ListOrdersUseCase(repo), inject: [ORDER_REPOSITORY_PORT] },
  ],
})
export class OrdersModule {}

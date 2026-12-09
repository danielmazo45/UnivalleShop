import { randomUUID } from 'node:crypto';
import { Module } from '@nestjs/common';
import { CreatePaymentUseCase, GetPaymentUseCase, ListPaymentsUseCase } from './application/payments';
import { PaymentStore, OrderReader } from './domain/payment';
import { MongoPaymentStore } from './infrastructure/mongo-payment.store';
import { HttpOrderReader } from './infrastructure/http-order.reader';
import { PaymentController } from './infrastructure/payment.controller';
@Module({
  controllers: [PaymentController],
  providers: [
    { provide: PaymentStore, useClass: MongoPaymentStore },
    { provide: OrderReader, useClass: HttpOrderReader },
    { provide: CreatePaymentUseCase, useFactory: (p: PaymentStore, o: OrderReader) =>
      new CreatePaymentUseCase(p, o, randomUUID, () => new Date().toISOString()), inject: [PaymentStore, OrderReader] },
    { provide: GetPaymentUseCase, useFactory: (p: PaymentStore) => new GetPaymentUseCase(p), inject: [PaymentStore] },
    { provide: ListPaymentsUseCase, useFactory: (p: PaymentStore) => new ListPaymentsUseCase(p), inject: [PaymentStore] },
  ],
})
export class FeatureModule {}

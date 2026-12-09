import { Payment, PaymentStore, OrderReader, InvalidPaymentError } from '../domain/payment';
export class CreatePaymentUseCase {
  constructor(private readonly store: PaymentStore, private readonly orders: OrderReader,
              private readonly idFactory: () => string, private readonly now: () => string) {}
  async execute(input: { orderId: string }): Promise<Payment> {
    if (typeof input?.orderId !== 'string' || !input.orderId.trim())
      throw new InvalidPaymentError('orderId es obligatorio');
    const exists = await this.store.findByOrderId(input.orderId);
    if (exists) return exists; // idempotencia por pedido
    const order = await this.orders.getOrder(input.orderId);
    if (!order) throw new InvalidPaymentError('Pedido no encontrado');
    if (!Number.isFinite(order.total) || order.total < 0) throw new InvalidPaymentError('Monto del pedido invalido');
    return this.store.save({ id: this.idFactory(), orderId: input.orderId,
      amount: order.total, status: 'approved', simulated: true, createdAt: this.now() });
  }
}
export class GetPaymentUseCase {
  constructor(private readonly store: PaymentStore) {}
  execute(id: string) { return this.store.findById(id); }
}
export class ListPaymentsUseCase {
  constructor(private readonly store: PaymentStore) {}
  execute() { return this.store.findAll(); }
}

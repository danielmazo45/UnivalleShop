export interface Payment {
  id: string; orderId: string; amount: number; status: 'approved';
  simulated: true; createdAt: string;
}
export abstract class PaymentStore {
  abstract save(payment: Payment): Promise<Payment>;
  abstract findByOrderId(orderId: string): Promise<Payment | null>;
  abstract findById(id: string): Promise<Payment | null>;
  abstract findAll(): Promise<Payment[]>;
}
export abstract class OrderReader {
  abstract getOrder(id: string): Promise<{ id: string; total: number } | null>;
}
export class InvalidPaymentError extends Error { constructor(message: string) { super(message); } }
export class OrderServiceUnavailableError extends Error { constructor() { super('Servicio de pedidos no disponible'); } }

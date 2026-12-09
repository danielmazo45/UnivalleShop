import { Order } from '../../domain/entities/order.entity';
import { OrderRepositoryPort } from '../../domain/ports/order-repository.port';
import { OrderNotFoundError } from '../../domain/errors/order-errors';
export class GetOrderUseCase {
  constructor(private readonly repository: OrderRepositoryPort) {}
  async execute(id: string): Promise<Order> {
    const order = await this.repository.findById(id);
    if (!order) throw new OrderNotFoundError();
    return order;
  }
}

import { Order } from '../../domain/entities/order.entity';
import { OrderRepositoryPort } from '../../domain/ports/order-repository.port';
export class ListOrdersUseCase {
  constructor(private readonly repository: OrderRepositoryPort) {}
  execute(): Promise<Order[]> { return this.repository.findAll(); }
}

import { Order, OrderItem } from '../../domain/entities/order.entity';
import { OrderRepositoryPort } from '../../domain/ports/order-repository.port';
import { CatalogReaderPort } from '../../domain/ports/catalog-reader.port';
import { InvalidOrderError } from '../../domain/errors/order-errors';
export interface CreateOrderInput { userId: string; items: { productId: string; quantity: number; unitPrice?: number }[]; }
export class CreateOrderUseCase {
  constructor(private readonly repository: OrderRepositoryPort,
              private readonly catalog: CatalogReaderPort,
              private readonly newId: () => string) {}
  async execute(input: CreateOrderInput): Promise<Order> {
    if (typeof input?.userId !== 'string' || !input.userId.trim() ||
        !Array.isArray(input.items) || input.items.length === 0)
      throw new InvalidOrderError('Usuario y al menos un producto son obligatorios');
    const items: OrderItem[] = [];
    for (const item of input.items) {
      if (!item || typeof item.productId !== 'string' || !item.productId ||
          !Number.isSafeInteger(item.quantity) || item.quantity < 1 || item.quantity > 100)
        throw new InvalidOrderError('Producto y cantidad valida obligatorios (1 a 100)');
      const product = await this.catalog.findProduct(item.productId);
      if (!product) throw new InvalidOrderError('El producto no existe en catalogo');
      if (!Number.isFinite(product.price) || product.price < 0 ||
          !Number.isFinite(product.stock) || product.stock < item.quantity)
        throw new InvalidOrderError('Precio o inventario insuficiente');
      // El precio se obtiene del catalogo, nunca se confia en el precio enviado por React.
      items.push({ productId: item.productId, quantity: item.quantity, unitPrice: product.price });
    }
    const total = Math.round(items.reduce((sum, i) => sum + i.quantity * i.unitPrice, 0) * 100) / 100;
    if (!Number.isFinite(total)) throw new InvalidOrderError('Total invalido');
    return this.repository.save(new Order(this.newId(), input.userId, items, total, 'pending'));
  }
}

import { ProductRepositoryPort } from '../../domain/ports/product-repository.port';
import { ProductNotFoundError } from '../../domain/errors/product-not-found.error';

export class DeleteProductUseCase {
  constructor(private readonly repository: ProductRepositoryPort) {}

  async execute(id: string): Promise<void> {
    const deleted = await this.repository.delete(id);
    if (!deleted) throw new ProductNotFoundError();
  }
}

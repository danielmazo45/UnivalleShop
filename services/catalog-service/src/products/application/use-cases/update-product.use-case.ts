import { Product } from '../../domain/entities/product.entity';
import { ProductRepositoryPort } from '../../domain/ports/product-repository.port';
import { ProductNotFoundError } from '../../domain/errors/product-not-found.error';
import { CreateProductInput } from './create-product.use-case';

export class UpdateProductUseCase {
  constructor(private readonly repository: ProductRepositoryPort) {}

  async execute(id: string, input: CreateProductInput): Promise<Product> {
    const current = await this.repository.findById(id);
    if (!current) throw new ProductNotFoundError();

    if (!input.name?.trim() || !input.category?.trim() || !input.description?.trim()
      || !Number.isFinite(input.price) || input.price < 0
      || !Number.isInteger(input.stock) || input.stock < 0) {
      throw new Error('Datos del producto no válidos');
    }
    const updated = new Product(
      current.id, input.name.trim(), input.description.trim(),
      input.price, input.category.trim(), input.stock,
      input.imageUrl?.trim() || undefined, current.createdAt,
    );
    const result = await this.repository.update(updated);
    if (!result) throw new ProductNotFoundError();
    return result;
  }
}

import { Product } from '../../domain/entities/product.entity';
import { ProductRepositoryPort } from '../../domain/ports/product-repository.port';
import { ProductNotFoundError } from '../../domain/errors/product-not-found.error';
export class GetProductUseCase {
  constructor(private readonly productRepository: ProductRepositoryPort) {}
  async execute(id: string): Promise<Product> {
    const product = await this.productRepository.findById(id);
    if (!product) throw new ProductNotFoundError();
    return product;
  }
}

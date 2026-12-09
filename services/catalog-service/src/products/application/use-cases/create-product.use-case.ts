import { Product } from '../../domain/entities/product.entity';
import { ProductRepositoryPort } from '../../domain/ports/product-repository.port';
export interface CreateProductInput {
  name: string; description: string; price: number; category: string; stock: number; imageUrl?: string;
}
export class CreateProductUseCase {
  constructor(private readonly productRepository: ProductRepositoryPort,
              private readonly newId: () => string) {}
  async execute(input: CreateProductInput): Promise<Product> {
    const product = new Product(this.newId(), input.name, input.description,
      input.price, input.category, input.stock, input.imageUrl);
    return this.productRepository.save(product);
  }
}

export interface SearchProduct {
  id: string; name: string; description: string; category: string;
  price: number; stock: number; imageUrl?: string;
}
export abstract class SearchIndex {
  abstract sync(products: SearchProduct[]): Promise<void>;
  abstract search(query: string, category: string): Promise<SearchProduct[]>;
  abstract count(): Promise<number>;
}
export abstract class CatalogSource { abstract listProducts(): Promise<SearchProduct[]>; }
export class CatalogUnavailableError extends Error { constructor() { super('Catalogo no disponible'); } }

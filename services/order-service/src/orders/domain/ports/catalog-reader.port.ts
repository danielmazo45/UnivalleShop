export interface CatalogProduct { id: string; price: number; stock: number; }
export abstract class CatalogReaderPort {
  abstract findProduct(id: string): Promise<CatalogProduct | null>;
}

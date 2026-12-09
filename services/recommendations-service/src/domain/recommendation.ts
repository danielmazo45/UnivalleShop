export interface Product {
  id: string; name: string; category: string; price: number; stock: number;
  description?: string; imageUrl?: string;
}
export abstract class PreferencesStore {
  abstract setCategory(userId: string, category: string): Promise<void>;
  abstract getCategory(userId: string): Promise<string | null>;
}
export abstract class ProductCatalog { abstract list(): Promise<Product[]>; }
export class InvalidPreferenceError extends Error { constructor(message: string) { super(message); } }
export class CatalogUnavailableError extends Error { constructor() { super('Catalogo no disponible'); } }

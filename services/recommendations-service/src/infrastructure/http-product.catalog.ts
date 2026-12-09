import { Injectable } from '@nestjs/common';
import { ProductCatalog, Product, CatalogUnavailableError } from '../domain/recommendation';
@Injectable()
export class HttpProductCatalog implements ProductCatalog {
  async list(): Promise<Product[]> {
    let response: Response;
    try { response = await fetch(`${process.env.CATALOG_URL || 'http://localhost:3001'}/products`,
      { signal: AbortSignal.timeout(5000) }); }
    catch { throw new CatalogUnavailableError(); }
    if (!response.ok) throw new CatalogUnavailableError();
    const data = await response.json() as Record<string, any>[];
    if (!Array.isArray(data)) throw new CatalogUnavailableError();
    return data.map(x => ({ id: String(x.id ?? x._id), name: String(x.name),
      category: String(x.category), description: String(x.description ?? ''),
      price: Number(x.price), stock: Number(x.stock), imageUrl: x.imageUrl }));
  }
}

import { Injectable } from '@nestjs/common';
import { CatalogSource, SearchProduct, CatalogUnavailableError } from '../domain/search';
@Injectable()
export class HttpCatalogSource implements CatalogSource {
  async listProducts(): Promise<SearchProduct[]> {
    let response: Response;
    try { response = await fetch(`${process.env.CATALOG_URL || 'http://localhost:3001'}/products`,
      { signal: AbortSignal.timeout(5000) }); }
    catch { throw new CatalogUnavailableError(); }
    if (!response.ok) throw new CatalogUnavailableError();
    const data = await response.json() as Record<string, any>[];
    if (!Array.isArray(data)) throw new CatalogUnavailableError();
    return data.slice(0, 500).map(p => ({ id: String(p.id ?? p._id), name: String(p.name),
      description: String(p.description ?? ''), category: String(p.category),
      price: Number(p.price), stock: Number(p.stock), imageUrl: p.imageUrl }));
  }
}

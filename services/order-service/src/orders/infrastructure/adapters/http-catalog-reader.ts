import { Injectable } from '@nestjs/common';
import { CatalogReaderPort, CatalogProduct } from '../../domain/ports/catalog-reader.port';
import { CatalogUnavailableError } from '../../domain/errors/order-errors';
@Injectable()
export class HttpCatalogReader implements CatalogReaderPort {
  async findProduct(id: string): Promise<CatalogProduct | null> {
    const base = process.env.CATALOG_URL || 'http://localhost:3001';
    let response: Response;
    try { response = await fetch(`${base}/products/${encodeURIComponent(id)}`, { signal: AbortSignal.timeout(5000) }); }
    catch { throw new CatalogUnavailableError(); }
    if (response.status === 404) return null;
    if (!response.ok) throw new CatalogUnavailableError();
    const p = await response.json() as Record<string, unknown>;
    return { id: String(p.id ?? p._id ?? id), price: Number(p.price), stock: Number(p.stock) };
  }
}

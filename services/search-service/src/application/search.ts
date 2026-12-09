import { CatalogSource, SearchIndex } from '../domain/search';
export class SearchProductsUseCase {
  constructor(private readonly index: SearchIndex, private readonly catalog: CatalogSource) {}
  async execute(query: string, category = '') {
    if (typeof query !== 'string' || query.length > 100 || typeof category !== 'string' || category.length > 80)
      throw new Error('Filtros de busqueda invalidos');
    const products = await this.catalog.listProducts();
    await this.index.sync(products);
    return this.index.search(query.trim(), category.trim());
  }
}
export class CountSearchIndexUseCase {
  constructor(private readonly index: SearchIndex) {}
  execute() { return this.index.count(); }
}

import { PreferencesStore, ProductCatalog, InvalidPreferenceError } from '../domain/recommendation';
export class SetPreferenceUseCase {
  constructor(private readonly prefs: PreferencesStore) {}
  async execute(userId: string, input: { category: string }) {
    if (typeof userId !== 'string' || !userId.trim() || typeof input?.category !== 'string' ||
        !input.category.trim() || input.category.length > 80)
      throw new InvalidPreferenceError('Usuario y categoria valida son obligatorios');
    await this.prefs.setCategory(userId, input.category.trim());
    return { userId, preferredCategory: input.category.trim() };
  }
}
export class RecommendProductsUseCase {
  constructor(private readonly prefs: PreferencesStore, private readonly catalog: ProductCatalog) {}
  async execute(userId: string) {
    if (typeof userId !== 'string' || !userId.trim()) throw new InvalidPreferenceError('Usuario obligatorio');
    const preferredCategory = await this.prefs.getCategory(userId);
    const products = (await this.catalog.list()).filter(p => p.stock > 0);
    const matches = preferredCategory ? products.filter(p =>
      p.category.toLowerCase() === preferredCategory.toLowerCase()) : [];
    return { userId, preferredCategory, reason: matches.length ? 'Coincide con tu categoria favorita' :
      'Productos disponibles del catalogo', products: (matches.length ? matches : products).slice(0, 6) };
  }
}

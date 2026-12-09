import { Injectable } from '@nestjs/common';
import { InjectConnection } from '@nestjs/mongoose';
import { Connection } from 'mongoose';
import { SearchIndex, SearchProduct } from '../domain/search';
@Injectable()
export class MongoSearchIndex implements SearchIndex {
  constructor(@InjectConnection() private readonly conn: Connection) {}
  private get coll() { return this.conn.db!.collection<any>('search_products'); }
  async sync(products: SearchProduct[]) {
    if (!products.length) return;
    await this.coll.bulkWrite(products.map(p => ({ updateOne: {
      filter: { _id: p.id }, update: { $set: { ...p } }, upsert: true,
    } })));
  }
  async search(query: string, category: string): Promise<SearchProduct[]> {
    const filter: Record<string, any> = {};
    if (query) {
      const safe = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const rx = new RegExp(safe, 'i');
      filter.$or = [{ name: rx }, { description: rx }, { category: rx }];
    }
    if (category) filter.category = new RegExp(`^${category.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i');
    const docs = await this.coll.find(filter).limit(100).toArray();
    return docs.map(d => ({ id: String(d.id), name: String(d.name), description: String(d.description),
      category: String(d.category), price: Number(d.price), stock: Number(d.stock),
      imageUrl: d.imageUrl ? String(d.imageUrl) : undefined }));
  }
  count() { return this.coll.countDocuments(); }
}

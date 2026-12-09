import { Injectable } from '@nestjs/common';
import { InjectConnection } from '@nestjs/mongoose';
import { Connection } from 'mongoose';
import { PreferencesStore } from '../domain/recommendation';
@Injectable()
export class MongoPreferencesStore implements PreferencesStore {
  constructor(@InjectConnection() private readonly conn: Connection) {}
  private get coll() { return this.conn.db!.collection<any>('preferences'); }
  async setCategory(userId: string, category: string): Promise<void> {
    await this.coll.updateOne({ _id: userId }, { $set: { userId, category } }, { upsert: true });
  }
  async getCategory(userId: string): Promise<string | null> {
    const doc = await this.coll.findOne({ _id: userId });
    return doc ? String(doc.category) : null;
  }
}

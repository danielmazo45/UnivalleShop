import { Injectable } from '@nestjs/common';
import { InjectConnection } from '@nestjs/mongoose';
import { Connection } from 'mongoose';
import { Payment, PaymentStore } from '../domain/payment';
@Injectable()
export class MongoPaymentStore implements PaymentStore {
  constructor(@InjectConnection() private readonly conn: Connection) {}
  private get coll() { return this.conn.db!.collection<any>('payments'); }
  async save(payment: Payment): Promise<Payment> {
    await this.coll.createIndex({ orderId: 1 }, { unique: true });
    try { await this.coll.insertOne({ ...payment, _id: payment.id }); return payment; }
    catch (error) {
      if (typeof error === 'object' && error && 'code' in error && error.code === 11000) {
        const existing = await this.findByOrderId(payment.orderId);
        if (existing) return existing;
      }
      throw error;
    }
  }
  private map(doc: Record<string, any>): Payment {
    return { id: String(doc.id), orderId: String(doc.orderId), amount: Number(doc.amount),
      status: 'approved', simulated: true, createdAt: String(doc.createdAt) };
  }
  async findByOrderId(orderId: string) { const doc = await this.coll.findOne({ orderId }); return doc ? this.map(doc) : null; }
  async findById(id: string) { const doc = await this.coll.findOne({ _id: id }); return doc ? this.map(doc) : null; }
  async findAll() { return (await this.coll.find().sort({ createdAt: -1 }).limit(100).toArray()).map(x => this.map(x)); }
}

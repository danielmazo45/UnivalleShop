import { Injectable } from '@nestjs/common';
import { OrderReader, OrderServiceUnavailableError } from '../domain/payment';
@Injectable()
export class HttpOrderReader implements OrderReader {
  async getOrder(id: string): Promise<{ id: string; total: number } | null> {
    let response: Response;
    try {
      response = await fetch(`${process.env.ORDERS_URL || 'http://localhost:3002'}/orders/${encodeURIComponent(id)}`,
        { signal: AbortSignal.timeout(5000) });
    } catch { throw new OrderServiceUnavailableError(); }
    if (response.status === 404) return null;
    if (!response.ok) throw new OrderServiceUnavailableError();
    const order = await response.json() as Record<string, unknown>;
    return { id: String(order.id ?? order._id), total: Number(order.total) };
  }
}

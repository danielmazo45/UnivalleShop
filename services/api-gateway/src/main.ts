import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

const routes: Record<string, string> = {
  users: process.env.USERS_URL || 'http://user-services:3000',
  products: process.env.CATALOG_URL || 'http://catalog-service:3001',
  orders: process.env.ORDERS_URL || 'http://order-service:3002',
  payments: process.env.PAYMENTS_URL || 'http://payments-service:3003',
  search: process.env.SEARCH_URL || 'http://search-service:3004',
  recommendations: process.env.RECOMMENDATIONS_URL || 'http://recommendations-service:3005',
};
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const expressApp = app.getHttpAdapter().getInstance();
  expressApp.use('/api', async (req: any, res: any) => {
    const suffix = String(req.originalUrl).replace(/^\/api\/?/, '');
    const first = suffix.split(/[/?]/)[0];
    const target = routes[first];
    if (!target) return res.status(404).json({ message: 'Ruta del gateway no encontrada' });
    try {
      const hasBody = !['GET', 'HEAD'].includes(req.method);
      const chunks: Buffer[] = [];
      if (hasBody) for await (const chunk of req) chunks.push(Buffer.from(chunk));
      const raw = Buffer.concat(chunks);
      const upstream = await fetch(`${target}/${suffix}`, {
        method: req.method,
        headers: hasBody ? { 'Content-Type': String(req.headers['content-type'] || 'application/json') } : {},
        body: hasBody && raw.length ? raw : undefined,
        signal: AbortSignal.timeout(10000),
      });
      const body = Buffer.from(await upstream.arrayBuffer());
      res.status(upstream.status);
      const contentType = upstream.headers.get('content-type');
      if (contentType) res.setHeader('Content-Type', contentType);
      return res.send(body);
    } catch {
      return res.status(503).json({ message: `Servicio ${first} no disponible` });
    }
  });
  await app.listen(Number(process.env.PORT || 3000), '0.0.0.0');
}
bootstrap();

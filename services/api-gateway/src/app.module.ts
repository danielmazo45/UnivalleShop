import { Controller, Get, Module } from '@nestjs/common';
@Controller('health')
export class GatewayHealthController {
  @Get() check() { return { status: 'ok', service: 'api-gateway', note: 'No verifica dependencias' }; }
}
@Module({ controllers: [GatewayHealthController] })
export class AppModule {}

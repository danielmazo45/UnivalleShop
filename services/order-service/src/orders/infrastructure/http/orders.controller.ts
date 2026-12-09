import { BadRequestException, Body, Controller, Get, NotFoundException, Param, Post, ServiceUnavailableException } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { CreateOrderUseCase } from '../../application/use-cases/create-order.use-case';
import { GetOrderUseCase } from '../../application/use-cases/get-order.use-case';
import { ListOrdersUseCase } from '../../application/use-cases/list-orders.use-case';
import { InvalidOrderError, OrderNotFoundError, CatalogUnavailableError } from '../../domain/errors/order-errors';
@Controller('orders')
export class OrdersController {
  constructor(private readonly createOrder: CreateOrderUseCase,
              private readonly getOrder: GetOrderUseCase, private readonly listOrders: ListOrdersUseCase) {}
  @Post() async create(@Body() dto: CreateOrderDto) {
    try { return await this.createOrder.execute(dto); }
    catch (error) {
      if (error instanceof InvalidOrderError) throw new BadRequestException(error.message);
      if (error instanceof CatalogUnavailableError) throw new ServiceUnavailableException(error.message);
      throw error;
    }
  }
  @Get() findAll() { return this.listOrders.execute(); }
  @Get(':id') async findOne(@Param('id') id: string) {
    try { return await this.getOrder.execute(id); }
    catch (error) { if (error instanceof OrderNotFoundError) throw new NotFoundException(error.message); throw error; }
  }
}

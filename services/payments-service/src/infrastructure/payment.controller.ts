import { BadRequestException, Body, Controller, Get, NotFoundException, Param, Post, ServiceUnavailableException } from '@nestjs/common';
import { CreatePaymentUseCase, GetPaymentUseCase, ListPaymentsUseCase } from '../application/payments';
import { InvalidPaymentError, OrderServiceUnavailableError } from '../domain/payment';
@Controller('payments')
export class PaymentController {
  constructor(private readonly create: CreatePaymentUseCase,
              private readonly getOne: GetPaymentUseCase, private readonly list: ListPaymentsUseCase) {}
  @Post() async pay(@Body() body: { orderId: string }) {
    try { return await this.create.execute(body); }
    catch (e) {
      if (e instanceof InvalidPaymentError) throw new BadRequestException(e.message);
      if (e instanceof OrderServiceUnavailableError) throw new ServiceUnavailableException(e.message);
      throw e;
    }
  }
  @Get() findAll() { return this.list.execute(); }
  @Get(':id') async findOne(@Param('id') id: string) {
    const result = await this.getOne.execute(id);
    if (!result) throw new NotFoundException('Pago simulado no encontrado');
    return result;
  }
}

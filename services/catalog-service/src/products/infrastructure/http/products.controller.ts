import { Body, Controller, Get, NotFoundException, Param, Post } from '@nestjs/common';
import { CreateProductUseCase } from '../../application/use-cases/create-product.use-case';
import { GetProductUseCase } from '../../application/use-cases/get-product.use-case';
import { ListProductsUseCase } from '../../application/use-cases/list-products.use-case';
import { ProductNotFoundError } from '../../domain/errors/product-not-found.error';
import { CreateProductDto } from './dto/create-product.dto';
@Controller('products')
export class ProductsController {
  constructor(private readonly createProductUseCase: CreateProductUseCase,
              private readonly getProductUseCase: GetProductUseCase,
              private readonly listProductsUseCase: ListProductsUseCase) {}
  @Post() create(@Body() dto: CreateProductDto) { return this.createProductUseCase.execute(dto); }
  @Get() findAll() { return this.listProductsUseCase.execute(); }
  @Get(':id') async findOne(@Param('id') id: string) {
    try { return await this.getProductUseCase.execute(id); }
    catch (error) { if (error instanceof ProductNotFoundError) throw new NotFoundException(error.message); throw error; }
  }
}

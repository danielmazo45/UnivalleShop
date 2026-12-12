import { BadRequestException, Body, Controller, Delete, Get, HttpCode, NotFoundException, Param, Post, Put } from '@nestjs/common';
import { CreateProductUseCase } from '../../application/use-cases/create-product.use-case';
import { GetProductUseCase } from '../../application/use-cases/get-product.use-case';
import { ListProductsUseCase } from '../../application/use-cases/list-products.use-case';
import { UpdateProductUseCase } from '../../application/use-cases/update-product.use-case';
import { DeleteProductUseCase } from '../../application/use-cases/delete-product.use-case';
import { ProductNotFoundError } from '../../domain/errors/product-not-found.error';
import { CreateProductDto } from './dto/create-product.dto';
@Controller('products')
export class ProductsController {
  constructor(private readonly createProductUseCase: CreateProductUseCase,
              private readonly getProductUseCase: GetProductUseCase,
              private readonly listProductsUseCase: ListProductsUseCase,
              private readonly updateProductUseCase: UpdateProductUseCase,
              private readonly deleteProductUseCase: DeleteProductUseCase) {}
  @Post() create(@Body() dto: CreateProductDto) { return this.createProductUseCase.execute(dto); }
  @Get() findAll() { return this.listProductsUseCase.execute(); }
  @Put(':id') async update(@Param('id') id: string, @Body() dto: CreateProductDto) {
    try { return await this.updateProductUseCase.execute(id, dto); }
    catch (error) {
      if (error instanceof ProductNotFoundError) throw new NotFoundException(error.message);
      if (error instanceof Error && error.message === 'Datos del producto no válidos')
        throw new BadRequestException(error.message);
      throw error;
    }
  }
  @Delete(':id') @HttpCode(204) async remove(@Param('id') id: string) {
    try { await this.deleteProductUseCase.execute(id); }
    catch (error) {
      if (error instanceof ProductNotFoundError) throw new NotFoundException(error.message);
      throw error;
    }
  }
  @Get(':id') async findOne(@Param('id') id: string) {
    try { return await this.getProductUseCase.execute(id); }
    catch (error) { if (error instanceof ProductNotFoundError) throw new NotFoundException(error.message); throw error; }
  }
}

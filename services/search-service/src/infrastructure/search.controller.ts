import { BadRequestException, Controller, Get, Query, ServiceUnavailableException } from '@nestjs/common';
import { CountSearchIndexUseCase, SearchProductsUseCase } from '../application/search';
import { CatalogUnavailableError } from '../domain/search';
@Controller('search')
export class SearchController {
  constructor(private readonly search: SearchProductsUseCase, private readonly count: CountSearchIndexUseCase) {}
  @Get('index') async status() { return { indexed: await this.count.execute() }; }
  @Get() async find(@Query('q') q = '', @Query('category') category = '') {
    try { return await this.search.execute(q, category); }
    catch (e) {
      if (e instanceof CatalogUnavailableError) throw new ServiceUnavailableException(e.message);
      if (e instanceof Error && e.message === 'Filtros de busqueda invalidos') throw new BadRequestException(e.message);
      throw e;
    }
  }
}

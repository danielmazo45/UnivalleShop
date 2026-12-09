import { BadRequestException, Body, Controller, Get, Param, Put, ServiceUnavailableException } from '@nestjs/common';
import { RecommendProductsUseCase, SetPreferenceUseCase } from '../application/recommendations';
import { InvalidPreferenceError, CatalogUnavailableError } from '../domain/recommendation';
@Controller('recommendations')
export class RecommendationsController {
  constructor(private readonly recommend: RecommendProductsUseCase,
              private readonly setPref: SetPreferenceUseCase) {}
  @Get(':userId') async find(@Param('userId') userId: string) {
    try { return await this.recommend.execute(userId); }
    catch (e) {
      if (e instanceof InvalidPreferenceError) throw new BadRequestException(e.message);
      if (e instanceof CatalogUnavailableError) throw new ServiceUnavailableException(e.message);
      throw e;
    }
  }
  @Put(':userId/preferences') async set(@Param('userId') userId: string, @Body() input: { category: string }) {
    try { return await this.setPref.execute(userId, input); }
    catch (e) { if (e instanceof InvalidPreferenceError) throw new BadRequestException(e.message); throw e; }
  }
}

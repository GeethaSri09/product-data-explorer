import { Controller, Get, Param, Query } from '@nestjs/common';
import { ProductService } from './product.service';

@Controller('products')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Get()
  getByCategory(
    @Query('categorySlug') categorySlug: string,
    @Query('page') page = '1',
  ) {
    return this.productService.getByCategory(categorySlug, Number(page));
  }

  @Get(':id')
  getById(@Param('id') id: string) {
    return this.productService.getById(id);
  }
}

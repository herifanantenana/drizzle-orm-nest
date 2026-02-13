import { Body, Controller, Get, Post } from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { CreateCategoryDto } from './dtos/create-category.dto';

@Controller('categories')
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}

  @Post()
  async createCategory(@Body() createCategoryDto: CreateCategoryDto) {
    return this.categoriesService.createCategory(createCategoryDto);
  }

  @Get()
  async getCategories() {
    return this.categoriesService.getCategories();
  }

  @Post('post')
  async addToPost(@Body() request: { postId: number; categoryId: number }) {
    return this.categoriesService.addCategoriesToPost(
      request.postId,
      request.categoryId,
    );
  }
}

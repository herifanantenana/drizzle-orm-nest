import { Inject, Injectable } from '@nestjs/common';
import { NodePgDatabase, NodePgTransaction } from 'drizzle-orm/node-postgres';
import { DATABASE_CONNECTION } from 'src/database/constants';
import { CreateCategoryDto } from './dtos/create-category.dto';
import * as schema from './schema';

@Injectable()
export class CategoriesService {
  constructor(
    @Inject(DATABASE_CONNECTION)
    private readonly db: NodePgDatabase<typeof schema>,
  ) {}

  async createCategory(
    createCategoryDto: CreateCategoryDto,
    tx?: NodePgTransaction<any, any>,
  ) {
    return await (tx || this.db)
      .insert(schema.categories)
      .values(createCategoryDto)
      .returning();
  }

  async getCategories() {
    return this.db.query.categories.findMany({
      with: {
        postToCategories: true,
      },
    });
  }

  async addCategoriesToPost(
    postId: number,
    categoryId: number,
    tx?: NodePgTransaction<any, any>,
  ) {
    return await (tx || this.db)
      .insert(schema.postToCategories)
      .values({
        postId,
        categoryId,
      })
      .returning();
  }
}

import { Inject, Injectable } from '@nestjs/common';
import { eq } from 'drizzle-orm';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { CategoriesService } from 'src/categories/categories.service';
import { DATABASE_CONNECTION } from 'src/database/constants';
import { CreatePostDto } from './dtos/create-post.dto';
import * as schema from './schema';
@Injectable()
export class PostsService {
  constructor(
    @Inject(DATABASE_CONNECTION)
    private readonly db: NodePgDatabase<typeof schema>,
    private readonly categoriesService: CategoriesService,
  ) {}

  async getPosts() {
    return this.db.query.posts.findMany({
      with: {
        user: {
          columns: { id: true },
        },
        postsToCategories: true,
      },
    });
  }

  async getPostById(id: number) {
    return this.db.query.posts.findFirst({
      where: eq(schema.posts.id, id),
      with: {
        user: true,
        postsToCategories: true,
      },
    });
  }

  async updatePost(id: number, content: string) {
    return this.db
      .update(schema.posts)
      .set({ content })
      .where(eq(schema.posts.id, id))
      .returning();
  }

  async createPost(data: CreatePostDto) {
    await this.db.transaction(async (tx) => {
      const post = (
        await tx
          .insert(schema.posts)
          .values({
            content: data.content,
            userId: data.userId,
          })
          .returning({ id: schema.posts.id })
      )[0];
      if (data.category) {
        const category = (
          await this.categoriesService.createCategory(
            {
              name: data.category,
            },
            tx,
          )
        )[0];
        await this.categoriesService.addCategoriesToPost(
          post.id,
          category.id,
          tx,
        );
      }
    });
  }
}

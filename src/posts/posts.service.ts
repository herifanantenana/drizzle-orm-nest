import { Inject, Injectable } from '@nestjs/common';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { DATABASE_CONNECTION } from 'src/database/constants';
import { CreatePostDto } from './dtos/create-post.dto';
import * as schema from './schema';
@Injectable()
export class PostsService {
  constructor(
    @Inject(DATABASE_CONNECTION)
    private readonly db: NodePgDatabase<typeof schema>,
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

  async createPost(data: CreatePostDto) {
    return this.db.insert(schema.posts).values(data).returning();
  }
}

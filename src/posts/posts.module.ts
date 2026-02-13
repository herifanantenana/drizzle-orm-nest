import { Module } from '@nestjs/common';
import { CategoriesModule } from '../categories/categories.module';
import { DatabaseModule } from '../database/database.module';
import { PostsController } from './posts.controller';
import { PostsService } from './posts.service';

@Module({
  imports: [DatabaseModule, CategoriesModule],
  providers: [PostsService],
  controllers: [PostsController],
})
export class PostsModule {}

import { relations } from 'drizzle-orm';
import {
  integer,
  pgTable,
  primaryKey,
  serial,
  text,
} from 'drizzle-orm/pg-core';
import { posts } from 'src/posts/schema';

export const categories = pgTable('categories', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
});

export const categoriesRelations = relations(categories, ({ many }) => ({
  postToCategories: many(postToCategories),
}));

export const postToCategories = pgTable(
  'post_to_categories',
  {
    postId: integer('post_id')
      .notNull()
      .references(() => posts.id),
    categoryId: integer('category_id')
      .notNull()
      .references(() => categories.id),
  },
  (table) => ({
    pk: primaryKey({ columns: [table.postId, table.categoryId] }),
  }),
);

export const postsCategoriesRelation = relations(
  postToCategories,
  ({ one }) => ({
    post: one(posts, {
      fields: [postToCategories.postId],
      references: [posts.id],
    }),
    category: one(categories, {
      fields: [postToCategories.categoryId],
      references: [categories.id],
    }),
  }),
);

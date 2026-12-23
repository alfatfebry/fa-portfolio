import { boolean, integer, jsonb, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const projects = pgTable('projects', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull().unique(),

  titleEn: text('title_en').notNull(),
  titleId: text('title_id').notNull(),
  categoryEn: text('category_en').notNull(),
  categoryId: text('category_id').notNull(),
  summaryEn: text('summary_en').notNull(),
  summaryId: text('summary_id').notNull(),
  contentEn: text('content_en'),
  contentId: text('content_id'),

  image: text('image'),
  stack: jsonb('stack').$type<string[]>().notNull().default([]),
  repoUrl: text('repo_url'),
  liveUrl: text('live_url'),

  sortOrder: integer('sort_order').notNull().default(0),
  isPublished: boolean('is_published').notNull().default(true),
  createdAt: timestamp('created_at').notNull().defaultNow(),

});
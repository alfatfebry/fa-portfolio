import 'server-only';
import { asc } from 'drizzle-orm';
import { db } from '@/db';
import { projects } from '@/db/schema';

export async function getAllProjectsForAdmin() {
  return db
    .select({
      id: projects.id,
      slug:projects.slug,
      titleEn:projects.titleEn,
      titleId:projects.titleId,
      isPublished: projects.isPublished,
      sortOrder: projects.sortOrder,
      createdAt: projects.createdAt,
    })
    .from(projects)
    .orderBy(asc(projects.sortOrder), asc(projects.id))
}
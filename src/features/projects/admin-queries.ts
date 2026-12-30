import 'server-only';
import { asc, eq } from 'drizzle-orm';
import { db } from '@/db';
import { projects } from '@/db/schema';

export async function getAllProjectsForAdmin() {
  return db
    .select({
      id: projects.id,
      slug: projects.slug,
      titleEn: projects.titleEn,
      titleId: projects.titleId,
      isPublished: projects.isPublished,
      sortOrder: projects.sortOrder,
      createdAt: projects.createdAt,
    })
    .from(projects)
    .orderBy(asc(projects.sortOrder), asc(projects.id));
}

export async function getProjectForAdmin(id: number) {
  const [row] = await db
    .select()
    .from(projects)
    .where(eq(projects.id, id))
    .limit(1);

  return row ?? null;
}
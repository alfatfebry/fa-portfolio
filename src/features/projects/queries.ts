import 'server-only';
import { asc, eq } from 'drizzle-orm';
import { db } from '@/db';
import { projects } from '@/db/schema';
import { pick, type Locale } from '@/lib/locale';

export async function getProjects(locale:Locale) {
  
  const rows = await db
  .select()
  .from(projects)
  .where(eq(projects.isPublished, true))
  .orderBy(asc(projects.sortOrder));
    
  return rows.map((row) => ({
    id: row.id,
    slug: row.slug,
    title: pick(locale, row.titleEn, row.titleId),
    category: pick(locale, row.categoryEn, row.categoryId),
    summary: pick(locale, row.summaryEn, row.summaryId),
    image: row.image,
    stack: row.stack,
  }))

}
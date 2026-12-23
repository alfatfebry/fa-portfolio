import { NextResponse, type NextRequest } from "next/server";
import { asc, eq } from "drizzle-orm";
import { db } from "@/db";
import { projects } from "@/db/schema";
import { pick, resolveLocale } from "@/lib/locale";

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest){
  const locale = resolveLocale(request.nextUrl.searchParams.get('locale'));

  const rows = await db
    .select()
    .from(projects)
    .where(eq(projects.isPublished, true))
    .orderBy(asc(projects.sortOrder));

  const data = rows.map((row) => ({
    id: row.id,
    slug: row.slug,
    title: pick(locale, row.titleEn, row.titleId),
    category: pick(locale, row.categoryEn, row.categoryId),
    summary: pick(locale, row.summaryEn, row.summaryId),
    image: row.image,
    stack: row.stack,
  }));

  return NextResponse.json({ locale, data });

}
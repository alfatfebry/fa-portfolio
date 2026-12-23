import { db } from "@/db";
import { projects } from "@/db/schema";
import { error } from "console";

const data = [1, 2, 3, 4].map((n) => ({
  slug: `project-${n}`,
  titleEn: `Project ${n}`,
  titleId: `Proyek ${n}`,
  categoryEn: 'Website design',
  categoryId: 'Desain website',
  summaryEn: `Short summary of project ${n}.`,
  summaryId: `Ringkasan singkat proyek ${n}.`,
  stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
  sortOrder: n,
}))

async function main() {
  const inserted = await db
    .insert(projects)
    .values(data)
    .onConflictDoNothing()
    .returning({ slug: projects.slug });

  console.log(`Inserted ${inserted.length} of ${data.length} projects`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
})
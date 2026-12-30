import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getProjectForAdmin } from '@/features/projects/admin-queries';
import DeleteProjectButton from '@/features/projects/components/DeleteProjectButton';
import ProjectForm from '@/features/projects/components/ProjectForm';
import type { ProjectInput } from '@/features/projects/schema';
import { requireAdmin } from '@/lib/session';

export const metadata: Metadata = { title: 'Edit project' };

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();

  const id = Number((await params).id);
  if (!Number.isInteger(id) || id <= 0) notFound();

  const row = await getProjectForAdmin(id);
  if (!row) notFound();

  const values: ProjectInput = {
    slug: row.slug,
    titleEn: row.titleEn,
    titleId: row.titleId,
    categoryEn: row.categoryEn,
    categoryId: row.categoryId,
    summaryEn: row.summaryEn,
    summaryId: row.summaryId,
    contentEn: row.contentEn,
    contentId: row.contentId,
    image: row.image,
    stack: row.stack,
    repoUrl: row.repoUrl,
    liveUrl: row.liveUrl,
    sortOrder: row.sortOrder,
    isPublished: row.isPublished,
  };

  return (
    <main className='mx-auto max-w-3xl px-6 py-10 md:px-10'>
      <h1 className='text-3xl font-semibold'>Edit project</h1>
      <div className='mt-8'>
        <ProjectForm projectId={row.id} initialValues={values} />
      </div>

      <section className='mt-16 border-t border-foreground/15 pt-8'>
        <h2 className='mb-4 text-lg font-semibold'>Danger zone</h2>
        <DeleteProjectButton projectId={row.id} title={row.titleEn} />
      </section>
    </main>
  );
}

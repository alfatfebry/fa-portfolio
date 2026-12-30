import type { Metadata } from 'next';
import ProjectForm from '@/features/projects/components/ProjectForm';
import { requireAdmin } from '@/lib/session';

export const metadata: Metadata = { title: 'New Project' };
export default async function NewProjectPage() {
  await requireAdmin();

  return (
    <main className='mx-auto max-w-3xl px-6 py-10 md:px-10'>
      <h1 className='text-3xl font-semibold'>New Project</h1>
      <div className='mt-8'>
        <ProjectForm />
      </div>
    </main>
  );
}

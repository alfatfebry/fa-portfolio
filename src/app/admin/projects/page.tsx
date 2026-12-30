import type { Metadata } from 'next';
import Button from '@/components/ui/Button';
import { getAllProjectsForAdmin } from '@/features/projects/admin-queries';
import { requireAdmin } from '@/lib/session';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Projects' };
export const dynamic = 'force-dynamic';

const dateFormat = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium' });

export default async function AdminProjectsPage() {
  await requireAdmin();
  const rows = await getAllProjectsForAdmin();

  return (
    <main className='px-6 py-10 md:px-10'>
      <div className='flex items-center justify-between gap-4'>
        <h1 className='text-3xl font-semibold'>Projects</h1>
        <Button size='sm' href='/admin/projects/new'>
          New Projects
        </Button>
      </div>

      {rows.length === 0 ? (
        <p className='mt-10 text-foreground/70'>No projects yet.</p>
      ) : (
        <div className='mt-8 overflow-x-auto rounded-xl border border-foreground/15'>
          <table className='w-full min-w-xl text-left text-sm'>
            <thead className='border-b border-foreground/15 text-foreground/60'>
              <tr>
                <th scope='col' className='px-4 py-3 font-medium'>
                  Order
                </th>
                <th scope='col' className='px-4 py-3 font-medium'>
                  Title
                </th>
                <th scope='col' className='px-4 py-3 font-medium'>
                  Slug
                </th>
                <th scope='col' className='px-4 py-3 font-medium'>
                  Status
                </th>
                <th scope='col' className='px-4 py-3 font-medium'>
                  Created
                </th>
              </tr>
            </thead>

            <tbody>
              {rows.map((row) => (
                <tr
                  key={row.id}
                  className='border-b border-foreground/10 last:border-b-0'
                >
                  <td className='px-4 py-3'>{row.sortOrder}</td>
                  <td className='px-4 py-3'>
                    <Link
                      href={`/admin/projects/${row.id}`}
                      className='font-semibold transition-colors hover:text-accent'
                    >
                      {row.titleEn}
                    </Link>
                    <p className='text-foreground/60'>{row.titleId}</p>
                  </td>
                  <td className='px-4 py-4 text-foreground/70'>{row.slug}</td>
                  <td className='px-4 py-3'>
                    <span
                      className={`rounded-full px-2 py-1 text-xs font-semibold ${row.isPublished ? 'bg-green-500/20 text-green-300' : 'bg-foreground/10 text-foreground/70'}`}
                    >
                      {row.isPublished ? 'Published' : 'Draft'}
                    </span>
                  </td>
                  <td className='px-4 py-3 text-foreground/70'>
                    {dateFormat.format(row.createdAt)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}

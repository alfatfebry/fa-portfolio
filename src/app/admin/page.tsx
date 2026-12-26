import { requireAdmin } from '@/lib/session';

export default async function AdminPage() {
  const session = await requireAdmin();

  return (
    <main className='mx-auto max-w-6xl px-6 py-24'>
      <h1 className='text-3xl font-semibold'>Admin area</h1>
      <p className='mt-2 text-foreground/70'>
        Signed in as {session.user.email}
      </p>
    </main>
  );
}

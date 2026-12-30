import type { Metadata } from 'next';
import AdminNav from '@/features/admin/components/AdminNav';
import LogoutButton from '@/features/admin/components/LogoutButton';

export const metadata: Metadata = {
  title: { default: 'admin', template: '%s | Admin' },
  robots: { index: false, follow: false },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className='min-h-dvh md:grid md:grid-cols-[14rem-1fr]'>
      <aside className='flex flex-col gap-4 border-b border-foreground/10 p-4 md:gap-6 md:border-r md:border-b-0'>
        <p className='text-lg font-bold'>
          {' '}
          Kangfeb.<span className='text-accent'>admin</span>
        </p>
        <AdminNav />
        <div className='md:mx-auto'>
          <LogoutButton />
        </div>
      </aside>
      <div className='min-w-0'>{children}</div>
    </div>
  );
}

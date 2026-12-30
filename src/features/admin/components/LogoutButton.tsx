'use client';

import { useRouter } from 'next/navigation';
import { authClient } from '@/lib/auth-client';

export default function LogoutButton() {
  const router = useRouter();

  async function handleClick() {
    await authClient.signOut();
    router.push('/login');
    router.refresh();
  }

  return (
    <button
      type='button'
      onClick={handleClick}
      className='w-full cursor-pointer rounded-lg border border-foreground/20 px-3 py-2 text-sm font-semibold transition-colors hover:border-accent hover:text-accent'
    >
      Sign out
    </button>
  );
}

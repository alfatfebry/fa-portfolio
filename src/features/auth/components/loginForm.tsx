'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/Button';
import { authClient } from '@/lib/auth-client';

export default function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsPending(true);

    const formData = new FormData(event.currentTarget);
    const result = await authClient.signIn.email({
      email: String(formData.get('email')),
      password: String(formData.get('password')),
    });

    setIsPending(false);

    if (result.error) {
      setError('Invalid email or password');
      return;
    }

    router.push('/admin');
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
      <label className='flex flex-col gap-1 text-sm'>
        Email
        <input
          name='email'
          type='email'
          required
          autoComplete='email'
          className='rounded-lg border border-foreground/20 bg-transparent px-3 py-2 outline-none focus:border-accent'
        />
      </label>

      <label className='flex flex-col gap-1 text-sm'>
        Password
        <input
          name='password'
          type='password'
          required
          autoComplete='current-password'
          className='rounded-lg border border-foreground/20 bg-transparent px-3 py-2 outline-none focus:border-accent'
        />
      </label>

      {error && (
        <p role='alert' className='text-sm text-red-400'>
          {error}
        </p>
      )}

      <Button type='submit' disabled={isPending}>
        {isPending ? 'Signing in...' : 'Sign in'}
      </Button>
    </form>
  );
}

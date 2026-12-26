import type { Metadata } from 'next';
import LoginForm from '@/features/auth/components/loginForm';

export const metadata: Metadata = {
  title: 'login',
  robots: { index: false },
};

export default function LoginPage() {
  return (
    <main className='mx-auto flex min-h-[70dvh] max-w-sm flex-col justify-center px-6 py-24'>
      <h1 className='mb-8 text-3xl font-semibold'>Admin Login</h1>
      <LoginForm />
    </main>
  );
}

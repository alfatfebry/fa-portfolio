'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/Button';

interface DeleteProjectButtonProps {
  projectId: number;
  title: string;
}

export default function DeleteProjectButton({
  projectId,
  title,
}: DeleteProjectButtonProps) {
  const router = useRouter();
  const [isConfirming, setIsConfirming] = useState(false);
  const [isPending, setIspending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleDelete() {
    setIspending(true);
    setError(null);

    const response = await fetch(`/api/projects/${projectId}`, {
      method: 'DELETE',
    });
    setIspending(false);

    if (response.ok) {
      router.push('/admin/projects');
      router.refresh();
      return;
    }

    setError('Could not delete the project. Please try again');
  }

  if (!isConfirming) {
    return (
      <Button variant='danger' onClick={() => setIsConfirming(true)}>
        Delete Project
      </Button>
    );
  }

  return (
    <div className='flex flex-col gap-3'>
      <p className='text-sm'>
        Delete &quot;{title}&quot;? This cannot be undone.
      </p>
      <div className='flex gap-3'>
        <Button variant='danger' onClick={handleDelete} disabled={isPending}>
          {isPending ? 'Delete' : 'Yes, delete'}
        </Button>
        <Button
          variant='outline'
          onClick={() => setIsConfirming(false)}
          disabled={isPending}
        >
          Cancel
        </Button>
      </div>
      {error && (
        <p role='alert' className='text-sm text-red-400'>
          {error}
        </p>
      )}
    </div>
  );
}

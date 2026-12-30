'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/Button';
import { projectInputSchema, type ProjectInput } from '../schema';

type Errors = Record<string, string>;
type Issue = { field: string; message: string };

interface ProjectFormProps {
  // ← baru
  projectId?: number;
  initialValues?: ProjectInput;
}

const inputClass =
  'w-full rounded-lg border border-foreground/20 bg-transparent px-3 py-2 outline-none focus:border-accent';

function toErrors(issues: Issue[]) {
  const result: Errors = {};
  for (const issue of issues) {
    if (!result[issue.field]) result[issue.field] = issue.message;
  }
  return result;
}

function Field({
  label,
  hint,
  error,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className='flex flex-col gap-1 text-sm'>
      <span className='font-semibold'>{label}</span>
      {children}
      {hint && !error && <span className='text-foreground/60'>{hint}</span>}
      {error && (
        <span role='alert' className='text-red-400'>
          {error}
        </span>
      )}
    </label>
  );
}

export default function ProjectForm({
  projectId,
  initialValues,
}: ProjectFormProps) {
  const router = useRouter();
  const isEdit = projectId !== undefined; // ← baru
  const v = initialValues; // ← baru
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrors({});
    setFormError(null);

    const form = new FormData(event.currentTarget);
    const get = (name: string) => String(form.get(name) ?? '').trim();
    const orNull = (name: string) => get(name) || null;

    const candidate = {
      slug: get('slug'),
      titleEn: get('titleEn'),
      titleId: get('titleId'),
      categoryEn: get('categoryEn'),
      categoryId: get('categoryId'),
      summaryEn: get('summaryEn'),
      summaryId: get('summaryId'),
      contentEn: orNull('contentEn'),
      contentId: orNull('contentId'),
      image: v?.image ?? null, // ← berubah
      stack: get('stack')
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean),
      repoUrl: orNull('repoUrl'),
      liveUrl: orNull('liveUrl'),
      sortOrder: Number(get('sortOrder') || 0),
      isPublished: form.get('isPublished') === 'on',
    };

    const parsed = projectInputSchema.safeParse(candidate);
    if (!parsed.success) {
      setErrors(
        toErrors(
          parsed.error.issues.map((issue) => ({
            field: issue.path.join('.'),
            message: issue.message,
          }))
        )
      );
      return;
    }

    setIsPending(true);
    const response = await fetch(
      // ← berubah
      isEdit ? `/api/projects/${projectId}` : '/api/projects',
      {
        method: isEdit ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      }
    );
    setIsPending(false);

    if (response.ok) {
      router.push('/admin/projects');
      router.refresh();
      return;
    }

    const body = await response.json().catch(() => null);
    if (response.status === 409) {
      setErrors({ slug: 'Slug already exists' });
    } else if (body?.issues) {
      setErrors(toErrors(body.issues));
    } else {
      setFormError('Something went wrong. Please try again.');
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className='flex flex-col gap-6'>
      <Field
        label='Slug'
        hint='Used in the project URL, e.g. my-first-project'
        error={errors.slug}
      >
        <input name='slug' defaultValue={v?.slug} className={inputClass} />
      </Field>

      <div className='grid gap-6 md:grid-cols-2'>
        <Field label='Title (EN)' error={errors.titleEn}>
          <input
            name='titleEn'
            defaultValue={v?.titleEn}
            className={inputClass}
          />
        </Field>
        <Field label='Title (ID)' error={errors.titleId}>
          <input
            name='titleId'
            defaultValue={v?.titleId}
            className={inputClass}
          />
        </Field>
        <Field label='Category (EN)' error={errors.categoryEn}>
          <input
            name='categoryEn'
            defaultValue={v?.categoryEn}
            className={inputClass}
          />
        </Field>
        <Field label='Category (ID)' error={errors.categoryId}>
          <input
            name='categoryId'
            defaultValue={v?.categoryId}
            className={inputClass}
          />
        </Field>
        <Field label='Summary (EN)' error={errors.summaryEn}>
          <textarea
            name='summaryEn'
            rows={3}
            defaultValue={v?.summaryEn}
            className={inputClass}
          />
        </Field>
        <Field label='Summary (ID)' error={errors.summaryId}>
          <textarea
            name='summaryId'
            rows={3}
            defaultValue={v?.summaryId}
            className={inputClass}
          />
        </Field>
        <Field label='Content (EN)' hint='Optional' error={errors.contentEn}>
          <textarea
            name='contentEn'
            rows={6}
            defaultValue={v?.contentEn ?? ''}
            className={inputClass}
          />
        </Field>
        <Field label='Content (ID)' hint='Optional' error={errors.contentId}>
          <textarea
            name='contentId'
            rows={6}
            defaultValue={v?.contentId ?? ''}
            className={inputClass}
          />
        </Field>
      </div>

      <Field
        label='Tech stack'
        hint='Separate with commas, e.g. Next.js, TypeScript'
        error={errors.stack}
      >
        <input
          name='stack'
          defaultValue={v?.stack.join(', ')}
          className={inputClass}
        />
      </Field>

      <div className='grid gap-6 md:grid-cols-2'>
        <Field label='Repository URL' hint='Optional' error={errors.repoUrl}>
          <input
            name='repoUrl'
            defaultValue={v?.repoUrl ?? ''}
            className={inputClass}
          />
        </Field>
        <Field label='Live URL' hint='Optional' error={errors.liveUrl}>
          <input
            name='liveUrl'
            defaultValue={v?.liveUrl ?? ''}
            className={inputClass}
          />
        </Field>
      </div>

      <div className='grid items-end gap-6 md:grid-cols-2'>
        <Field
          label='Sort order'
          hint='Lower numbers appear first'
          error={errors.sortOrder}
        >
          <input
            name='sortOrder'
            type='number'
            defaultValue={v?.sortOrder ?? 0}
            className={inputClass}
          />
        </Field>
        <label className='flex items-center gap-2 text-sm font-semibold'>
          <input
            name='isPublished'
            type='checkbox'
            defaultChecked={v?.isPublished ?? true}
            className='h-4 w-4 accent-accent'
          />
          Published
        </label>
      </div>

      {formError && (
        <p role='alert' className='text-sm text-red-400'>
          {formError}
        </p>
      )}

      <div>
        <Button type='submit' disabled={isPending}>
          {isPending ? 'Saving...' : isEdit ? 'Save changes' : 'Create project'}
        </Button>
      </div>
    </form>
  );
}

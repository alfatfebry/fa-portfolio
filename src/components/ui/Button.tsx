import React from 'react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'danger'
  | 'ghost'
  | 'circle';

type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
}

const base =
  'relative flex cursor-pointer items-center justify-center gap-3 overflow-hidden rounded-[.3rem] font-semibold tracking-[.5px] transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-60 inline-block';

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-accent text-white hover:bg-[#1d4ed8]',
  secondary: 'bg-white text-[#141414] hover:bg-[#1d4ed8]',
  ghost: 'bg-white/20 text-white hover:bg-[#1d4ed8]',
  circle:
    'aspect-square rounded-full bg-white/20 text-white hover:bg-[#1d4ed8]',
  outline: 'border border-white/40 text-white hover:bg-white/10',
  danger: 'bg-red-600 text-white hover:bg-red-700',
};

const sizes: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-8 py-4 text-[1.2rem]',
  lg: 'px-10 py-6 text-2xl',
};

const borderLines = [
  'top-0 left-0 h-0.5 w-full bg-linear-to-l animate-border-top',
  'top-0 right-0 h-full w-0.5 bg-linear-to-t animate-border-right',
  'bottom-0 left-0 h-0.5 w-full bg-linear-to-r animate-border-bottom',
  'top-0 left-0 h-full w-0.5 bg-linear-to-b animate-border-left',
];

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  href,
  ...props
}: ButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className);

  const content = (
    <>
      {borderLines.map((line) => (
        <span
          key={line}
          aria-hidden='true'
          className={cn('absolute from-transparent to-[#00a2ff]]', line)}
        />
      ))}
      {children}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {borderLines.map((line) => (
          <span
            key={line}
            aria-hidden='true'
            className={cn('absolute from-transparent to-[#00a2ff]', line)}
          />
        ))}
        {content}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {borderLines.map((line) => (
        <span
          key={line}
          aria-hidden='true'
          className={cn('absolute from-transparent to-[#00a2ff]', line)}
        />
      ))}
      {content}
    </button>
  );
}

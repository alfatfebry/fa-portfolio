'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { adminNav } from '../nav';

export default function AdminNav() {
  const pathname = usePathname();

  return (
    <nav aria-label='Admin' className='flex gap-1 md:flex-col'>
      {adminNav.map((item) => {
        const isActive =
          item.href === '/admin'
            ? pathname === '/admin'
            : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? 'page' : undefined}
            className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
              isActive
                ? 'bg-foreground text-background'
                : 'text-foreground/70 hover:bg-foreground/10 hover:text-foreground'
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

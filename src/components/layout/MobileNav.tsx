'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  ArrowLeftRight,
  Wallet,
  History,
  Settings,
} from 'lucide-react';

export function MobileNav() {
  const pathname = usePathname();

  const bottomNavItems = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Transaksi', href: '/transactions', icon: ArrowLeftRight },
    { name: 'Kantong', href: '/pockets', icon: Wallet },
    { name: 'Riwayat', href: '/history', icon: History },
    { name: 'Pengaturan', href: '/settings', icon: Settings },
  ];

  return (
    <nav
      aria-label="Navigasi Mobile"
      className="fixed bottom-0 left-0 right-0 z-30 flex h-16 items-center justify-around border-t border-zinc-200/80 bg-white/95 px-2 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-900/95 lg:hidden shadow-lg"
    >
      {bottomNavItems.map((item) => {
        const isActive =
          pathname === item.href ||
          (item.href !== '/dashboard' && pathname.startsWith(item.href));
        const Icon = item.icon;
        return (
          <Link
            key={item.name}
            href={item.href}
            className={cn(
              'flex flex-1 flex-col items-center justify-center py-1 text-[10px] font-semibold transition-colors min-h-[44px]',
              isActive
                ? 'text-blue-600 dark:text-blue-400 font-bold'
                : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200'
            )}
          >
            <Icon className={cn('h-5 w-5 mb-0.5', isActive && 'stroke-[2.5] text-blue-600 dark:text-blue-400')} />
            <span>{item.name}</span>
          </Link>
        );
      })}
    </nav>
  );
}

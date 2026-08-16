'use client';

import * as React from 'react';
import { AppSidebar } from './AppSidebar';
import { AppHeader } from './AppHeader';
import { MobileNav } from './MobileNav';
import { FinanceProvider } from '@/context/FinanceContext';

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <FinanceProvider>
      <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 flex">
        {/* Desktop Sidebar (Only visible on lg+) */}
        <AppSidebar />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col lg:pl-64 min-w-0 pb-20 lg:pb-10">
          <AppHeader />
          <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto animate-fade-in">
            {children}
          </main>
        </div>

        {/* Mobile & Tablet App Navigation Bar */}
        <MobileNav />
      </div>
    </FinanceProvider>
  );
}

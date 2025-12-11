'use client';

import { SidebarTrigger, useSidebar } from '@/components/ui/sidebar';
import { UserNav } from '@/components/app/user-nav';

export function Header() {
  const { toggleSidebar } = useSidebar();
  return (
    <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6 lg:px-8">
      <div>
        <SidebarTrigger />
      </div>
      <div className="flex w-full items-center justify-end">
        <UserNav />
      </div>
    </header>
  );
}

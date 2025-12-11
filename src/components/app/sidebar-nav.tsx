'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bot, Columns, LayoutDashboard, Users, CheckSquare } from 'lucide-react';
import {
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  useSidebar,
} from '@/components/ui/sidebar';

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/tasks/by-status', icon: Columns, label: 'Tasks by Status' },
  { href: '/tasks/by-employee', icon: Users, label: 'Tasks by Employee' },
  { href: '/employees', icon: Users, label: 'Employees' },
  { href: '/ai-assistant', icon: Bot, label: 'AI Assistant' },
];

export function SidebarNav() {
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();

  return (
    <>
      <SidebarHeader>
        <Link href="/dashboard" className="flex items-center gap-2">
          <CheckSquare className="size-7 text-primary" />
          <span className="text-lg font-semibold text-foreground">TaskMaster Pro</span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} onClick={() => setOpenMobile(false)}>
                <SidebarMenuButton
                  isActive={pathname.startsWith(item.href)}
                  tooltip={item.label}
                  className="justify-start"
                >
                  <item.icon className="size-4" />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </>
  );
}

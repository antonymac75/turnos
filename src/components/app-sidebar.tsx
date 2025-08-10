"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Users, Bot, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import AppIcon from './app-icon';

const navItems = [
  { href: '/', label: 'Panel', icon: LayoutDashboard },
  { href: '/employees', label: 'Empleados', icon: Users },
  { href: '/generate', label: 'Generar Horario', icon: Bot },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 flex-shrink-0 h-screen flex flex-col bg-card border-r">
      <div className="h-16 flex items-center px-6 border-b">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <AppIcon className="w-6 h-6" />
          <span>ShiftSync Pro</span>
        </Link>
      </div>
      <nav className="flex-1 px-4 py-4 space-y-1">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href}>
            <Button
              variant={pathname === item.href ? 'secondary' : 'ghost'}
              className="w-full justify-start gap-2"
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Button>
          </Link>
        ))}
      </nav>
      <div className="mt-auto p-4 border-t">
          <div className="flex items-center gap-3">
             <Avatar className="h-9 w-9">
                <AvatarImage src="https://placehold.co/40x40.png" alt="Admin" data-ai-hint="manager portrait"/>
                <AvatarFallback>A</AvatarFallback>
            </Avatar>
            <div className='w-full overflow-hidden'>
                <p className="text-sm font-medium leading-none truncate">Admin</p>
                <p className="text-xs text-muted-foreground leading-none truncate">manager@shiftsync.pro</p>
            </div>
          </div>
      </div>
    </aside>
  );
}

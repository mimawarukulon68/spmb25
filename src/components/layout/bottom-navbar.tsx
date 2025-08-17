'use client';

import React from 'react';
import { usePathname, useRouter } from 'next/navigation';
import {
  Home as HomeIcon,
  Book,
  FileSignature,
  ClipboardList,
  Phone,
} from 'lucide-react';

import { cn } from '@/lib/utils';

export function BottomNavbar() {
  const router = useRouter();
  const pathname = usePathname();

  const navItems = [
    { name: 'Beranda', path: '/', icon: HomeIcon },
    { name: 'Panduan', path: '#', icon: Book },
    { name: 'Formulir', path: '/formulir', icon: FileSignature },
    { name: 'Hasil SPMB', path: '#', icon: ClipboardList },
    { name: 'Kontak', path: '#', icon: Phone },
  ];

  const activeTab = navItems.find((item) => {
      if (item.path === '/') return pathname === '/';
      return pathname.startsWith(item.path);
  })?.name;

  const createRipple = (event: React.MouseEvent<HTMLButtonElement>) => {
    const button = event.currentTarget;
    if (!button.classList.contains('nav-item')) return;
    const ripple = document.createElement('span');
    ripple.classList.add('ripple');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${event.clientY - rect.top - size / 2}px`;
    button.appendChild(ripple);
    setTimeout(() => ripple.remove(), 900);
  };

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>, path: string) => {
    createRipple(event);
    if (path.startsWith('/')) {
        router.push(path);
    }
  };

  return (
    <nav className="fixed bottom-0 left-1/2 z-50 h-[57px] w-full max-w-3xl -translate-x-1/2 transform border-t bg-background shadow-lg overflow-hidden">
      <div className="flex h-full items-center justify-around">
        {navItems.map((item) => {
          const isActive = activeTab === item.name;
          const IconComponent = item.icon;
          return (
            <button
              key={item.name}
              onClick={(e) => handleClick(e, item.path)}
              className={cn(
                'nav-item flex h-full cursor-pointer flex-col items-center justify-center gap-1 px-2 py-1 transition-colors duration-200',
                isActive ? 'text-primary' : 'text-muted-foreground',
                'hover:text-primary active:scale-95 active:text-primary transition-transform'
              )}
            >
              <div className="relative z-10 flex flex-col items-center justify-center">
                <div className="flex h-6 w-6 items-center justify-center">
                  {IconComponent && (
                     <IconComponent className="h-5 w-5" />
                  )}
                </div>
                <span className="block whitespace-nowrap text-[11px] font-semibold leading-3">
                  {item.name}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

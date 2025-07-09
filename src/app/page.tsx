'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faHome,
  faBook,
  faFileSignature,
  faClipboardList,
  faSquarePhoneFlip,
} from '@fortawesome/free-solid-svg-icons';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

// Bottom Navbar Component
const BottomNavbar = () => {
  const [activeTab, setActiveTab] = useState('Beranda');

  const navItems = [
    { name: 'Beranda', path: '#', icon: faHome },
    { name: 'Panduan', path: '#', icon: faBook },
    { name: 'Formulir', path: '#', icon: faFileSignature },
    { name: 'Hasil SPMB', path: '#', icon: faClipboardList },
    { name: 'Kontak', path: '#', icon: faSquarePhoneFlip },
  ];

  const createRipple = (event: React.MouseEvent<HTMLButtonElement>) => {
    const button = event.currentTarget;

    // Prevent ripple on non-nav-item clicks if any
    if (!button.classList.contains('nav-item')) return;

    const ripple = document.createElement('span');
    ripple.classList.add('ripple');

    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${event.clientY - rect.top - size / 2}px`;

    // Ensure ripple is appended to the button itself
    button.appendChild(ripple);
    setTimeout(() => ripple.remove(), 900);
  };


  const handleClick = (event: React.MouseEvent<HTMLButtonElement>, name: string) => {
    setActiveTab(name);
    createRipple(event);
  };

  return (
    <nav className="fixed bottom-0 left-1/2 z-50 h-[57px] w-full max-w-md -translate-x-1/2 transform border-t bg-background shadow-lg overflow-hidden md:max-w-3xl">
      <div className="flex h-full items-center justify-around">
        {navItems.map((item) => {
          const isActive = activeTab === item.name;
          return (
            <button
              key={item.name}
              onClick={(e) => handleClick(e, item.name)}
              className={cn(
                'nav-item flex h-full cursor-pointer flex-col items-center justify-center gap-1 px-2 py-1 transition-colors duration-200',
                isActive ? 'text-primary' : 'text-muted-foreground'
              )}
            >
              <div className="relative z-10 flex flex-col items-center justify-center">
                <div className="flex h-6 w-6 items-center justify-center">
                  {item.icon && (
                     <FontAwesomeIcon
                        icon={item.icon}
                        style={{
                          fontSize: '20px',
                          height: item.name === 'Kontak' ? '23px' : '20px',
                        }}
                      />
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


// Main Page Component
const Home = () => {
  const schoolLogoUrl = 'https://ik.imagekit.io/mimawaru/LogoKemenag.png';
  const heroBackgroundUrl = 'https://ik.imagekit.io/mimawaru/MIRT.jpg';

  return (
    <div className="relative mx-auto min-h-screen max-w-md bg-background text-foreground md:max-w-3xl">
      {/* Hero Section */}
      <div className="flex h-[calc(100dvh-57px)] flex-col">
        <div className="relative flex flex-1 flex-col items-center justify-center rounded-br-[56px] px-3 py-4 pb-8 shadow-md sm:rounded-br-[100px] sm:pb-4">
          {/* Background Image and Gradient Overlay */}
          <Image
            src={heroBackgroundUrl}
            alt="Hero Background"
            fill
            className="rounded-br-[56px] sm:rounded-br-[100px] object-cover"
            data-ai-hint="school children"
            priority
          />
          <div className="absolute inset-0 rounded-br-[56px] bg-gradient-to-t from-primary/80 via-primary/60 to-primary/10 sm:rounded-br-[100px]"></div>

          {/* Content */}
          <div className="relative flex w-full max-w-md flex-col items-center gap-4 px-4 md:max-w-3xl">
            {/* Logo */}
            <div className="mb-0 sm:mb-0">
              <Image
                src={schoolLogoUrl}
                alt="Logo MI Ma'arif Roudlotut Tholibin"
                width={96}
                height={96}
                className="shadow-lg w-24 h-24 object-contain"
                data-ai-hint="school logo"
              />
            </div>

            {/* Header Text */}
            <div className="flex flex-col items-center gap-3 text-center sm:gap-2">
              <div className="flex flex-col items-center sm:items-center sm:justify-center">
                <h1 className="text-lg font-medium leading-7 text-white">
                  Selamat Datang di
                </h1>
                <h2 className="my-1 text-4xl font-bold leading-tight text-white sm:my-0 sm:text-[36px] sm:leading-[45px]">
                  Portal SPMB
                </h2>
                <h3 className="text-lg font-medium leading-7 text-gray-100">
                  MI Ma'arif Roudlotut Tholibin
                </h3>
                <h4 className="text-lg font-medium leading-7 text-white">
                  Warukulon
                </h4>
              </div>
              <div className="h-px w-20 bg-white/50"></div>
              <span className="mx-auto block w-full text-center text-sm font-medium italic leading-6 text-white sm:w-auto">
                <span>
                  Membentuk Generasi Ahlusunnah wal Jama'ah yang Berakhlakul
                  Karimah, Berprestasi, dan Cinta NKRI
                </span>
              </span>
            </div>

            {/* Action Buttons */}
            <div className="mt-2 flex flex-row gap-4 sm:gap-8">
              <Button
                size="lg"
                className="rounded-lg border-2 border-[hsl(45deg_85%_65%_/_70%)] bg-primary shadow-lg hover:scale-103 active:scale-98 transition-all duration-200 hover:shadow-xl"
              >
                Daftar Sekarang
              </Button>
              <Button
                variant="secondary"
                size="lg"
                className="rounded-lg border-2 border-[hsl(140deg_98%_98%_/_80%)] shadow-lg hover:scale-103 active:scale-98 transition-all duration-200 hover:shadow-xl"
              >
                Login SPMB
              </Button>
            </div>
          </div>
        </div>

        {/* Information Section */}
        <div className="px-3 py-4">
          <Card className="mx-auto w-full max-w-md border-primary/40 shadow-lg md:max-w-3xl">
            <CardContent className="flex flex-col items-center p-4">
              <p className="text-center text-sm font-medium text-muted-foreground">
                Panduan & Informasi selengkapnya seputar
                <br />
                SPMB MI Roudlotut Tholibin Warukulon
                <br />
                TP 2025/2026
              </p>
              <div className="mt-2 sm:mt-4">
                <Button
                  variant="outline"
                  size="lg"
                  className="rounded-lg border-2 border-primary text-primary shadow-md hover:scale-103 active:scale-98 transition-all duration-200 hover:shadow-xl"
                >
                  Baca Selengkapnya
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <BottomNavbar />
    </div>
  );
};

export default Home;

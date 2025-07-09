'use client';

import { RegistrationForm } from '@/components/forms/registration-form';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';

export default function FormulirPage() {
  return (
    <div className="relative mx-auto min-h-screen max-w-3xl bg-background text-foreground">
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center">
          <Link href="/" className="flex items-center gap-2 text-sm font-medium text-primary hover:underline">
            <ChevronLeft className="h-4 w-4" />
            Kembali ke Beranda
          </Link>
        </div>
      </header>
      <main className="flex flex-col items-center justify-center p-4">
        <div className="w-full">
            <h1 className="text-3xl font-bold text-center mb-2">Formulir Pendaftaran Siswa Baru</h1>
            <p className="text-center text-muted-foreground mb-8">
                MI Ma'arif Roudlotut Tholibin Warukulon TP. 2025/2026
            </p>
            <RegistrationForm />
        </div>
      </main>
    </div>
  );
}

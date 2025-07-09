'use client';

import { RegistrationForm } from '@/components/forms/registration-form';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';

export default function FormulirPage() {
  return (
    <>
      <main className="flex flex-col items-center justify-center p-4">
        <div className="w-full">
            <h1 className="text-3xl font-bold text-center mb-2">Formulir Pendaftaran Siswa Baru</h1>
            <p className="text-center text-muted-foreground mb-8">
                MI Ma'arif Roudlotut Tholibin Warukulon TP. 2025/2026
            </p>
            <RegistrationForm />
        </div>
      </main>
    </>
  );
}

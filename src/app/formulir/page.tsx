'use client';

import { RegistrationForm } from '@/components/forms/registration-form';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';

export default function FormulirPage() {
  return (
    <>
      <main className="flex flex-1 flex-col items-center">
      <div className="bg-primary text-white p-6 w-full flex-shrink-0">
        <h1 className="text-2xl font-bold text-center">Formulir Pendaftaran</h1>
        <p className="text-center mt-2 text-primary-foreground/80">MI Roudlotut Tholibin Warukulon</p>
      </div>
      <div className="w-full px-2 md:px-4 flex justify-center flex-1">
         <RegistrationForm />
      </div>
      <div className="py-4 flex-shrink-0">
        <p className="text-center text-sm text-muted-foreground">
          MI Roudlotut Tholibin Warukulon © {new Date().getFullYear()}
        </p>
      </div>
      </main>
    </>
  );
}

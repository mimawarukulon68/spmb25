'use client';

import { RegistrationForm } from '@/components/forms/registration-form';

export default function FormulirPage() {
  return (
    <>
      <header className="bg-primary text-white p-6 w-full flex-shrink-0">
        <h1 className="text-2xl font-bold text-center">Formulir Pendaftaran</h1>
        <p className="text-center mt-2 text-primary-foreground/80">
          MI Roudlotut Tholibin Warukulon
        </p>
      </header>
      <main className="w-full px-2 md:px-4 flex justify-center flex-1">
        <RegistrationForm />
      </main>
      <footer className="py-4 flex-shrink-0">
        <p className="text-center text-sm text-muted-foreground">
          MI Roudlotut Tholibin Warukulon © {new Date().getFullYear()}
        </p>
      </footer>
    </>
  );
}

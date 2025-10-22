import type { Metadata } from 'next';
import { Poppins } from 'next/font/google'; // Import Poppins
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { BottomNavbar } from '@/components/layout/bottom-navbar';

// Setup fonts using next/font
const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'], // Specify weights you need
  variable: '--font-poppins',
});

export const metadata: Metadata = {
  title: 'SPMB MIRT',
  description: 'Sistem Penerimaan Murid Baru MI Roudlotut Tholibin Warukulon Tahun Pelajaran 2024/2025',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable}`} suppressHydrationWarning>
      <head />
      <body className="font-body antialiased">
        <div className="mx-auto min-h-[100dvh] max-w-3xl bg-background text-foreground pb-[57px] flex flex-col">
          {children}
        </div>
        <BottomNavbar />
        <Toaster />
      </body>
    </html>
  );
}

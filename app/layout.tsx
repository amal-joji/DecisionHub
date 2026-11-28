import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { GDSSProvider } from '@/lib/store';
import { ToastProvider } from '@/components/ui/Toast';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'DECISIONHUB | Group Decision Support System (GDSS)',
  description:
    'Collaborative Project Selection & Decision Intelligence platform for multi-criteria management decision-making.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-slate-50 text-slate-900 min-h-screen antialiased`}>
        <GDSSProvider>
          <ToastProvider>{children}</ToastProvider>
        </GDSSProvider>
      </body>
    </html>
  );
}

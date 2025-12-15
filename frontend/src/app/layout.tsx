import { Toaster } from '@/components/ui/sonner';
import { ReactQueryProvider } from '@/providers/ReactQueryProvider';
import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ManageSmartr',
  description:
    'ManageSmartr is a web-based platform designed to replace the current email-driven process for ordering, tracking, and managing steel wall deliveries',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" type="image/x-icon" />
        <link rel="shortcut icon" href="/favicon.ico" type="image/x-icon" />
      </head>
      <body className="antialiased">
        <ReactQueryProvider>
          <div className="h-dvh overflow-scroll">{children}</div>
          <Toaster position="top-center" />
        </ReactQueryProvider>
      </body>
    </html>
  );
}

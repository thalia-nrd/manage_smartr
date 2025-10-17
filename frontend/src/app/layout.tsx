import type { Metadata } from 'next';
import './globals.css';
import { ReactQueryProvider } from '@/providers/ReactQueryProvider';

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
    <ReactQueryProvider>
      <html lang="en">
        <body className="antialiased">
          <div className="h-dvh overflow-scroll">{children}</div>
        </body>
      </html>
    </ReactQueryProvider>
  );
}

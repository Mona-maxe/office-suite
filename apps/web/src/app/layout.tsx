import type { Metadata } from 'next';
import { Providers } from '@/providers/theme-provider';
import { Toaster } from 'sonner';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: {
    default: 'OmniSuite — منصة المكتب المتكاملة',
    template: '%s | OmniSuite',
  },
  description: 'منصة ويب متكاملة تجمع أدوات Word وExcel وPowerPoint والبريد الإلكتروني والتقويم في مكان واحد مع ذكاء اصطناعي مدمج',
  keywords: ['office', 'word', 'excel', 'powerpoint', 'email', 'calendar', 'ai', 'arabic'],
  authors: [{ name: 'OmniSuite' }],
  creator: 'OmniSuite',
  metadataBase: new URL('https://omnisuite.com'),
  openGraph: {
    type: 'website',
    locale: 'ar_SA',
    url: 'https://omnisuite.com',
    title: 'OmniSuite — منصة المكتب المتكاملة',
    description: 'بديل كامل لـ Microsoft 365 و Google Workspace',
    siteName: 'OmniSuite',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'OmniSuite — منصة المكتب المتكاملة',
    description: 'بديل كامل لـ Microsoft 365 و Google Workspace',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#2563eb" />
      </head>
      <body className="min-h-screen bg-background font-arabic antialiased">
        <Providers>
          {children}
          <Toaster
            position="top-center"
            richColors
            closeButton
            dir="rtl"
            toastOptions={{
              style: {
                fontFamily: 'Tajawal, sans-serif',
                direction: 'rtl',
              },
            }}
          />
        </Providers>
      </body>
    </html>
  );
}

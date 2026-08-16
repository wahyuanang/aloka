import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/providers/ThemeProvider';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#09090b' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: {
    default: 'Aloka Finance — Aplikasi Pengelola & Catatan Keuangan Pribadi',
    template: '%s | Aloka Finance',
  },
  description:
    'Aplikasi personal finance tracker modern untuk mencatat pemasukan, pengeluaran, kantong dana (pockets), tabungan, dan arus kas harian secara cerdas, aman, dan terukur.',
  applicationName: 'Aloka Finance',
  authors: [{ name: 'Aloka Finance Team' }],
  generator: 'Next.js',
  keywords: [
    'Aloka Finance',
    'Personal Finance App',
    'Aplikasi Keuangan Pribadi',
    'Catat Pemasukan Pengeluaran',
    'Kantong Dana',
    'Budget Tracker',
    'Kalkulator Tabungan',
    'Supabase Finance',
  ],
  creator: 'Aloka',
  publisher: 'Aloka Finance',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: 'https://aloka.app',
    title: 'Aloka Finance — Personal Finance & Pocket Tracker',
    description:
      'Kelola keuangan pribadi, pantau alokasi kantong dana custom, dan raih target tabungan Anda dengan mudah.',
    siteName: 'Aloka Finance',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aloka Finance — Personal Finance & Pocket Tracker',
    description:
      'Kelola keuangan pribadi, pantau alokasi kantong dana custom, dan raih target tabungan Anda dengan mudah.',
  },
  icons: {
    icon: [
      { url: '/images/logoo.png', type: 'image/png' },
      { url: '/favicon.png', type: 'image/png' },
      { url: '/favicon.ico' },
    ],
    shortcut: '/images/logoo.png',
    apple: '/images/logoo.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" suppressHydrationWarning className={inter.variable}>
      <head>
        <link rel="icon" href="/images/logoo.png" type="image/png" />
        <link rel="shortcut icon" href="/images/logoo.png" type="image/png" />
        <link rel="apple-touch-icon" href="/images/logoo.png" />
      </head>
      <body className="min-h-screen bg-zinc-50 font-sans antialiased text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50 selection:bg-blue-500 selection:text-white">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import SchemaMarkup from '@/components/SchemaMarkup';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const viewport: Viewport = {
  themeColor: '#4f46e5',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://pie-chart-maker.org'),
  title: 'Pie Chart Maker – Free Pie Chart Generator (No Sign Up)',
  description:
    'Create stunning pie charts and donut charts online for free with no sign up required. 100% private, instant client-side generation, and high-res PNG / vector SVG downloads without watermarks.',
  keywords: [
    'pie chart maker',
    'pie chart maker no sign up',
    'pie chart generator',
    'free pie chart creator',
    'online donut chart maker',
    'create pie chart online',
    'make a pie chart free',
    'no watermark pie chart',
    'custom pie chart tool',
    'svg pie chart maker',
    'instant pie chart generator',
  ],
  authors: [{ name: 'Pie Chart Maker Team', url: 'https://pie-chart-maker.org' }],
  creator: 'Pie Chart Maker',
  publisher: 'Pie Chart Maker',
  alternates: {
    canonical: 'https://pie-chart-maker.org',
  },
  openGraph: {
    title: 'Pie Chart Maker – Free Pie Chart Generator (No Sign Up)',
    description:
      'Create and download beautiful, publication-ready pie and donut charts in seconds. No account required, 100% free with zero watermarks.',
    url: 'https://pie-chart-maker.org',
    siteName: 'Pie Chart Maker',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: 'https://pie-chart-maker.org/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Pie Chart Maker - Free Online Generator',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pie Chart Maker – Free Pie Chart Generator (No Sign Up)',
    description:
      'Instantly generate pie charts and donut charts with no sign up. Free vector SVG and high-resolution PNG exports without watermarks.',
    images: ['https://pie-chart-maker.org/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} scroll-smooth`}
    >
      <head>
        <SchemaMarkup />
      </head>
      <body className="min-h-screen flex flex-col bg-slate-50/50 text-slate-900 antialiased font-sans">
        {children}
      </body>
    </html>
  );
}

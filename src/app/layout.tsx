import type { Metadata, Viewport } from 'next';
import { Fraunces, Inter, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import { ThemeProvider } from '@/components/ThemeProvider';
import PageTransition from '@/components/PageTransition';

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
  style: ['normal', 'italic'],
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  weight: ['400', '500', '600'],
  subsets: ['latin'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FFFFFF' },
    { media: '(prefers-color-scheme: dark)', color: '#0A0A0A' },
  ],
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://www.primecorebilling.com'),
  title: {
    default: 'PrimeCore Medical Billing — Revenue Cycle Management Partner',
    template: '%s | PrimeCore Medical Billing',
  },
  description:
    'PrimeCore Medical Billing is a New York-based revenue cycle management partner delivering 95%+ clean claim rates, 28 average days in A/R, and transparent, measurable collections growth.',
  keywords: [
    'Medical Billing New York',
    'Revenue Cycle Management NY',
    'Medical Coding AAPC',
    'Denial Management Medical Billing',
    'Physician Practice Billing',
    'RCM Partner New York',
    'Clean Claim Rate',
    'Medical Billing Services NYC',
  ],
  authors: [{ name: 'PrimeCore Medical Billing' }],
  creator: 'PrimeCore Medical Billing',
  publisher: 'PrimeCore Medical Billing LLC',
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
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.primecorebilling.com',
    siteName: 'PrimeCore Medical Billing',
    title: 'PrimeCore Medical Billing — Revenue Cycle Management',
    description:
      'New York-based revenue cycle management partner delivering 95%+ clean claim rates and transparent, measurable collections growth.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'PrimeCore Medical Billing Ledger & Performance',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PrimeCore Medical Billing — Revenue Cycle Management',
    description:
      'Certified coders, transparent reporting, and a 95%+ clean claim rate for medical practices.',
    images: ['/og-image.png'],
  },
  alternates: {
    canonical: 'https://www.primecorebilling.com',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fraunces.variable} ${inter.variable} ${ibmPlexMono.variable} scroll-smooth`}
    >
      <head>
        <JsonLd />
      </head>
      <body className="bg-paper text-ink dark:bg-ink dark:text-paper font-sans antialiased min-h-screen flex flex-col selection:bg-gold selection:text-ink transition-colors duration-200">
        {/* Accessibility Skip Link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-50 px-4 py-2 bg-gold text-ink font-bold text-xs rounded-sm shadow-xl focus:outline-none focus:ring-2 focus:ring-ink"
        >
          Skip to main content
        </a>

        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange={false}
        >
          <Header />
          <main id="main-content" className="flex-grow pt-20">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}

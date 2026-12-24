import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import LenisProvider from '@/components/motion/LenisProvider';
import PagePreloader from '@/components/motion/PagePreloader';
import SiteTextReveal from '@/components/motion/SiteTextReveal';
import JsonLd from '@/components/ui/JsonLd';
import { BASE_URL, generateLocalBusinessSchema } from '@/lib/seo';

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'Dr. Marcelo de Souza Bezerra | Odontologia em Manaus',
    template: '%s',
  },
  description:
    'Atendimento odontológico em Manaus: implantes dentários, aparelhos ortodônticos e atendimento domiciliar. Agende: +55 92 99265-6280.',
  keywords: [
    'Dr. Marcelo de Souza Bezerra',
    'Consultório odontológico em Manaus',
    'implantes dentários',
    'odontologia domiciliar',
    'aparelhos ortodônticos',
  ],
  authors: [{ name: 'Dr. Marcelo de Souza Bezerra' }],
  icons: {
    icon: [
      { url: '/marcelo-logo.png', type: 'image/png' },
    ],
    shortcut: [{ url: '/marcelo-logo.png', type: 'image/png' }],
    apple: [{ url: '/marcelo-logo.png', sizes: '180x180', type: 'image/png' }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-paper text-forest-ink min-h-screen flex flex-col selection:bg-[#F2FAFD] selection:text-[#17233D]">
        <PagePreloader />
        <SiteTextReveal />
        <JsonLd data={generateLocalBusinessSchema()} />
        <a href="#main-content" className="skip-link">
          Ir para o conteúdo principal
        </a>
        <LenisProvider>
          <Navbar />
          <main id="main-content" className="flex-grow pt-[88px] sm:pt-[100px] md:pt-[112px]">
            {children}
          </main>
          <Footer />
        </LenisProvider>
      </body>
    </html>
  );
}


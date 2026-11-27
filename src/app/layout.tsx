import type { Metadata, Viewport } from 'next';
import {
  Anton,
  Bangers,
  Permanent_Marker,
  Plus_Jakarta_Sans,
  Space_Mono,
} from 'next/font/google';
import './globals.css';

const anton = Anton({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-display',
});

const bangers = Bangers({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-comic',
});

const marker = Permanent_Marker({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-marker',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-sans',
});

const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  display: 'swap',
  variable: '--font-mono',
});

export const viewport: Viewport = {
  themeColor: '#F7F1E5',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'COMICVERSE® FREESTYLE — ¡El Cómic Sale a la Calle! | Festival de Cómic, Fanzine, Manga y Arte Urbano',
  description:
    'Dos días de ilustración, manga, cosplay, videojuegos y cultura pop sin límites. Un festival creado por artistas para personas que aman el cómic.',
  openGraph: {
    title: 'COMICVERSE® FREESTYLE — ¡El Cómic Sale a la Calle!',
    description:
      'Festival independiente de cómic, fanzines, manga, ilustración, cosplay y cultura urbana.',
    type: 'website',
    locale: 'es_ES',
    siteName: 'COMICVERSE Freestyle Festival',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const eventJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Festival',
    name: 'COMICVERSE FREESTYLE — Festival Independiente de Cómic, Manga, Fanzine y Cultura Pop',
    description:
      'Dos días de ilustración, manga, cosplay, videojuegos y cultura pop sin límites.',
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  };

  return (
    <html
      lang="es"
      className={`scroll-smooth ${anton.variable} ${bangers.variable} ${marker.variable} ${jakarta.variable} ${spaceMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd) }}
        />
      </head>
      <body className="bg-zpaper text-zink font-sans antialiased selection:bg-zyellow selection:text-zink overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}

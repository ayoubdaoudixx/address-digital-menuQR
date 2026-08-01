import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'The Address · QR Menu',
  description:
    'Barbecue op tafel — de digitale kaart van The Address, Slotermeerlaan 111, Amsterdam. Authentiek Turks, elke dag van 09.00 tot 01.00.',
  icons: { icon: '/uploads/The-Adress-logo-wit.png' },
  openGraph: {
    title: 'The Address · QR Menu',
    description: 'Barbecue op tafel — Authentiek Turks in Amsterdam.',
    type: 'website',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0A0A0B',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Anton&family=Oswald:wght@400;500;600;700&family=Jost:ital,wght@0,400;0,500;0,600;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'VEST Partners | Business Partner Networking & Events',
  description: 'We build smarter ecosystems for business partners — connecting them to strategize, collaborate, and deliver exceptional events that drive real growth.',
  keywords: 'business networking, partner events, B2B networking, Mississauga events, GTA business events',
  openGraph: {
    title: 'VEST Partners | Business Partner Networking & Events',
    description: 'We build smarter ecosystems for business partners — connecting them to strategize, collaborate, and deliver exceptional events that drive real growth.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body>{children}</body>
    </html>
  );
}
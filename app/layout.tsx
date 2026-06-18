import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Semi Group Inc. | B2B Partner Networking & Events — Mississauga & GTA',
  description: 'Semi Group connects ambitious professionals through high-impact networking events, structured partnership programs, and referral systems that drive measurable business growth in Mississauga and the GTA.',
  keywords: 'B2B networking Mississauga, partner events GTA, business networking Toronto, referral programs, event planning Mississauga',
  openGraph: {
    title: 'Semi Group Inc. | B2B Partner Networking',
    description: 'High-impact networking events, structured partnerships, and referral programs for ambitious GTA professionals.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml"/>
        <meta name="viewport" content="width=device-width, initial-scale=1"/>
      </head>
      <body>{children}</body>
    </html>
  );
}

import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Star Wings Events | Premium Event Management',
  description:
    'Star Wings Events — Luxury event management for weddings, corporate events, birthdays, catering, decoration and more. Founded by Suraj Upadhyay.',
  keywords: 'event management, wedding planning, corporate events, birthday celebration, catering, decoration, manpower',
  openGraph: {
    title: 'Star Wings Events | Premium Event Management',
    description: 'Creating unforgettable moments — book your dream event today.',
    type: 'website',
  },
  icons: {
    icon: '/logo.jpg',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Serif:ital,wght@0,400;0,600;0,700;1,400&family=Manrope:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

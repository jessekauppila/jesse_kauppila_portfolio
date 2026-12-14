import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Sans } from 'next/font/google';
import './globals.css';

const plex = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-plex',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Jesse Kauppila | I make one-of-a-kind machines work',
    template: '%s | Jesse Kauppila',
  },
  description:
    'I make one-of-a-kind machines work: robots for sculpture and aircraft, controls for AI data centers, and machines that sense, score and learn.',
};

export const viewport: Viewport = {
  themeColor: '#f7f7f4',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plex.variable}>
      <head>
        {/* Project images are served from Hygraph's asset CDN */}
        <link rel="preconnect" href="https://ap-south-1.graphassets.com" />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from 'next';
import Script from 'next/script';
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
  title: 'Jesse Kauppila Portfolio',
  description: 'Portfolio of Jesse Kauppila',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={plex.variable}
      data-wf-page="690baa0cb1dfa04fed364b4d"
      data-wf-site="690baa0bb1dfa04fed364af7"
      suppressHydrationWarning
    >
      <body>
        {children}
        <Script
          id="webflow-modules"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              !function(o,c){
                var n=c.documentElement,t=" w-mod-";
                n.className+=t+"js";
                ("ontouchstart"in o||o.DocumentTouch&&c instanceof DocumentTouch)&&(n.className+=t+"touch");
              }(window,document);
            `,
          }}
        />
        <Script src="/jquery.min.js" strategy="afterInteractive" />
        <Script src="/webflow.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}

import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'HealRight | Evidence-First Health Misinformation Verification Platform',
  description: 'Evidence-first health misinformation verification and media-information-literacy (MIL) platform powered by PubMed, Europe PMC, and WHO/CDC guidelines.',
  keywords: ['health misinformation', 'fact check', 'PubMed', 'medical evidence', 'WHO', 'CDC', 'ICMR', 'verification', 'MIL'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-slate-950 text-slate-100 antialiased selection:bg-sky-500 selection:text-slate-950">
        {children}
      </body>
    </html>
  );
}

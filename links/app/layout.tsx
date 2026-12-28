import type { Metadata } from 'next';
import { Figtree, IBM_Plex_Mono, Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  weight: ['600', '700', '800', '900'],
});

const figtree = Figtree({
  variable: '--font-figtree',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: '--font-ibm-plex-mono',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: "Satria Musthofa 'Azmi - Statistics, ML & Dashboards",
  description:
    "Satria Musthofa 'Azmi, Statistics undergraduate at Universitas Diponegoro: forecasting, simulation, and optimization projects, teaching, experience, organizations, and contact links.",
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${figtree.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#ffffff] text-[#111318]">
        {children}
      </body>
    </html>
  );
}

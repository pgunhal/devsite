import './globals.css';
import { ReactNode } from 'react';

export const metadata = {
  metadataBase: new URL('https://pgunhal.github.io'),
  alternates: { canonical: '/' },
  title: 'Pranav Gunhal | Human–AI Interaction Research',
  description: 'Pranav Gunhal is a computer science undergraduate researcher at UC Santa Barbara studying human–AI interaction, intelligent user interfaces, and social computing.',
  icons: { icon: `${process.env.NEXT_PUBLIC_BASE_PATH || ''}/favicon.ico` },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

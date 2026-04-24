import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'PARIS NOIR — Pièces Rares',
  description: 'Pièces rares. Édition limitée. Curated clothing from the Paris underground.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de">
      <body>
        {children}
      </body>
    </html>
  );
}

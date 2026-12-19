import type { Metadata } from 'next';
import { Providers } from '@/components/Providers';
import './globals.css';

export const metadata: Metadata = {
  title: 'Bubrolinguo - Learn Polish from A1 to C1',
  description: 'Master Polish language with AI-powered lessons, 10,000 vocabulary words, and engaging characters. From complete beginner to advanced fluency.',
  keywords: ['Polish', 'language learning', 'Duolingo alternative', 'learn Polish', 'Polish lessons'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}

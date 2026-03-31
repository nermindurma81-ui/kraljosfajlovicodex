import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'OpenClaw OS',
  description: 'Production-grade AI operating system with Groq-first routing.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen gradient">{children}</body>
    </html>
  );
}

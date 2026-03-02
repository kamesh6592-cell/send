import type {Metadata} from 'next';
import { Outfit } from 'next/font/google';
import './globals.css'; // Global styles

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
});

export const metadata: Metadata = {
  title: 'Gradient Builder',
  description: 'Create silky gradients nicely with this modern UI.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${outfit.variable} antialiased`}>
      <body className="font-sans bg-[#050505] text-white min-h-screen selection:bg-[#A8C5FF] selection:text-black" suppressHydrationWarning>{children}</body>
    </html>
  );
}

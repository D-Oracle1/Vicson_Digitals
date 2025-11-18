import type { Metadata } from 'next';
import './globals.css';
import Providers from './providers';

export const metadata: Metadata = {
  title: 'Vicson Digitals Ltd — ICT Services | Software, Networks & Digital Solutions',
  description: 'Vicson Digitals Ltd provides professional ICT services — software development, IT consultancy, systems integration, database & network solutions. Driven by Innovation. Defined by Excellence.',
  keywords: 'ICT services Nigeria, software development Port Harcourt, IT consultancy Rivers State, systems integration Nigeria, digital communication services',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

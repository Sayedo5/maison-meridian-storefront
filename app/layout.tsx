import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: 'Maison Market | Premium eCommerce Prototype',
  description: 'A functional premium ecommerce prototype with catalogue, cart, checkout, account, and order states.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

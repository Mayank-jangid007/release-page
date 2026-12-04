import { Anton, Archivo } from 'next/font/google';
import './globals.css';

const display = Anton({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-display',
  display: 'swap',
  fallback: ['Arial Narrow', 'Impact', 'sans-serif'],
});

const body = Archivo({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
  fallback: ['Helvetica Neue', 'Arial', 'sans-serif'],
});

export const metadata = {
  title: 'Monsoon Goodbye — Aarav Mehta | Official Release Page',
  description: 'The official release page for Monsoon Goodbye by Aarav Mehta — a Hinglish lo-fi ballad from The Moon Devs Studio. Listen, read the story and the full credits.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="bg-paper font-sans text-ink antialiased">{children}</body>
    </html>
  );
}

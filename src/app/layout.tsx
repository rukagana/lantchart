import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Lantchart - Private Chat Rooms',
  description: 'Create temporary private chat rooms with disappearing messages',
  keywords: ['chat', 'temporary', 'private', 'messages', 'rooms'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-br from-slate-900 via-primary to-slate-900 text-white min-h-screen">
        {children}
      </body>
    </html>
  );
}

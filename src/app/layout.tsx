import type { Metadata } from 'next';
import { ThemeProvider } from '@/components/ThemeProvider';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import './globals.css';

export const metadata: Metadata = {
  title: 'Nic Hoey — Program Scrum Master | Agile Leader | Full Stack Developer',
  description:
    'Results-driven Program Scrum Master and Full Stack Developer with expertise in driving engineering quality, Agile maturity, and delivery effectiveness across enterprise-scale teams.',
  keywords: [
    'Scrum Master',
    'Agile',
    'Full Stack Developer',
    'Dell Technologies',
    'Scrum@Scale',
    'Program Management',
  ],
  authors: [{ name: 'Nicolas Hoey' }],
  openGraph: {
    title: 'Nic Hoey — Program Scrum Master | Agile Leader | Full Stack Developer',
    description:
      'Results-driven Program Scrum Master and Full Stack Developer leading enterprise-scale Agile teams.',
    url: 'https://www.nichoey.com',
    siteName: 'Nicolas Hoey Portfolio',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="min-h-screen flex flex-col bg-primary-light dark:bg-primary-dark text-[#3d2e1f] dark:text-[#e8ddd0] antialiased transition-colors duration-300">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}

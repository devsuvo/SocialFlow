import type {Metadata} from 'next';
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import './globals.css'; // Global styles

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'SocialFlow - Plan Smarter. Schedule Faster. Grow Everywhere.',
  description: 'The premium all-in-one social media scheduling platform. Plan your content calendar, schedule automatically, analyze performance, and grow your audience with AI-powered captions.',
  openGraph: {
    title: 'SocialFlow - Social Media Scheduler',
    description: 'Schedule, automate, and analyze all your social media platforms in one premium workspace.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SocialFlow - Plan Smarter. Schedule Faster.',
    description: 'Plan your content, schedule posts, and grow your audience everywhere with our unified workspace.',
  }
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html 
      lang="en" 
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body suppressHydrationWarning className="bg-bg-light text-secondary antialiased">
        {children}
      </body>
    </html>
  );
}


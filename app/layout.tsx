import type { Metadata } from 'next';
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'BrightSmile Dental Clinic | Your Perfect Smile Awaits',
  description:
    'Healthy Smile, Brighter Life — Expert dental care with the latest technology for a healthier, more confident smile.',
  openGraph: {
    title: 'BrightSmile Dental Clinic | Your Perfect Smile Awaits',
    description:
      'Expert dental care with the latest technology for a healthier, more confident smile.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BrightSmile Dental Clinic | Your Perfect Smile Awaits',
    description:
      'Expert dental care with the latest technology for a healthier, more confident smile.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${plusJakartaSans.variable} scroll-smooth`}
    >
      <body
        suppressHydrationWarning
        className="font-sans antialiased bg-[#EBF2FA] text-[#0F2442] selection:bg-[#0066CC]/15 selection:text-[#0052CC]"
      >
        {children}
      </body>
    </html>
  );
}

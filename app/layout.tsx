import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
const display=Playfair_Display({subsets:['latin'],weight:['500','600','700'],variable:'--font-display-font',display:'swap'});
const sans=Plus_Jakarta_Sans({subsets:['latin'],weight:['400','500','600','700'],variable:'--font-sans-font',display:'swap'});
export const metadata:Metadata={title:'DentalCare | Thoughtful Dental Care',description:'Modern dental care with a personal touch. Explore treatment options and request an appointment.',metadataBase:process.env.NEXT_PUBLIC_SITE_URL?new URL(process.env.NEXT_PUBLIC_SITE_URL):undefined,openGraph:{title:'DentalCare | Thoughtful Dental Care',description:'Modern dental care with a personal touch.',type:'website'}};
export default function RootLayout({children}:{children:ReactNode}){return <html lang="en" className={`${display.variable} ${sans.variable}`}><body className="antialiased">{children}</body></html>}

import type { Metadata, Viewport } from 'next';
import './globals.css';
import { ServiceWorker } from '../components/ServiceWorker';
export const metadata: Metadata = { title: 'NepaPatro', description: 'A private, offline-ready Bikram Sambat calendar, date converter, festivals and holiday guide.', manifest: '/manifest.webmanifest', applicationName: 'SAMVAT', appleWebApp: { capable: true, statusBarStyle: 'default', title: 'SAMVAT' } };
export const viewport: Viewport = { width: 'device-width', initialScale: 1, maximumScale: 1, viewportFit: 'cover', themeColor: '#f3f5f9' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}<ServiceWorker /></body></html>; }

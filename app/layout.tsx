import type { Metadata } from 'next';
import './globals.css';
import { Navbar }  from '@/components/ui/Navbar';
import { Footer }  from '@/components/layout/Footer';
import { Toaster } from 'react-hot-toast';
 
export const metadata: Metadata = {
  title: 'Alina Gordiy — Frontend & Full-Stack Developer',
  description:
    'Portfolio of Alina Gordiy — Frontend & Full-Stack Developer ' +
    'specialising in React, Next.js, SwiftUI and Node.js.',
  keywords: ['Frontend Developer', 'React', 'Next.js', 'SwiftUI', 'Full-Stack', 'Québec'],
  openGraph: {
    type: 'website',
    locale: 'en_CA',
    url: 'https://YOUR_PORTFOLIO_DOMAIN',
    siteName: 'Alina Gordiy',
  },
};
 
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='en' className='scroll-smooth'>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <Toaster position='bottom-right' toastOptions={{ style: {
          background: '#1e1e38', color: '#fff', border: '1px solid #6366f1' }}} />
      </body>
    </html>
  );
}


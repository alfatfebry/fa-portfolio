import type { Metadata } from 'next';
import { DM_Sans, Anonymous_Pro, Rubik_Dirt } from 'next/font/google';
import './globals.css';
import StoreProvider from '@/store/StoreProvider';
import Navbar from '@/components/layout/Navbar';
import ThemeSync from '@/components/layout/ThemeSync';
import Footer from '../components/layout/Footer';
import SmoothScroll from '@/components/layout/SmoothScroll';

const dmsans = DM_Sans({
  variable: '--font-dm-sans',
  subsets: ['latin'],
});

const anonymousPro = Anonymous_Pro({
  variable: '--font-anonymous-pro',
  subsets: ['latin'],
  weight: ['400', '700'],
});

const rubik = Rubik_Dirt({
  variable: '--font-rubik',
  subsets: ['latin'],
  weight: ['400'],
});

export const metadata: Metadata = {
  title: 'kangfeb.',
  description: 'My Personal Website',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang='en'
      className={`${dmsans.variable} ${anonymousPro.variable} ${rubik.variable} h-full antialiased`}
    >
      <body className='min-h-full flex flex-col'>
        <StoreProvider>
          <ThemeSync />
          <SmoothScroll />
          <Navbar />
          {children}
          <Footer />
        </StoreProvider>
      </body>
    </html>
  );
}

import { Inter, Noto_Sans_Sinhala, Plus_Jakarta_Sans } from 'next/font/google';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import { AuthProvider } from '../context/AuthContext';
import { LanguageProvider } from '../context/LanguageContext';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-plus-jakarta',
});

const notoSinhala = Noto_Sans_Sinhala({
  subsets: ['sinhala'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-noto-sinhala',
});

export const metadata = {
  title: 'Youth Association — Empowering Youth, Shaping Tomorrow',
  description:
    'Join a community of passionate young people committed to leadership, personal growth, meaningful connections, and creating positive change.',
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakarta.variable} ${notoSinhala.variable}`}
    >
      <body className="bg-white text-slate-900 antialiased selection:bg-slate-900 selection:text-white">
        <LanguageProvider>
          <AuthProvider>
            <div className="flex min-h-screen flex-col bg-white text-slate-900">
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
          </AuthProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}


import './globals.css';
import { LangProvider } from '@/lib/lang';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Estudio Distinto · Estudio creativo de diseño integral',
  description:
    'Estudio creativo de diseño integral en Buenos Aires. Identidad de marca, dirección de arte, packaging, eventos, diseño web y contenido para redes.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <link rel="preload" href="/fonts/HaasGrotDisp-55Roman.otf" as="font" type="font/otf" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/HaasGrotDisp-65Medium.otf" as="font" type="font/otf" crossOrigin="anonymous" />
      </head>
      <body>
        <LangProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </LangProvider>
      </body>
    </html>
  );
}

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

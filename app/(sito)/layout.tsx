import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Animazioni from '@/components/Animazioni';
import InAltoACambioPagina from '@/components/InAltoACambioPagina';

export default function SitoLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="page">
      <Header />
      <div className="page-body">{children}</div>
      <Footer />
      <Animazioni />
      <InAltoACambioPagina />
    </div>
  );
}

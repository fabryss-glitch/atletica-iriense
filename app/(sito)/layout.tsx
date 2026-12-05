import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function SitoLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="page">
      <Header />
      <div className="page-body">{children}</div>
      <Footer />
    </div>
  );
}

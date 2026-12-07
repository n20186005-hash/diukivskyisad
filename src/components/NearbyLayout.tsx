import type { ReactNode } from 'react';
import Header from './Header';
import Footer from './Footer';

export default function NearbyLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Header solid />
      <main className="section-padding pt-32 md:pt-28">
        <div className="mx-auto max-w-5xl">{children}</div>
      </main>
      <Footer />
    </>
  );
}

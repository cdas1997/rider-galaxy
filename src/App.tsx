import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { CategoryTiles } from './components/CategoryTiles';
import { ProductsSection } from './components/ProductsSection';
import type { CategoryFilter } from './components/ProductsSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { WhatsAppFab } from './components/WhatsAppFab';

export function App() {
  const [category, setCategory] = useState<CategoryFilter>('all');

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <CategoryTiles onSelect={setCategory} />
        <ProductsSection category={category} onCategoryChange={setCategory} />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}

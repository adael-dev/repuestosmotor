import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Navigation from './sections/Navigation';
import Hero from './sections/Hero';
import StatsBar from './sections/StatsBar';
import Categorias from './sections/Categorias';
import ProductosDestacados from './sections/ProductosDestacados';
import Marcas from './sections/Marcas';
import Servicios from './sections/Servicios';
import SobreNosotros from './sections/SobreNosotros';
import Testimonios from './sections/Testimonios';
import Newsletter from './sections/Newsletter';
import Blog from './sections/Blog';
import Footer from './sections/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.7,
    });

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(lenis.raf);
    };
  }, []);

  return (
    <div className="bg-near-black min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <StatsBar />
        <Categorias />
        <ProductosDestacados />
        <Marcas />
        <Servicios />
        <SobreNosotros />
        <Testimonios />
        <Newsletter />
        <Blog />
      </main>
      <Footer />
    </div>
  );
}

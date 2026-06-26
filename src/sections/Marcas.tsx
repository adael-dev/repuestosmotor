import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Inline SVG brand logos
const brands = [
  {
    name: 'Brembo',
    svg: (
      <svg viewBox="0 0 180 40" fill="currentColor" className="w-full h-full">
        <text x="0" y="30" fontFamily="Arial, sans-serif" fontWeight="bold" fontSize="28" letterSpacing="2">BREMBO</text>
      </svg>
    ),
  },
  {
    name: 'NGK',
    svg: (
      <svg viewBox="0 0 120 40" fill="currentColor" className="w-full h-full">
        <text x="0" y="30" fontFamily="Arial, sans-serif" fontWeight="bold" fontSize="28" letterSpacing="2">NGK</text>
      </svg>
    ),
  },
  {
    name: 'K&N',
    svg: (
      <svg viewBox="0 0 120 40" fill="currentColor" className="w-full h-full">
        <text x="0" y="30" fontFamily="Arial, sans-serif" fontWeight="bold" fontSize="28" letterSpacing="2">K&amp;N</text>
      </svg>
    ),
  },
  {
    name: 'Mann-Filter',
    svg: (
      <svg viewBox="0 0 200 40" fill="currentColor" className="w-full h-full">
        <text x="0" y="30" fontFamily="Arial, sans-serif" fontWeight="bold" fontSize="24" letterSpacing="1">MANN-FILTER</text>
      </svg>
    ),
  },
  {
    name: 'DID',
    svg: (
      <svg viewBox="0 0 100 40" fill="currentColor" className="w-full h-full">
        <text x="0" y="30" fontFamily="Arial, sans-serif" fontWeight="bold" fontSize="28" letterSpacing="2">DID</text>
      </svg>
    ),
  },
  {
    name: 'Yuasa',
    svg: (
      <svg viewBox="0 0 160 40" fill="currentColor" className="w-full h-full">
        <text x="0" y="30" fontFamily="Arial, sans-serif" fontWeight="bold" fontSize="28" letterSpacing="2">YUASA</text>
      </svg>
    ),
  },
];

export default function Marcas() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!gridRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(gridRef.current!.children, {
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: gridRef.current!,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section id="marcas" className="bg-near-black py-20 page-padding">
      <h3 className="font-display font-medium text-2xl text-ash text-center mb-12">
        Trabajamos con las mejores marcas
      </h3>

      <div
        ref={gridRef}
        className="max-w-[960px] mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-12 items-center"
      >
        {brands.map((brand) => (
          <div
            key={brand.name}
            className="text-ash/60 grayscale hover:grayscale-0 hover:text-near-white/90 transition-all duration-300 cursor-pointer flex items-center justify-center h-10"
            title={brand.name}
          >
            {brand.svg}
          </div>
        ))}
      </div>
    </section>
  );
}

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import SectionHeader from './SectionHeader';

gsap.registerPlugin(ScrollTrigger);

const categories = [
  { image: '/assets/cat-auto.jpg', name: 'Repuestos para Auto', count: '2,400+ productos' },
  { image: '/assets/cat-moto.jpg', name: 'Repuestos para Moto', count: '1,800+ productos' },
  { image: '/assets/cat-accesorios.jpg', name: 'Accesorios', count: '890+ productos' },
  { image: '/assets/cat-herramientas.jpg', name: 'Herramientas', count: '450+ productos' },
];

export default function Categorias() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!gridRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(gridRef.current!.children, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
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
    <section id="categorias" className="bg-near-black section-padding page-padding">
      <SectionHeader
        eyebrow="EXPLORA"
        headline="Encuentra lo que necesitas"
        subheadline="Organizamos nuestro catálogo para que encuentres la pieza exacta para tu vehículo en segundos."
      />

      <div
        ref={gridRef}
        className="max-w-[1280px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16"
      >
        {categories.map((cat) => (
          <div
            key={cat.name}
            className="relative aspect-[3/4] rounded-xl overflow-hidden group cursor-pointer"
          >
            {/* Image */}
            <img
              src={cat.image}
              alt={cat.name}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.08] transition-transform duration-[400ms]"
            />

            {/* Overlay */}
            <div
              className="absolute inset-0 group-hover:opacity-90 transition-opacity duration-300"
              style={{
                background: 'linear-gradient(to top, rgba(10,10,11,0.95) 0%, rgba(10,10,11,0.3) 50%, transparent 100%)',
              }}
            />

            {/* Content */}
            <div className="absolute bottom-0 left-0 p-6">
              <h3 className="font-display font-medium text-xl text-near-white">{cat.name}</h3>
              <p className="font-body text-sm text-ash mt-1">{cat.count}</p>
              <ArrowRight
                size={20}
                className="text-racing-red mt-4 group-hover:translate-x-2 transition-transform duration-300"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

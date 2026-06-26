import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeader from './SectionHeader';
import ProductCard from './ProductCard';

gsap.registerPlugin(ScrollTrigger);

const products = [
  { image: '/assets/product-1.jpg', category: 'Frenos', name: 'Kit Pastillas Brembo Ceramic', code: 'FRM-2304-B', price: '$1,290', salePrice: '$990', badge: 'Oferta' as const },
  { image: '/assets/product-2.jpg', category: 'Filtros', name: 'Filtro Aire K&N High-Flow', code: 'FLR-8812-K', price: '$890', badge: 'En Stock' as const },
  { image: '/assets/product-3.jpg', category: 'Suspensión', name: 'Amortiguador Deportivo Pro', code: 'SUS-4451-R', price: '$2,450', badge: 'En Stock' as const },
  { image: '/assets/product-4.jpg', category: 'Motor', name: 'Bujía NGK Iridium IX', code: 'MTR-7721-N', price: '$340', salePrice: '$290', badge: 'Oferta' as const },
  { image: '/assets/product-5.jpg', category: 'Transmisión', name: 'Cadena DID X-Ring 520VX3', code: 'TRN-3398-D', price: '$1,690', badge: 'En Stock' as const },
  { image: '/assets/product-6.jpg', category: 'Motor', name: 'Kit Embrague Reforzado Stage 2', code: 'MTR-5567-C', price: '$3,290', salePrice: '$2,790', badge: 'Oferta' as const },
  { image: '/assets/product-7.jpg', category: 'Eléctrico', name: 'Batería Yuasa YTZ12S', code: 'ELC-9910-Y', price: '$2,190', badge: 'Pocos' as const },
  { image: '/assets/product-8.jpg', category: 'Filtros', name: 'Filtro Aceite Mann-Filter', code: 'FLR-2245-M', price: '$180', badge: 'En Stock' as const },
];

export default function ProductosDestacados() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!gridRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(gridRef.current!.children, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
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
    <section id="productos" className="bg-charcoal section-padding page-padding">
      <SectionHeader
        eyebrow="DESTACADOS"
        headline="Lo más vendido esta semana"
        subheadline="Las piezas que nuestros clientes están comprando ahora. Calidad garantizada."
      />

      <div
        ref={gridRef}
        className="max-w-[1280px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-16"
      >
        {products.map((product) => (
          <ProductCard key={product.code} {...product} />
        ))}
      </div>

      <div className="text-center mt-12">
        <a href="#" className="inline-block font-body font-semibold text-base text-racing-red hover:underline">
          Ver todo el catálogo →
        </a>
      </div>
    </section>
  );
}

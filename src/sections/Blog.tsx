import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeader from './SectionHeader';

gsap.registerPlugin(ScrollTrigger);

const posts = [
  {
    image: '/assets/blog-1.jpg',
    category: 'MANTENIMIENTO',
    title: '5 señales de que tus frenos necesitan cambio urgente',
    excerpt: 'El chirrido, la vibración y la pérdida de respuesta son señales claras. Aprende a identificarlas antes de que sea tarde.',
  },
  {
    image: '/assets/blog-2.jpg',
    category: 'DIAGNÓSTICO',
    title: 'Cómo elegir la bujía correcta para tu motor',
    excerpt: 'No todas las bujías son iguales. Te explicamos las diferencias entre cobre, platino e iridium y cuál necesitas.',
  },
  {
    image: '/assets/blog-3.jpg',
    category: 'MOTOS',
    title: 'Guía completa de mantenimiento para motos deportivas',
    excerpt: 'Las motos de alto rendimiento requieren cuidado especial. Te damos un calendario de mantenimiento detallado.',
  },
];

export default function Blog() {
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
    <section id="blog" className="bg-near-black section-padding page-padding">
      <SectionHeader
        eyebrow="BLOG"
        headline="Consejos y guías"
        subheadline="Aprende de nuestros mecánicos. Mantén tu vehículo en óptimas condiciones."
      />

      <div
        ref={gridRef}
        className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mt-16"
      >
        {posts.map((post) => (
          <article
            key={post.title}
            className="group cursor-pointer bg-charcoal rounded-xl overflow-hidden hover:-translate-y-1 transition-transform duration-300"
          >
            {/* Image */}
            <div className="aspect-video overflow-hidden">
              <img
                src={post.image}
                alt={post.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            {/* Content */}
            <div className="p-6">
              <span className="font-body font-semibold text-xs text-racing-red uppercase">
                {post.category}
              </span>
              <h3 className="font-display font-medium text-lg text-near-white mt-2 line-clamp-2 leading-tight">
                {post.title}
              </h3>
              <p className="font-body text-sm text-ash mt-2 line-clamp-3 leading-relaxed">
                {post.excerpt}
              </p>
              <span className="inline-block mt-4 font-body font-medium text-sm text-racing-red">
                Leer más →
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

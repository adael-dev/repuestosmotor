import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star } from 'lucide-react';
import SectionHeader from './SectionHeader';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    quote: 'Nunca había encontrado un lugar donde el stock sea real. Pido una pieza rara para un BMW E36 y estaba disponible. Llegó al día siguiente.',
    name: 'Carlos Méndez',
    role: 'Taller Mecánico Méndez',
    initials: 'CM',
  },
  {
    quote: 'La asesoría técnica es oro puro. Me ayudaron a elegir el kit de frenos correcto para mi track day. Resultado: 3 segundos menos por vuelta.',
    name: 'Andrea Ruiz',
    role: 'Entusiasta de Autos',
    initials: 'AR',
  },
  {
    quote: 'Llevo 8 años comprando aquí para mi taller. Nunca una pieza defectuosa, nunca un envío tarde. Eso en el mundo de los repuestos no tiene precio.',
    name: 'Roberto Díaz',
    role: 'Dueño, Taller Rápido Díaz',
    initials: 'RD',
  },
];

export default function Testimonios() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!gridRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(gridRef.current!.children, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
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
    <section id="testimonios" className="bg-near-black section-padding page-padding">
      <SectionHeader
        eyebrow="TESTIMONIOS"
        headline="Lo que dicen nuestros clientes"
        subheadline="Mecánicos profesionales, talleres y entusiastas que confían en nosotros día tras día."
      />

      <div
        ref={gridRef}
        className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mt-16"
      >
        {testimonials.map((t) => (
          <div
            key={t.name}
            className="bg-charcoal border border-white/[0.06] rounded-xl p-8"
          >
            {/* Stars */}
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className="text-amber-accent fill-amber-accent" />
              ))}
            </div>

            {/* Quote */}
            <p className="font-body italic text-lg text-near-white leading-relaxed mt-5">
              <span className="text-racing-red text-2xl">"</span>
              {t.quote}
              <span className="text-racing-red text-2xl">"</span>
            </p>

            {/* Author */}
            <div className="flex items-center gap-4 mt-7">
              <div className="w-12 h-12 rounded-full bg-gunmetal flex items-center justify-center shrink-0">
                <span className="font-display font-medium text-near-white">{t.initials}</span>
              </div>
              <div>
                <p className="font-body font-semibold text-base text-near-white">{t.name}</p>
                <p className="font-body text-sm text-ash">{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

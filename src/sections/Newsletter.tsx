import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Newsletter() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current!, {
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current!,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-racing-red py-20 page-padding">
      <div className="max-w-[640px] mx-auto text-center">
        <h2 className="text-display font-display font-medium text-near-white">
          ¿Quieres ofertas exclusivas?
        </h2>
        <p className="text-body-lg text-white/85 mt-4">
          Únete a nuestro newsletter y recibe descuentos de hasta 30%, lanzamientos de nuevos productos y consejos de mecánica.
        </p>

        {/* Form */}
        <form className="flex flex-col sm:flex-row items-center gap-3 mt-8 max-w-[480px] mx-auto" onSubmit={(e) => e.preventDefault()}>
          <input
            type="email"
            placeholder="tu@email.com"
            className="flex-1 w-full bg-near-black/20 border border-white/30 text-near-white placeholder-white/60 font-body text-base px-5 py-3.5 rounded-lg focus:border-white/60 focus:outline-none transition-colors"
          />
          <button
            type="submit"
            className="w-full sm:w-auto bg-near-black text-near-white font-body font-semibold text-base px-7 py-3.5 rounded-lg hover:bg-charcoal transition-colors duration-200"
          >
            Suscribirme
          </button>
        </form>

        <p className="font-body text-xs text-white/60 mt-4">
          No enviamos spam. Puedes darte de baja cuando quieras.
        </p>
      </div>
    </section>
  );
}

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function SobreNosotros() {
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (leftRef.current) {
        gsap.from(leftRef.current, {
          x: -40,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: leftRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        });
      }

      if (rightRef.current) {
        gsap.from(rightRef.current, {
          x: 40,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: rightRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <section id="nosotros" className="bg-charcoal section-padding page-padding">
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left - Image */}
        <div ref={leftRef} className="relative">
          <img
            src="/assets/about-img.jpg"
            alt="Mecanico profesional"
            loading="lazy"
            className="w-full aspect-[4/3] object-cover rounded-xl"
          />
          {/* Floating Stat Card */}
          <div
            className="absolute bottom-4 right-4 bg-near-black border border-white/[0.06] rounded-lg px-7 py-5"
          >
            <p className="font-mono font-bold text-2xl text-near-white">Desde 2009</p>
            <p className="font-body text-xs text-ash mt-1">Años de experiencia</p>
          </div>
        </div>

        {/* Right - Text */}
        <div ref={rightRef} className="lg:pl-16">
          <span className="text-mono-label text-racing-red">SOBRE NOSOTROS</span>
          <h2 className="text-display text-near-white mt-4">
            Tu taller de confianza, ahora online
          </h2>
          <p className="text-body-lg text-ash mt-6">
            Repuestos Motor nació en un taller familiar en la Ciudad de México. Durante más de 15 años hemos aprendido que cada pieza cuenta: una bujía mal elegida puede arruinar un motor, un freno de baja calidad puede costar una vida.
          </p>
          <p className="text-body-lg text-ash mt-4">
            Hoy combinamos esa experiencia mecánica con tecnología de punta para ofrecerte el catálogo más completo de repuestos originales y de alto rendimiento, con la asesoría que solo un mecánico de verdad puede dar.
          </p>
          <a href="#" className="inline-block mt-8 font-body font-semibold text-base text-racing-red hover:underline">
            Conoce Nuestra Historia →
          </a>
        </div>
      </div>
    </section>
  );
}

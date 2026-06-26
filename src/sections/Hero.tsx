import { useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';
import { ChevronDown } from 'lucide-react';

// Particle system
function useParticles(canvasRef: React.RefObject<HTMLCanvasElement | null>) {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 40 : 80;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
    }

    const particles: Particle[] = [];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update positions
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      }

      // Draw lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 100) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(250, 250, 250, ${0.06 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw dots
      for (const p of particles) {
        ctx.beginPath();
        ctx.fillStyle = `rgba(250, 250, 250, ${0.15 + Math.random() * 0.2})`;
        ctx.arc(p.x, p.y, 1 + Math.random(), 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);
}

// Background drift
function useBackgroundDrift(bgRef: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const el = bgRef.current;
    if (!el) return;

    let animId: number;
    let t = 0;

    const animate = () => {
      t += 0.01;
      const x = Math.sin(t * 0.15) * Math.cos(t * 0.07) * 25;
      const y = Math.cos(t * 0.12) * Math.sin(t * 0.09) * 15;
      el.style.transform = `translate3d(${x}px, ${y}px, 0) scale(1.12)`;
      animId = requestAnimationFrame(animate);
    };

    animate();
    return () => cancelAnimationFrame(animId);
  }, []);
}

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useParticles(canvasRef);
  useBackgroundDrift(bgRef);

  useEffect(() => {
    if (!contentRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.4 });

      tl.from('.hero-eyebrow', {
        y: 20, opacity: 0, duration: 0.8, ease: 'power3.out',
      })
      .from('.hero-headline', {
        y: 30, opacity: 0, duration: 1.0, ease: 'power3.out',
      }, '-=0.4')
      .from('.hero-sub', {
        y: 20, opacity: 0, duration: 0.8, ease: 'power3.out',
      }, '-=0.5')
      .from('.hero-cta', {
        y: 15, opacity: 0, duration: 0.6, ease: 'power3.out',
      }, '-=0.3')
      .from('.hero-scroll', {
        opacity: 0, duration: 0.6, ease: 'power2.out',
      }, '-=0.1');
    });

    return () => ctx.revert();
  }, []);

  const scrollToCatalog = useCallback(() => {
    const el = document.querySelector('#productos');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <section id="hero" className="relative min-h-[100dvh] overflow-hidden flex items-center justify-center">
      {/* Background Image */}
      <div
        ref={bgRef}
        className="absolute inset-0 will-change-transform"
        style={{ transform: 'scale(1.12)' }}
      >
        <img
          src="/assets/hero-bg.jpg"
          alt="Taller mecanico"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Gradient Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to bottom, rgba(10,10,11,0.4) 0%, rgba(10,10,11,0.7) 60%, #0A0A0B 100%)',
        }}
      />

      {/* Particle Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-[1]"
        style={{ mixBlendMode: 'screen' }}
      />

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 max-w-[800px] mx-auto text-center page-padding pt-24"
      >
        <p className="hero-eyebrow text-mono-label text-racing-red tracking-[0.12em] mb-6">
          PIEZAS ORIGINALES Y ALTERNATIVAS
        </p>

        <h1 className="hero-headline text-display-xl font-display font-medium text-near-white">
          Repuestos que mantienen tu motor vivo
        </h1>

        <p className="hero-sub text-body-lg text-ash max-w-[560px] mx-auto mt-6">
          Más de 50,000 piezas en stock para las principales marcas de autos y motos. Envío a todo México en 24-48 horas.
        </p>

        <div className="hero-cta flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
          <button
            onClick={scrollToCatalog}
            className="bg-racing-red text-near-white font-body font-semibold px-9 py-3.5 rounded-lg hover:bg-[#C92A2A] transition-colors duration-200 active:scale-[0.97]"
          >
            Ver Catálogo
          </button>
          <button className="bg-transparent border border-white/20 text-near-white font-body font-semibold px-9 py-3.5 rounded-lg hover:bg-white/5 transition-colors duration-200">
            Asesoría Técnica
          </button>
        </div>

        {/* Scroll Indicator */}
        <div className="hero-scroll absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="font-mono text-[0.625rem] text-ash tracking-[0.1em]">Desplaza</span>
          <ChevronDown size={20} className="text-ash animate-bounce-arrow" />
        </div>
      </div>
    </section>
  );
}

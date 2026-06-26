import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: 50000, suffix: '+', label: 'Piezas en Stock', format: true },
  { value: 24, suffix: '-48h', label: 'Envío a Todo México', format: false },
  { value: 15, suffix: '+', label: 'Años de Experiencia', format: false },
  { value: 98, suffix: '%', label: 'Clientes Satisfechos', format: false },
];

function AnimatedCounter({ value, suffix, format }: { value: number; suffix: string; format: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState('0');

  useEffect(() => {
    if (!ref.current) return;

    const obj = { val: 0 };

    const ctx = gsap.context(() => {
      gsap.to(obj, {
        val: value,
        duration: 2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: ref.current!,
          start: 'top 90%',
          toggleActions: 'play none none none',
        },
        onUpdate: () => {
          if (format && obj.val >= 1000) {
            setDisplay(Math.floor(obj.val).toLocaleString());
          } else {
            setDisplay(Math.floor(obj.val).toString());
          }
        },
      });
    });

    return () => ctx.revert();
  }, [value, format]);

  return (
    <span ref={ref} className="font-mono font-bold text-near-white" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
      {display}{suffix}
    </span>
  );
}

export default function StatsBar() {
  const labelsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!labelsRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(labelsRef.current!.children, {
        opacity: 0,
        duration: 0.6,
        stagger: 0.2,
        delay: 0.5,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: labelsRef.current!,
          start: 'top 90%',
          toggleActions: 'play none none none',
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="bg-near-black py-16"
      style={{ borderTop: '1px solid rgba(250,250,250,0.06)', borderBottom: '1px solid rgba(250,250,250,0.06)' }}
    >
      <div ref={labelsRef} className="max-w-[1280px] mx-auto page-padding grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
        {stats.map((stat) => (
          <div key={stat.label}>
            <AnimatedCounter value={stat.value} suffix={stat.suffix} format={stat.format} />
            <p className="font-body text-sm text-ash mt-2">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SectionHeaderProps {
  eyebrow: string;
  headline: string;
  subheadline: string;
  centered?: boolean;
}

export default function SectionHeader({ eyebrow, headline, subheadline, centered = true }: SectionHeaderProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const children = ref.current.children;

    const ctx = gsap.context(() => {
      gsap.from(children, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className={`max-w-[640px] ${centered ? 'mx-auto text-center' : ''}`}>
      <span className="text-mono-label text-racing-red">{eyebrow}</span>
      <h2 className="text-display text-near-white mt-3">{headline}</h2>
      <p className="text-body-lg text-ash mt-4">{subheadline}</p>
    </div>
  );
}

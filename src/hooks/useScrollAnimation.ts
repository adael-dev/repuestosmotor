import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useScrollReveal<T extends HTMLElement>(
  options?: {
    y?: number;
    duration?: number;
    delay?: number;
    stagger?: number;
    start?: string;
    ease?: string;
  }
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (!ref.current) return;

    const el = ref.current;
    const children = el.children.length > 1 ? Array.from(el.children) : [el];

    const ctx = gsap.context(() => {
      gsap.from(children, {
        y: options?.y ?? 40,
        opacity: 0,
        duration: options?.duration ?? 0.8,
        delay: options?.delay ?? 0,
        stagger: options?.stagger ?? 0,
        ease: options?.ease ?? 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: options?.start ?? 'top 85%',
          toggleActions: 'play none none none',
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return ref;
}

export function useScrollFade<T extends HTMLElement>(options?: { duration?: number; start?: string }) {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (!ref.current) return;

    const ctx = gsap.context(() => {
      gsap.from(ref.current!, {
        opacity: 0,
        duration: options?.duration ?? 1.0,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: ref.current!,
          start: options?.start ?? 'top 85%',
          toggleActions: 'play none none none',
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return ref;
}

'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useGsapRef<T extends HTMLElement>() {
  return useRef<T>(null);
}

export function useScrollTrigger(
  ref: React.RefObject<HTMLElement | null>,
  options: {
    start?: string;
    end?: string;
    scrub?: number | boolean;
    onEnter?: () => void;
    onLeave?: () => void;
  } = {}
) {
  useEffect(() => {
    if (!ref.current) return;
    const el = ref.current;
    ScrollTrigger.create({
      trigger: el,
      start: options.start ?? 'top 80%',
      end: options.end,
      scrub: options.scrub ?? false,
      onEnter: options.onEnter,
      onLeave: options.onLeave,
    });
    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, [ref, options.start, options.end, options.scrub]);
}

export function useFadeInUp(
  ref: React.RefObject<HTMLElement | null>,
  options?: { delay?: number; duration?: number; stagger?: number }
) {
  useEffect(() => {
    if (!ref.current) return;
    const el = ref.current;
    const children = el.querySelectorAll('[data-animate]');
    const targets = children.length > 0 ? Array.from(children) : [el];

    gsap.fromTo(
      targets,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: options?.duration ?? 0.8,
        delay: options?.delay ?? 0,
        stagger: options?.stagger ?? 0,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      }
    );
    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, [ref, options?.delay, options?.duration, options?.stagger]);
}

export { gsap, ScrollTrigger };

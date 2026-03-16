'use client';

import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SECTIONS = ['hero', 'features', 'demo', 'how-it-works', 'testimonials', 'pricing'];

export default function SectionNav() {
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    SECTIONS.forEach((id, i) => {
      const el = document.getElementById(id);
      if (!el) return;
      ScrollTrigger.create({
        trigger: el,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => setActive(i),
        onEnterBack: () => setActive(i),
      });
    });
    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <nav
      ref={ref}
      className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden lg:block"
      aria-label="Section navigation"
    >
      <div className="flex flex-col gap-4">
        {SECTIONS.map((_, i) => (
          <a
            key={i}
            href={`#${SECTIONS[i]}`}
            className={`flex items-center justify-center w-8 h-8 rounded-full text-xs font-sans transition-colors ${
              active === i ? 'text-white bg-white/10' : 'text-zinc-500 hover:text-zinc-300'
            }`}
            aria-current={active === i ? 'true' : undefined}
          >
            {String(i + 1).padStart(2, '0')}
          </a>
        ))}
      </div>
    </nav>
  );
}

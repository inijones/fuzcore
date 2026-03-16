'use client';

import Image from 'next/image';
import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function CEO() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    gsap.fromTo(
      imageRef.current,
      { opacity: 0, x: -30 },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
      }
    );
    gsap.fromTo(
      contentRef.current,
      { opacity: 0, x: 30 },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
        delay: 0.15,
      }
    );
    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <section
      id="ceo"
      ref={sectionRef}
      className="py-24 md:py-32 px-6 md:px-12 lg:px-24 bg-black"
    >
      <div className="max-w-5xl mx-auto">
        <p className="text-zinc-400 font-sans text-sm tracking-wider mb-4">
          — LEADERSHIP
        </p>
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-16">
          Meet our founder
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
          <div ref={imageRef} className="relative aspect-[3/4] max-h-[480px] rounded-2xl overflow-hidden">
            <Image
              src="/ceo.png"
              alt="Harry Little, CEO and Founder of Fuzcore"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority={false}
            />
          </div>
          <div ref={contentRef}>
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
              Harry Little
            </h3>
            <p className="text-white/70 text-sm mb-6">CEO & Founder</p>
            <p className="text-zinc-400 leading-relaxed mb-4">
              Harry founded Fuzcore to give engineering teams a single platform that
              actually fits how they work. He spent years shipping at scale and
              saw the same bottlenecks everywhere: fragmented tools, slow deploys,
              and observability that showed up too late.
            </p>
            <p className="text-zinc-400 leading-relaxed mb-4">
              Fuzcore brings infrastructure, observability, and workflows into one
              place—so you can deploy in minutes, debug in seconds, and focus on
              building what matters.
            </p>
            <p className="text-zinc-400 leading-relaxed">
              When he&apos;s not in the product, Harry is usually deep in the docs
              or talking to teams about how they ship. He believes the best tools
              get out of the way and let builders build.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

'use client';

import { useRef, useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { gsap } from 'gsap';

export default function Header() {
  const ref = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!ref.current) return;
    gsap.fromTo(ref.current, { y: -20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, delay: 0.2 });
  }, []);

  return (
    <header
      ref={ref}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? 'glass py-3' : 'py-6 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 flex items-center justify-between">
        <Link href="#" className="flex items-center gap-2.5 text-lg font-bold text-white tracking-tight">
          <Image
            src="/logo.png"
            alt="Fuzcore"
            width={28}
            height={28}
            className="invert"
          />
          <span>FUZCORE</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          <Link href="#features" className="text-sm text-zinc-400 hover:text-white transition-colors">
            Features
          </Link>
          <Link href="#demo" className="text-sm text-zinc-400 hover:text-white transition-colors">
            Product
          </Link>
          <Link href="#pricing" className="text-sm text-zinc-400 hover:text-white transition-colors">
            Pricing
          </Link>
          <Link
            href="#pricing"
            className="text-sm font-medium text-black px-4 py-2 rounded-lg bg-white hover:bg-zinc-200 transition-colors"
          >
            Get started
          </Link>
        </nav>
      </div>
    </header>
  );
}

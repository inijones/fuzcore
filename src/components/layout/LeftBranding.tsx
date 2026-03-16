'use client';

import Link from 'next/link';
import Image from 'next/image';

export default function LeftBranding() {
  return (
    <div className="fixed left-6 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col items-center gap-6">
      <Link
        href="#"
        className="text-white font-bold tracking-widest text-sm writing-mode-vertical rotate-180 [writing-mode:vertical-rl] flex items-center gap-3"
        style={{ writingMode: 'vertical-rl' }}
      >
        FUZCORE
      </Link>
      <Link href="#" className="w-10 h-10 rounded-full border-2 border-white/30 flex items-center justify-center p-1.5">
        <Image
          src="/logo.png"
          alt="Fuzcore"
          width={24}
          height={24}
          className="invert w-full h-full object-contain"
        />
      </Link>
    </div>
  );
}

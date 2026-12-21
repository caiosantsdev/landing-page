'use client';

import Link from 'next/link';

export default function Logo() {
  return (
    <div className="fixed top-6 left-6 z-50">
      <Link href="/" className="flex items-center gap-2 group">
        <div className="w-9 h-9 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold shadow-lg shadow-blue-500/40 group-hover:scale-110 transition-transform duration-300">
          $
        </div>
        <span className="font-bold text-xl tracking-tight">Caio Santos</span>
      </Link>
    </div>
  );
}

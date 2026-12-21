'use client';

import { useState } from 'react';

export default function Footer() {
  const [year] = useState<number>(new Date().getFullYear());

  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 py-8 px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-zinc-500 dark:text-zinc-400 text-sm">
        <div>© {year} Caio Santos. Todos os direitos reservados.</div>
        <div className="flex gap-4 mt-4 md:mt-0">
          <a
            href="https://github.com/caiosantsdev"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-900 dark:hover:text-white transition"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/caiosantsdev"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-900 dark:hover:text-white transition"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}

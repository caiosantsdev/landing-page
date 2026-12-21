export default function Footer() {
  return (
    <footer className="border-t border-white/60 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 py-8 px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-xs text-slate-500 dark:text-slate-400">
        <div>© 2026 Caio Santos - Todos os direitos reservados.</div>
        <div className="flex gap-5 mt-4 md:mt-0">
          <a href="https://github.com/caiosantsdev" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-900 dark:hover:text-white transition">
            GitHub
          </a>
          <a href="https://linkedin.com/in/caiosantsdev" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-900 dark:hover:text-white transition">
            LinkedIn
          </a>
          <a href="https://wa.me/55" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-900 dark:hover:text-white transition">
            WhatsApp
          </a>
        </div>
      </div>
    </footer>
  );
}

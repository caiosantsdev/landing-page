'use client';

export default function Contact() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8" id="contact">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Vamos trabalhar juntos</h2>
          <p className="text-slate-600 dark:text-slate-400">Tenho uma ideia de projeto? Me mande uma mensagem.</p>
        </div>
        <div className="rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-600 p-8 md:p-12 shadow-xl shadow-blue-500/30 text-white">
          <h3 className="text-2xl font-bold mb-6">Entre em contato</h3>
          <div className="flex flex-col gap-4">
            <a href="mailto:caio@example.com" className="flex items-center gap-3 hover:opacity-90 transition">
              <span className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center text-white">
                ✉️
              </span>
              <span>caio@example.com</span>
            </a>
            <a href="https://github.com/caiosantsdev" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:opacity-90 transition">
              <span className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center text-white">
                🐙
              </span>
              <span>github.com/caiosantsdev</span>
            </a>
            <a href="https://linkedin.com/in/caiosantsdev" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:opacity-90 transition">
              <span className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center text-white">
                💼
              </span>
              <span>linkedin.com/in/caiosantsdev</span>
            </a>
            <a href="https://wa.me/55" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:opacity-90 transition bg-white/10 px-4 py-3 rounded-xl">
              <span className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-white">
                📱
              </span>
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

'use client';

export default function Hero() {
  return (
    <section className="relative pt-24 pb-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-bold mb-8 border border-blue-100 dark:border-blue-800/50 backdrop-blur-sm">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
          </span>
          Disponível para projetos freelance
        </div>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 dark:text-white mb-6 leading-tight">
          Construo <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">aplicações web</span> <br />
          que resolvem <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-orange-500">problemas reais</span>.
        </h1>
        <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
          Desenvolvedor full-stack especializado em React, Next.js, TypeScript e Node.js.
          Crio interfaces modernas, APIs rápidas e sistemas completos para o seu negócio crescer.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#contact"
            className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl font-medium hover:from-blue-700 hover:to-indigo-700 transition-all focus:ring-2 focus:ring-blue-500/40 shadow-lg shadow-blue-500/25 active:scale-95"
          >
            Começar um projeto
          </a>
          <a
            href="#projects"
            className="px-8 py-4 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-2xl font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-all"
          >
            Ver projetos
          </a>
        </div>
      </div>
    </section>
  );
}

'use client';

const services = [
  {
    title: 'Sites e Landing Pages',
    desc: 'Páginas rápidas, responsivas e otimizadas para conversão.',
    icon: '🌐',
    color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
  },
  {
    title: 'APIs e Backend',
    desc: 'APIs RESTful com Fastify, Node.js e PostgreSQL.',
    icon: '⚡',
    color: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400',
  },
  {
    title: 'Sistemas Full-Stack',
    desc: 'Aplicações completas com React e banco de dados.',
    icon: '🚀',
    color: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400',
  },
];

export default function Services() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Serviços</h2>
          <p className="text-slate-600 dark:text-slate-400">O que posso construir para você</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((s) => (
            <div key={s.title} className="p-6 rounded-3xl bg-white/50 dark:bg-slate-800/50 backdrop-blur-md border border-white/60 dark:border-slate-700/60 shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-1">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-4 ${s.color}`}>
                <span className="text-xl">{s.icon}</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{s.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

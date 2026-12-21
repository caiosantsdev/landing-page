'use client';

export default function Stats() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: '3+', label: 'Anos', icon: '📅', color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400' },
            { value: '6+', label: 'Projetos', icon: '🚀', color: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400' },
            { value: '100%', label: 'Qualidade', icon: '✅', color: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400' },
            { value: '24/7', label: 'Suporte', icon: '⏰', color: 'bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400' },
          ].map((s) => (
            <div key={s.value} className="p-6 rounded-3xl bg-white/50 dark:bg-slate-800/50 backdrop-blur-md border border-white/60 dark:border-slate-700/60 shadow-xl text-center hover:shadow-xl transition-shadow duration-300">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-4 ${s.color}`}>
                <span className="text-xl">{s.icon}</span>
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold text-slate-900 dark:text-white mb-1">{s.value}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">{s.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

'use client';

const projects = [
  {
    title: 'Todo App',
    desc: 'Aplicação de tarefas com autenticação, conectada a API própria em produção.',
    tech: 'React, Tailwind, Fastify, Prisma, PostgreSQL',
    link: 'https://todo-app-9w65.vercel.app',
    repo: 'https://github.com/caiosantsdev/todo-app',
    emoji: '📋',
  },
  {
    title: 'API REST',
    desc: 'API completa com autenticação, usuários e CRUD de tarefas em produção no Vercel.',
    tech: 'Fastify, TypeScript, Prisma, PostgreSQL',
    link: 'https://api-sand-five-99.vercel.app/health',
    repo: 'https://github.com/caiosantsdev/api',
    emoji: '⚡',
  },
  {
    title: 'Repo Template',
    desc: 'Template com ESLint, Prettier, Husky, Commitlint e CI/CD pronto para usar.',
    tech: 'TypeScript, ESLint, Husky, GitHub Actions',
    link: 'https://github.com/caiosantsdev/repo-template',
    repo: 'https://github.com/caiosantsdev/repo-template',
    emoji: '📦',
  },
  {
    title: 'Expense Tracker',
    desc: 'Controle financeiro pessoal com interface moderna e gráficos por categoria.',
    tech: 'React, TypeScript, Tailwind CSS, localStorage',
    link: 'https://expense-tracker-xi-mocha-beyyxum10d.vercel.app',
    repo: 'https://github.com/caiosantsdev/expense-tracker',
    emoji: '💰',
  },
];

export default function Projects() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Projetos</h2>
          <p className="text-slate-600 dark:text-slate-400">Alguns trabalhos recentes</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((p) => (
            <div key={p.title} className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-1">
              <div className="text-2xl mb-4">{p.emoji}</div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{p.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">{p.desc}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {p.tech.split(', ').map((tech, i) => (
                  <span key={i} className="px-2 py-1 text-xs rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">{tech}</span>
                ))}
              </div>
              <div className="flex gap-3">
                <a href={p.link} target="_blank" rel="noopener noreferrer" className="flex-1 px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition text-center">
                  Ver ao vivo
                </a>
                <a href={p.repo} target="_blank" rel="noopener noreferrer" className="flex-1 px-4 py-2 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-sm rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition text-center">
                  Código
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

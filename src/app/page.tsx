export const metadata = {
  title: 'Caio Santos | Desenvolvedor Full-Stack',
  description:
    'Crio aplicações web modernas com React, Next.js, TypeScript e Node.js. Ajudo negócios a crescer com soluções digitais eficientes.',
};

import Footer from './footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 selection:bg-indigo-500 selection:text-white">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-zinc-50/80 dark:bg-zinc-900/80 backdrop-blur border-b border-zinc-200 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold">
                C
              </div>
              <span className="font-bold text-xl tracking-tight">Caio Santos</span>
            </div>
            <div className="hidden md:flex gap-6 text-sm font-medium text-zinc-600 dark:text-zinc-400">
              <a
                href="#sobre"
                className="hover:text-indigo-600 dark:hover:text-indigo-400 transition"
              >
                Sobre
              </a>
              <a
                href="#servicos"
                className="hover:text-indigo-600 dark:hover:text-indigo-400 transition"
              >
                Serviços
              </a>
              <a
                href="#projetos"
                className="hover:text-indigo-600 dark:hover:text-indigo-400 transition"
              >
                Projetos
              </a>
              <a
                href="#contato"
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
              >
                Contato
              </a>
            </div>
            <button className="md:hidden text-zinc-600 dark:text-zinc-400">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 text-xs font-semibold mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-600"></span>
            </span>
            Disponível para projetos freelance
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
            Construo <span className="text-indigo-600 dark:text-indigo-400">aplicações web</span>{' '}
            <br />
            que resolvem problemas reais.
          </h1>
          <p className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 mb-10 max-w-2xl mx-auto">
            Desenvolvedor full-stack especializado em React, Next.js, TypeScript e Node.js. Crio
            APIs rápidas, interfaces modernas e sistemas completos para o seu negócio.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#contato"
              className="px-8 py-4 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-500/30 transform hover:-translate-y-1"
            >
              Começar um projeto
            </a>
            <a
              href="#projetos"
              className="px-8 py-4 border border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 rounded-xl font-medium hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-all"
            >
              Ver projetos
            </a>
            <a
              href="https://wa.me/5571983627631"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border border-indigo-600 dark:border-indigo-400 text-indigo-600 dark:text-indigo-400 rounded-xl font-medium hover:bg-indigo-600 hover:text-white transition-all flex items-center gap-2"
            >
              <span>📱</span> Falar no WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 border-y border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">3+</div>
              <div className="text-zinc-600 dark:text-zinc-400 text-sm mt-1">
                Anos de experiência
              </div>
            </div>
            <div>
              <div className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">6+</div>
              <div className="text-zinc-600 dark:text-zinc-400 text-sm mt-1">
                Projetos entregues
              </div>
            </div>
            <div>
              <div className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">100%</div>
              <div className="text-zinc-600 dark:text-zinc-400 text-sm mt-1">Foco em qualidade</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">24/7</div>
              <div className="text-zinc-600 dark:text-zinc-400 text-sm mt-1">
                Suporte após entrega
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Serviços */}
      <section id="servicos" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-4">Serviços</h2>
            <p className="text-zinc-600 dark:text-zinc-400">O que posso construir para você</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Sites e Landing Pages',
                desc: 'Páginas rápidas, responsivas e otimizadas para conversão com Next.js e Tailwind CSS.',
                icon: '🌐',
              },
              {
                title: 'APIs e Backend',
                desc: 'APIs RESTful com Fastify, Node.js, TypeScript e PostgreSQL. Integrações e automações.',
                icon: '⚡',
              },
              {
                title: 'Sistemas Full-Stack',
                desc: 'Aplicações completas com frontend React e backend conectado ao banco de dados.',
                icon: '🚀',
              },
            ].map((servico, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 hover:shadow-xl transition-shadow"
              >
                <div className="text-2xl mb-4">{servico.icon}</div>
                <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">
                  {servico.title}
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                  {servico.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projetos */}
      <section id="projetos" className="py-24 bg-zinc-100 dark:bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-4">Projetos</h2>
            <p className="text-zinc-600 dark:text-zinc-400">Alguns trabalhos recentes</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Todo App',
                desc: 'Aplicação de tarefas com autenticação, conectada a API própria em produção.',
                tech: 'React, Tailwind, Fastify, Prisma, PostgreSQL',
                link: 'https://todo-app-9w65.vercel.app',
                repo: 'https://github.com/caiosantsdev/todo-app',
              },
              {
                title: 'API REST',
                desc: 'API completa com autenticação, usuários e CRUD de tarefas em produção no Vercel.',
                tech: 'Fastify, TypeScript, Prisma, PostgreSQL',
                link: 'https://api-caio-b612.vercel.app/health',
                repo: 'https://github.com/caiosantsdev/api',
              },
              {
                title: 'Repo Template',
                desc: 'Template com ESLint, Prettier, Husky, Commitlint e CI/CD pronto para usar.',
                tech: 'TypeScript, ESLint, Husky, GitHub Actions',
                link: 'https://github.com/caiosantsdev/repo-template',
                repo: 'https://github.com/caiosantsdev/repo-template',
              },
            ].map((projeto, i) => (
              <div
                key={i}
                className="group p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:shadow-xl transition-all hover:-translate-y-1"
              >
                <div className="text-xl mb-3">{i === 0 ? '📋' : i === 1 ? '⚡' : '📦'}</div>
                <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition">
                  {projeto.title}
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-4">{projeto.desc}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {projeto.tech.split(', ').map((tech, j) => (
                    <span
                      key={j}
                      className="px-2 py-1 text-xs rounded bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3">
                  <a
                    href={projeto.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 px-4 py-2 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700 transition text-center"
                  >
                    Ver ao vivo
                  </a>
                  <a
                    href={projeto.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 px-4 py-2 border border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 text-sm rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition text-center"
                  >
                    Código
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contato */}
      <section id="contato" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-4">
              Vamos trabalhar juntos
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400">
              Tenho uma ideia de projeto? Me mande uma mensagem.
            </p>
          </div>
          <div className="rounded-3xl bg-indigo-600 p-8 md:p-12 shadow-xl shadow-indigo-500/20 text-white">
            <h3 className="text-2xl font-bold mb-6">Entre em contato</h3>
            <div className="flex flex-col gap-4">
              <a
                href="mailto:caio@example.com"
                className="flex items-center gap-3 hover:opacity-90 transition"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                caio@example.com
              </a>
              <a
                href="https://github.com/caiosantsdev"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:opacity-90 transition"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C-4.422 18.07-2.18-12-.775-12c-.485-.285-.176-.692.076-.83-.594-.624-.42-.687.21-.83.82-.123 1.195.639 1.195.639 1.292.84 2.237 1.293 2.237 2.124 1.437 0 4.137-1.424 4.137-1.424C6.45 17.77 9.531 15.55 9.531 15.55 10.15 15.69 11.55 13.92 12.82 13.92C14.85 13.68 16.07 14.37 16.07 14.37 18.54 14.32 21.05 13.37 21.05 13.37 21.58 14.22 23 13.04 23 12c0-6.627-5.373-12-12-12" />
                </svg>
                github.com/caiosantsdev
              </a>
              <a
                href="https://www.linkedin.com/in/caiosantsdev"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:opacity-90 transition"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm4.49 14.889h-3v-11h3v11zm0-11h3v11h-3v-11z" />
                </svg>
                linkedin.com/in/caiosantsdev
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

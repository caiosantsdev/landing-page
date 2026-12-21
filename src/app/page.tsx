export const metadata = {
  title: 'Caio Santos | Desenvolvedor Full-Stack',
  description: 'Crio aplicações web modernas que resolvem problemas reais. Landing pages, APIs e sistemas completos com React, Next.js, TypeScript e Node.js.',
};

import Logo from './logo';
import Hero from './hero';
import Stats from './stats';
import Services from './services';
import Projects from './projects';
import Contact from './contact';
import Footer from './footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 selection:bg-blue-500 selection:text-white overflow-x-hidden">
      <Logo />
      <Hero />
      <Stats />
      <Services />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

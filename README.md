# Landing Page Caio Santos

Landing page profissional para desenvolvedor full-stack. Seções de serviços, projetos, estatísticas e contato direto via WhatsApp.

## 🔗 Link ao vivo

https://landing-page-sipa.vercel.app

## 📸 Funcionalidades

- ✅ Hero section com call-to-action
- ✅ Estatísticas (anos de experiência, projetos, qualidade, suporte)
- ✅ Seção de serviços (Sites/Landing Pages, APIs, Sistemas Full-Stack)
- ✅ Seção de projetos com links ao vivo e código
- ✅ Seção de contato com email, GitHub e LinkedIn
- ✅ Botão direto de WhatsApp para contato rápido
- ✅ Design responsivo (mobile-first)
- ✅ Modo escuro/claro automático
- ✅ Animações sutis e transições suaves

## 🛠️ Stack

| Camada      | Tecnologia                       |
| ----------- | -------------------------------- |
| Framework   | Next.js 16 (App Router)          |
| Linguagem   | TypeScript                       |
| Estilização | Tailwind CSS v4                  |
| Fontes      | Geist (via next/font)            |
| Lint/Format | ESLint 9 + Prettier              |
| Git Hooks   | Husky + lint-staged + commitlint |
| Deploy      | Vercel                           |

## 🚀 Como rodar localmente

```bash
# Instalar dependências
npm install

# Rodar em modo desenvolvimento
npm run dev

# Build para produção
npm run build

# Iniciar servidor de produção
npm start
```

## 📁 Estrutura

```
landing-page/
├── src/
│   ├── app/
│   │   ├── page.tsx          # Página principal (todas as seções)
│   │   ├── footer.tsx        # Rodapé (componente cliente)
│   │   ├── layout.tsx        # Layout raiz + metadata
│   │   └── globals.css       # Estilos globais + Tailwind
│   └── ...
├── next.config.ts
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

## 📜 Convenções

- **Commits**: Conventional Commits (`feat:`, `fix:`, `chore:`)
- **Branch**: `master`
- **Lint-staged**: Formata e linta arquivos no commit

## 📄 Licença

MIT — Use livremente para seu portfólio.

## 🌐 Deploy

Hospedado na [Vercel](https://vercel.com): https://landing-page-sipa.vercel.app

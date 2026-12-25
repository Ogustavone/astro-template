# Astro Template

![Astro](https://img.shields.io/badge/Astro-7.5-BC52EE?logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6.x-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-06B6D4?logo=tailwindcss&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-22C55E)

Template de landing page em **Astro** com **TypeScript**, **Tailwind CSS v4** e **SEO centralizado**. Todos os dados institucionais, de contato e de localização ficam em um único arquivo (`src/data/site.ts`), que alimenta automaticamente as meta tags, o Open Graph e o JSON-LD (Schema.org) do site.

Ideal para quem quer sair do zero com uma base limpa, tipada, performática e pronta para ranquear — sem repetir configuração de SEO em cada página.

---

## Recursos principais

- **SEO a partir de uma única fonte de verdade** — nome, descrição, contatos, endereço e redes sociais vivem em `src/data/site.ts`.
- **Open Graph completo** — `og:title`, `og:description`, `og:image`, `og:url`, `og:locale`, `og:site_name` e `og:image:alt` gerados automaticamente.
- **Canonical e URLs absolutas** — resolvidas com `Astro.site`, evitando links relativos em compartilhamentos.
- **Schema.org (JSON-LD)** — marcação `LocalBusiness` com endereço, telefone, e-mail, áreas atendidas e `sameAs`.
- **Geo SEO** — meta `geo.region` e `geo.placename` derivadas da primeira cidade atendida e do estado.
- **Controle de indexação** — prop `noindex` (já aplicada na página 404).
- **Tailwind CSS v4** integrado via plugin Vite, com tema e fontes definidos em `src/styles/global.css`.
- **Fontes self-hosted** — Inter e Poppins via `@fontsource` (sem requisições a terceiros).
- **View Transitions** — navegação com `ClientRouter` habilitado no layout base.
- **Sitemap automático** via `@astrojs/sitemap`.
- **Tipagem estrita** — `astro/tsconfigs/strict` e alias `@/*` para `src/*`.
- **Zero JavaScript de framework** — apenas Astro, com ilhas de script quando necessário.

---

## Stack

| Camada | Tecnologia |
| :-- | :-- |
| Framework | [Astro](https://astro.build) 7.5 |
| Linguagem | TypeScript 6 (strict) |
| Estilos | Tailwind CSS 4.3 (`@tailwindcss/vite`) |
| Tipografia | `@fontsource/inter` e `@fontsource/poppins` |
| Ícones | `@lucide/astro` |
| SEO | `@astrojs/sitemap` |
| Runtime | Node.js `>=22.22.0` |

---

## Estrutura do projeto

```text
.
├── astro.config.mjs          # Integrações (sitemap), Tailwind, `site` e Vite
├── package.json
├── tsconfig.json             # Strict + alias `@/*` → `src/*`
├── src/
│   ├── components/
│   │   ├── Header.astro      # Cabeçalho global
│   │   ├── Footer.astro      # Rodapé global
│   │   └── seo/
│   │       ├── SEO.astro     # Meta tags, Open Graph, canonical e geo
│   │       └── SchemaOrg.astro# JSON-LD LocalBusiness
│   ├── data/
│   │   └── site.ts           # ⭐ Configuração central do site e SEO
│   ├── layouts/
│   │   └── Base.astro        # <html>, SEO, Header, Footer e slot
│   ├── pages/
│   │   ├── index.astro       # Rota `/`
│   │   └── 404.astro         # Rota `/404` (noindex)
│   └── styles/
│       └── global.css        # Tailwind, fontes e tokens do tema
└── public/                   # Assets estáticos (favicon, og-image, etc.)
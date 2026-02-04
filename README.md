This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Arquitetura SSG (Static Site Generation)

O projeto está configurado para **geração estática** em tempo de build.

### Estrutura

```
app/
  page.tsx              # Home (estática)
  layout.tsx            # Layout raiz
  not-found.tsx         # 404
  vehicles/
    page.tsx            # Listagem de veículos (estática)
    [id]/
      page.tsx          # Detalhe do veículo (SSG com generateStaticParams)
lib/
  vehicles.ts           # Dados/funções usadas em tempo de build
types/
  vehicle.ts            # Tipos TypeScript
```

### Como funciona

- **`output: "export"`** (em `next.config.ts`): o `next build` gera HTML/CSS/JS estáticos na pasta `out/`, prontos para qualquer host estático (GitHub Pages, S3, Netlify, etc.).
- **Páginas estáticas**: `app/page.tsx` e `app/vehicles/page.tsx` usam `dynamic = "force-static"` e leem dados em tempo de build.
- **Rotas dinâmicas**: `app/vehicles/[id]/page.tsx` usa `generateStaticParams()` para pré-renderizar uma página estática para cada `id` em tempo de build.

### Build e deploy

```bash
npm run build   # Gera os arquivos estáticos em out/
```

Para publicar, basta fazer upload da pasta `out/` em qualquer serviço de hospedagem estática.

### Trocar dados por API/CMS

Em `lib/vehicles.ts` você pode substituir os dados mock por `fetch()` em tempo de build (ex.: CMS headless, API interna). As funções são chamadas durante o build, então os dados ficam “congelados” no HTML gerado.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

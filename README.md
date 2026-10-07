# Matheus Lemes — Portfólio

Portfólio pessoal single-page construído com **Next.js 16 (App Router) + TypeScript + Tailwind CSS v4**.  
Sem libs de animação — todas as animações são CSS puro + hooks nativos.

## Stack

- **Next.js** 16.3.3 (App Router, Turbopack)
- **React** 19
- **TypeScript** 5
- **Tailwind CSS** v4 (theme tokens inline via `@theme`)
- **Fontes**: Space Grotesk · Inter · JetBrains Mono (Google Fonts)

## Estrutura de seções

| Seção | Descrição |
|---|---|
| Hero | Terminal build log animado → reveal do H1 |
| Sobre | Texto + cards de stats |
| Projetos | Grid 2 colunas com tilt 3D e glow |
| Experiência | Timeline vertical |
| Stack | Grid de badges por categoria |
| Contato | Links sociais + download do CV |

## Desenvolvendo localmente

```bash
npm run dev
# Abre em http://localhost:3000
```

## Build de produção

```bash
npm run build
npm start
```

## Deploy no Vercel

1. Push para um repositório GitHub
2. Importar no [vercel.com/new](https://vercel.com/new)
3. Zero configuração adicional necessária

## Antes do deploy — checklist

- [ ] Adicionar `public/cv-matheus-lemes.pdf` (currículo real)
- [ ] Atualizar a URL em `app/sitemap.ts` com o domínio final
- [ ] *(Opcional)* Adicionar `public/og-image.png` (1200×630) para preview social

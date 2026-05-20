# KRACKE Distribuidora

Site institucional-comercial premium para a KRACKE Distribuidora, criado com React, Vite, TypeScript, Tailwind CSS, Framer Motion e Lucide React.

## Como instalar

```powershell
npm install
```

## Como rodar local

```powershell
npm run dev
```

Abra o endereço informado pelo Vite, normalmente:

```text
http://localhost:5173/
```

## Como editar WhatsApp

O número e a mensagem padrão ficam em:

```text
src/lib/whatsapp.ts
```

Atualize `WHATSAPP_NUMBER` e `defaultWhatsAppMessage` conforme necessário.

## Como fazer build

```powershell
npm run build
```

Para testar o build localmente:

```powershell
npm run preview
```

## Como publicar na Vercel

1. Suba o projeto para um repositório Git.
2. Importe o repositório na Vercel.
3. Configure o framework como Vite.
4. Use `npm run build` como comando de build.
5. Use `dist` como diretório de saída.
6. Ajuste o domínio final e atualize URLs em `index.html`, `public/robots.txt` e `public/sitemap.xml`.

## Estrutura principal

```text
src/components
src/data/siteData.ts
src/lib/whatsapp.ts
```

Os textos comerciais, listas de serviços, produtos e segmentos ficam centralizados em `src/data/siteData.ts`.


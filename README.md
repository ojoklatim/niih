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

## Deployment on Cloudflare Pages

This project is optimized for **Cloudflare Pages** using the Next.js App Router.

### Steps to Deploy:
1.  **Connect to GitHub**: Push this repository to your GitHub account.
2.  **Create a New Project**: In the Cloudflare Dashboard, go to **Workers & Pages** > **Pages** > **Connect to Git**.
3.  **Build Settings**:
    *   **Framework Preset**: `None` (or `Next.js (App Router)`)
    *   **Build Command**: `npx @cloudflare/next-on-pages@1`
    *   **Build Output Directory**: `.vercel/output/static`
    *   **Node.js Version**: `18+` (Recommended)
4.  **Compatibility Flags**:
    *   **IMPORTANT**: Go to **Settings** > **Functions** > **Compatibility Flags**.
    *   Add the `nodejs_compat` flag to both **Production** and **Preview** environments.
5.  **Environment Variables**: Ensure you add any required environment variables in the Cloudflare settings.

The `next.config.ts` has been updated with `images.unoptimized: true` to ensure compatibility with Cloudflare's edge environment.

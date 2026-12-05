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

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Admin panel and product images

The admin panel is protected at `/login`. For local development, set
`ADMIN_USERNAME=admin` and `ADMIN_PASSWORD=admin` in `.env` (or leave both
unset to use those defaults). These credentials are for development only.
Production requires a unique password of at least 12 characters. Configure
these variables in your deployment environment:

- `ADMIN_USERNAME`: administrator username.
- `ADMIN_PASSWORD`: administrator password (at least 12 characters in production).
- `ADMIN_SESSION_SECRET`: random secret of at least 32 bytes. Generate one with
  `openssl rand -base64 32`.

Product image uploads (JPG, PNG, or WebP, up to 2 MB) are stored in Neon
PostgreSQL. Apply the included database migration before using the upload form:

```bash
pnpm exec prisma7 migrate dev
```

For production deployments, apply committed migrations with:

```bash
pnpm exec prisma7 migrate deploy
```

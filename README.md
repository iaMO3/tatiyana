# TATIYANA Commerce Clone

A production-oriented Next.js 15 ecommerce implementation inspired by the public shopping journey, layout patterns, and responsive behavior of the audited reference site. It uses original branding, placeholder products, and royalty-free placeholder imagery.

## Stack

- Next.js 15 App Router, React, TypeScript
- Tailwind CSS
- Prisma and PostgreSQL
- NextAuth credentials auth
- Zustand cart/wishlist/recently-viewed persistence
- React Query provider
- Stripe checkout route placeholder
- Cloudinary-ready product image fields

## Run Locally

```bash
npm install
cp .env.example .env
npx prisma generate
npx prisma migrate dev --name init
npm run prisma:seed
npm run dev
```

Open `http://localhost:3000`.

## Deployment

1. Create a PostgreSQL database and set `DATABASE_URL`.
2. Set `NEXTAUTH_SECRET`, `NEXTAUTH_URL`, Stripe keys, and Cloudinary keys.
3. Run `npx prisma migrate deploy`.
4. Deploy to Vercel or any Node host with `npm run build && npm run start`.

## Notes

The clone intentionally does not copy the reference site's logo, brand, product copy, product data, or protected images. All catalog content is generated for TATIYANA.

# Stellify

Stellify is an anonymous message app where each message is presented as a star in someone's night sky. People can send a flower, optional song, and heartfelt message to a user's public profile link.

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS + Framer Motion
- Supabase (`@supabase/supabase-js` + `@supabase/ssr`)
- Dynamic OG image route with `@vercel/og`

## Features

- Editorial landing, signup, login, profile, and inbox pages
- Public profile route: `u/[username]` for anonymous submissions
- Protected inbox route with SSR session checks and middleware
- Experience mode overlay with flower bloom, star background, and music playback
- Dynamic Open Graph image endpoint: `api/og?username=...`

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create local environment file:

```bash
cp .env.example .env.local
```

3. Fill Supabase env values in `.env.local`:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `NEXT_PUBLIC_SITE_URL`

4. Apply SQL schema from `supabase/schema.sql` in the Supabase SQL editor.

5. Start development server:

```bash
npm run dev
```

## Notes

- Add your own `.mp3` files in `public/songs/` matching `data/songs.ts` paths.
- Decorative SVG assets live in `public/svg/`.

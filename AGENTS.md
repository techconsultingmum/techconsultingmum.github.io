# Project Architecture Rules

- Keep industry page content and URL metadata in `src/data/industries-data.mjs`, shared by React pages and `scripts/seo-routes.mjs`, so navigation, static SEO pages, and the sitemap stay aligned.
- Keep the public chat API-key policy in `supabase/functions/_shared/chat-auth.ts` with Deno tests; the website widget must work when Authorization is absent.
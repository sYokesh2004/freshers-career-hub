# Freshers Career Hub

SEO-first career platform for Indian freshers. The site is built with Next.js 16, TypeScript, Tailwind CSS, and file-based Markdown content.

## What is included

- Landing page for the brand
- Pillar pages for jobs, companies, careers, interview questions, resume guides, salary guides, services, and newsletter
- File-based content under `content/jobs`, `content/companies`, and `content/careers`
- Dynamic detail pages for each content item
- `robots.txt` and `sitemap.xml`

## Development

```bash
npm run dev
```

## Local preview with ngrok

If you want to share the running app through ngrok, keep the Next.js server running on the local port and point the public site URL at your tunnel.

```bash
# terminal 1
npm run dev

# terminal 2
ngrok http 3000
```

Then set `NEXT_PUBLIC_SITE_URL` to the ngrok HTTPS URL before starting the app again, for example:

```bash
NEXT_PUBLIC_SITE_URL=https://your-tunnel.ngrok-free.app npm run dev
```

This keeps metadata, sitemap URLs, and robots.txt aligned with the link you share.

## Production build

```bash
npm run build
```

## Content workflow

1. Add a new Markdown file under the appropriate folder in `content/`.
2. Fill in the frontmatter fields such as `title`, `description`, and `publishedAt`.
3. Publish through GitHub and deploy to Cloudflare Pages or your chosen host.

## Notes

- The default site URL is configured in `src/lib/site.ts` and can be overridden with `NEXT_PUBLIC_SITE_URL`.
- The project is ready for expansion into more job pages, company pages, and career guides.

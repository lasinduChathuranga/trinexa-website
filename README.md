# TriNexa Technologies Website (Next.js 14 + TypeScript + Tailwind)

## Run locally
    npm install
    cp .env.example .env.local   # set NEXT_PUBLIC_SITE_URL
    npm run dev                  # http://localhost:3000
    npm run build && npm start   # production test

## Edit content
Business details, services, industries, areas, email, social links: `src/lib/site.ts`.
Logo: replace the `Logo` component in `src/components/ui.tsx` with `<Image src="/logo.png">` (file in `public/`).

## Deploy free (Vercel)
1. Push to GitHub. 2. vercel.com > New Project > import repo. 3. Add env var NEXT_PUBLIC_SITE_URL. 4. Deploy.
Domain: Project > Settings > Domains > add your domain, then set the DNS records Vercel shows at your registrar.
(Alternatives: Cloudflare Pages, Netlify.)

## Future-ready
Add `src/app/api/*` (email/DB), `src/app/blog`, `src/app/admin` without restructuring.

## View on your phone (same Wi-Fi)
Run `npm run dev`, find your PC's IPv4 address (`ipconfig` on Windows), then open `http://YOUR-PC-IP:3000` on the phone.
If it does not load, allow Node.js through Windows Firewall (Private networks). After deploying, the public URL works on any phone.

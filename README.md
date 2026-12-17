# Hapse Legacy Farms

A React and Vite website for the farm's crops, family history and agricultural consultancy. The site supports English and Marathi.

## Run locally

Use Node.js 22.12 or newer.

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

Vite serves the inquiry API in development and preview. Without email settings, the form returns a temporary error and visitors can use the farm's phone or email.

## Configure email

Copy `.env.example` to `.env` for local use. Set `RESEND_API_KEY` to a fresh key and `INQUIRY_FROM` to an address on a verified sending domain. `INQUIRY_TO` defaults to the farm inbox. Set the same variables in the deployment environment. Revoke the previously exposed key in Resend and keep the replacement server-side.

The endpoint validates submissions and sends plain-text messages with the visitor's address as Reply-To. Its in-memory rate limit is per running instance. Use a shared rate limiter at the host if you need a limit across multiple instances.

## Deploy

Vercel serves the generated HTML pages with clean URLs and the inquiry function at /api/send. Run npm run build to generate both language versions. Marathi uses the root routes, and English uses /en.

Set VITE_SITE_URL to the site's public origin, including https://. The build uses the Vercel production domain when that variable is absent and Vercel supplies its production-domain environment variable. With a public origin, the build writes canonical links, English and Marathi alternate links, social metadata, and sitemap.xml. Submit the production sitemap in Google Search Console after deployment.

The regional inquiries page is at /produce-inquiries and /en/produce-inquiries. It covers inquiries from Solapur, Dharashiv (Osmanabad), Latur, and nearby towns. Check availability, price, pickup, or transport with the farm before confirming an order. Check that a test inquiry reaches the farm inbox before relying on the live form.

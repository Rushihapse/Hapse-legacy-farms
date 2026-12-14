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

Vercel uses the checked-in Vite build and the `/api/send` function. Known browser routes rewrite to the site entry point. On another host, use equivalent SPA routing and provide a Node endpoint for `/api/send`.

Before publishing, confirm the farm's postal PIN and production domain. Once the domain is known, publish an absolute-URL sitemap pointing to the six public pages. Send a test inquiry and confirm that it arrives in the farm inbox.

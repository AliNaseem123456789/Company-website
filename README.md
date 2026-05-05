## 3S SMART SOLUTIONS STAR INC Marketing Site

This repository contains the marketing website for **3S SMART SOLUTIONS STAR INC**, an IT services and technology consulting company based in New York.

The site is built as a single-page application with multiple routed pages (home, services, about, training, blog, contact, careers, case studies, and legal pages).

### Tech stack

- Vite
- TypeScript
- React
- React Router
- shadcn-ui
- Tailwind CSS

### Getting started

```sh
npm install
npm run dev
```

The app will start on the port configured in `vite.config.ts` (default `8080` in this project).

### Production build

```sh
npm run build
npm run preview
```

### Careers application backend

The careers page posts applications (including resume uploads) to a backend API endpoint.  
Configure and deploy the accompanying Node/Express server and set the appropriate environment variables for email delivery before using it in production.

### SEO and structured data

The site includes:

- Per-page titles and meta descriptions
- JSON-LD structured data for organization, local business, services, blog articles, and job postings
- `robots.txt` and `sitemap.xml` in the `public` folder

Update canonical URLs and any environment-specific configuration before going live.


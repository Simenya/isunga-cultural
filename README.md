# Isunga Cultural Community Tours

A responsive, SEO-focused Next.js website for Isunga Cultural Community Tours near Kibale National Park, Uganda.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production checks

```bash
npm run lint
npm run build
npm start
```

## Structure

- `app/` — pages, metadata, sitemap, robots rules and global styles
- `components/` — reusable interactive and layout components
- `data/` — activity and shared site content
- `public/images/` — optimized source images served through Next.js

Experience pages are statically generated from `data/activities.json`. Card images, summaries and categories are configured in `data/site.js`.

The booking form retains Netlify form attributes for deployments that support Netlify Forms. Configure the production form handler for another hosting provider before accepting live reservations.

# fpmartinez10.github.io

Personal site of Felipe P. Martinez. Built with [Astro](https://astro.build) and Tailwind, deployed with the GitHub Pages Action. Structure inspired by [joon-klaps.github.io](https://joon-klaps.github.io); no code copied.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # type check + static build into dist/
```

## Edit content

| What | Where |
|---|---|
| Name, links, feature flags | `src/data/site.ts` |
| Jobs and education (set `country` for the flag) | `src/content/work/*.md` (logos in `src/assets/logos/`) |
| Projects | `src/content/projects/*.md` |
| Publications | `src/data/publications.yaml`, then set `showPublications: true` in `site.ts` |
| Certificates | `src/data/certificates.yaml` |

## Contact form

The form posts to [Web3Forms](https://web3forms.com). The access key comes from the repo secret `PUBLIC_WEB3FORMS_KEY` at build time (locally: copy `.env.example` to `.env`). The key is public in the built HTML by design and is never committed. Without a key the page shows an e-mail link instead.

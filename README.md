# Bob Kaizer Alap-ap: portfolio

One-page static site built with Astro, plain CSS and a little vanilla JavaScript.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
npm run preview  # serve the built site
```

## Editing content

Everything on the page comes from **`src/data/site.ts`**. Empty strings and empty
arrays are not rendered, so missing items simply don't appear.

Still to fill in (search the file for `TODO`):

- `profile.city`: adds "based in …" to the intro line
- `profile.linkedin`: adds a LinkedIn row to Contact
- IMS `stack`
- HRIS `status`
- KuryentSee `summary` and `stack`
- `links` on any project, e.g. `[{ label: 'Live site', href: 'https://…' }]`

"Project details" only shows up on a project that has a stack, status or links.

## Adding project screenshots

1. Put the image (PNG/JPG, full size) in `src/assets/projects/`.
2. Import it at the top of `src/data/site.ts`:
   ```ts
   import macroHome from '../assets/projects/macrosync-home.png';
   ```
3. Add `src` and `alt` to one of that project's `shots`:
   ```ts
   shots: [{ kind: 'phone', src: macroHome, alt: 'MacroSync home screen with daily macro totals' }, …]
   ```

Shots without a `src` show as a dashed placeholder of the right shape. The build
turns every image into responsive, compressed WebP. Only the first project
loads straight away; the rest are lazy-loaded.

`layout` sets how each project row is arranged on wide screens:
`phones`, `wide`, `wide-document` or `side`.

## Certificates

The PNGs in `src/assets/certificates/` were rendered from the original PDFs, and
the build serves them as WebP. To add a certificate, drop its image in that
folder, import it in `site.ts` and add an entry. The list sorts itself newest first.

## Deploying to Vercel

Import the repository in Vercel. It detects Astro automatically
(build command `npm run build`, output `dist`), and no extra config is needed.

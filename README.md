# sharpartgames.com

Portfolio site for Ryan Latimer / Sharp Art Games, built with [Astro](https://astro.build).

## Run it locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

## Add or edit a project

Each project is one Markdown file in `src/content/projects/`. Copy an existing one and change the front matter:

| Field      | What it does                                                       |
| ---------- | ------------------------------------------------------------------ |
| `title`    | Project name                                                       |
| `kind`     | `game` or `software` (decides which section it shows in)           |
| `order`    | Position within its section, lowest first                          |
| `summary`  | One or two sentences shown on the home page                        |
| `status`   | e.g. `Early prototype`, `Live`                                     |
| `role`     | What you did on it                                                 |
| `stack`    | List of tools and languages                                        |
| `links`    | Optional buttons: `- label: Play on itch.io` / `href: https://...` |
| `image`    | Optional screenshot in `public/`, e.g. `/images/hook-and-shoot.png` |
| `imageAlt` | Description of the screenshot                                      |

The body below the front matter becomes the project's own page.

Your name, GitHub, email and LinkedIn are set in `src/site.ts`.

## Deploying

Pushing to `main` builds the site and publishes it to GitHub Pages (`.github/workflows/deploy.yml`). Because Pages deploys through GitHub Actions, the custom domain must be set in **Settings → Pages**; `public/CNAME` alone is not enough.

One-time setup:

1. In the repo on GitHub, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
2. At your domain registrar, add DNS records for `sharpartgames.com`:
   - Four `A` records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - A `CNAME` record for `www` pointing to `rlatsharp.github.io`
3. Back in **Settings → Pages**, enter `sharpartgames.com` as the custom domain and tick **Enforce HTTPS** once it's available.

GitHub Pages on a private repository needs a paid GitHub plan. On a free plan, make this repo public (nothing in it is secret).

# Moving to the salon's own domain

Nothing here should be done without the owner's approval. **The domain must be registered in the salon owner's name**, not AURI DIGITAL's, so that she always controls it.

## 1. Buy the domain (owner)

- A `.hr` domain, for example `bellagrooming.hr` (availability not checked), is registered through a CARNET-accredited registrar. A `.com` domain works the same way.
- Turn on auto-renew. Keep the registrar login with the owner.

## 2. Verify the domain on GitHub (prevents takeover)

GitHub → _Settings_ (account or organisation that owns the repo) → _Pages_ → _Add a domain_. GitHub shows a `TXT` record such as `_github-pages-challenge-rjovicic.<domain>`.

Add that record at the DNS provider and press _Verify_.

## 3. DNS records

| Host (name) | Type  | Value                 |
| ----------- | ----- | --------------------- |
| `@` (apex)  | A     | `185.199.108.153`     |
| `@`         | A     | `185.199.109.153`     |
| `@`         | A     | `185.199.110.153`     |
| `@`         | A     | `185.199.111.153`     |
| `@`         | AAAA  | `2606:50c0:8000::153` |
| `@`         | AAAA  | `2606:50c0:8001::153` |
| `@`         | AAAA  | `2606:50c0:8002::153` |
| `@`         | AAAA  | `2606:50c0:8003::153` |
| `www`       | CNAME | `rjovicic.github.io.` |

Pick one main address. `www.<domain>` is the usual choice; GitHub redirects the other one to it.

Check the addresses against GitHub's current documentation ("Managing a custom domain for your GitHub Pages site") on the day you set them up.

## 4. Switch the site (no code change)

1. Repository → Settings → Secrets and variables → Actions → **Variables**:
   - `SITE_URL` = `https://www.<domain>`
   - `BASE_PATH` = `/`
2. Repository → Settings → **Pages** → _Custom domain_: `www.<domain>` → Save. With Actions deployments no `CNAME` file is needed in the repo.
3. Re-run _Deploy to GitHub Pages_. Canonical URL, sitemap, robots.txt, Open Graph tags and JSON-LD all switch to the new domain.
4. When the certificate is issued (minutes to an hour), tick **Enforce HTTPS**.

Test the root-path build locally first:

```bash
SITE_URL=https://www.<domain> BASE_PATH=/ npm run build && SITE_URL=https://www.<domain> BASE_PATH=/ npm run qa
```

## 5. After the switch

- [ ] `https://<domain>` and `https://www.<domain>` both reach the site over HTTPS, and one redirects to the other.
- [ ] The old `https://rjovicic.github.io/BellaGrooming/` redirects to the new domain. GitHub does this for project sites once a custom domain is set.
- [ ] Google Search Console: add a _Domain_ property and submit `https://www.<domain>/sitemap-index.xml`.
- [ ] Put the new address on the Google Business Profile, Instagram and Facebook.

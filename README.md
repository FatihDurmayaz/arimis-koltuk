# Arimis Koltuk web sitesi

Astro ile statik site. Türkçe `/`, İngilizce `/en/`. Tasarım notları: `DESIGN.md`.

## Çalıştırma

```bash
npm install
npm run dev            # http://localhost:4321/arimis-koltuk/
```

## İçerik

- Tüm metinler: `src/data/site.ts` (TR + EN)
- Ürünler: `src/data/products.json` (`scripts/products.mjs` eski `products.js`ten üretir)
- Ürün görselleri: `public/img/p/` (`scripts/conv.mjs` ile kırpılıp WebP'ye çevrilir)

## Yayın (GitHub Pages, ücretsiz)

`astro.config.mjs` içinde `SITE` ve `BASE` varsayılanı `https://fatihdurmayaz.github.io/arimis-koltuk/`.
Kendi alan adı alınırsa: `SITE=https://alanadi.com BASE=/` ve `public/robots.txt` güncellenir.

1. Bu klasörü bir GitHub deposunun `main` dalına gönderin.
2. Depo → Settings → Pages → Source: **GitHub Actions**.
3. `.github/workflows/deploy.yml` her push'ta derleyip yayınlar.

Yerel kontrol: `BASE=/ npm run build && npx serve dist`.

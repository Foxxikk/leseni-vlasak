# Lešení Vlasák – web (MVP)

Webová prezentace a poptávkový systém pro pronájem a montáž lešení.
Postaveno na **Next.js 14 + Tailwind CSS**. Nasazení: **GitHub → Vercel**.

## Funkce

- Domovská stránka, Služby, O nás, Kontakt
- **Poptávkový formulář** (serverless API, anti-spam honeypot, GDPR souhlas)
- **Kalkulačka orientační ceny** s předvyplněním poptávky
- **Galerie realizací**
- **Blog / aktuality**
- SEO: meta tagy, Open Graph, sitemap.xml, robots.txt, LocalBusiness schema

## Než spustíš

Uprav firemní údaje a ceník v souboru **`lib/config.js`**.
Články blogu jsou v **`lib/posts.js`**.

## Lokální spuštění

```bash
npm install
npm run dev
# web běží na http://localhost:3000
```

## Nahrání na GitHub (jeden příkaz)

Potřebuješ nainstalovaný [GitHub CLI](https://cli.github.com) (`gh auth login`).
Ve složce projektu spusť:

```bash
git init -b main && git add -A && git commit -m "Lešení Vlasák – MVP" && gh repo create leseni-vlasak --public --source=. --push
```

Nemáš `gh`? Vytvoř prázdný repozitář na github.com a pak:

```bash
git init -b main && git add -A && git commit -m "Lešení Vlasák – MVP" && git remote add origin https://github.com/UZIVATEL/leseni-vlasak.git && git push -u origin main
```

(nahraď `UZIVATEL` svým jménem)

## Nasazení na Vercel

1. Přihlas se na [vercel.com](https://vercel.com) přes GitHub.
2. **Add New → Project** a vyber repozitář `leseni-vlasak`.
3. Vercel rozpozná Next.js automaticky – klikni **Deploy**.
4. (Volitelně) v **Settings → Environment Variables** přidej:
   - `RESEND_API_KEY` – aby poptávky chodily e-mailem (účet na [resend.com](https://resend.com))
   - `INQUIRY_TO`, `INQUIRY_FROM`, `SITE_URL`
5. Po nasazení napoj vlastní doménu v **Settings → Domains**.

> Bez `RESEND_API_KEY` web funguje hned, poptávky se zatím jen logují v Vercel logu.
> E-maily zapneš kdykoli později přidáním klíče.

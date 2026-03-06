# SPWM Marketplace

Hub-side for SPWM med tre portaler: Dashboard 2026, Innløse eller beholde, Gradvis implementering.

## Lokal utvikling

```bash
npm install
npm run dev
```

Åpne [http://localhost:3000](http://localhost:3000).

## Bygg (statisk export)

```bash
npm run build
```

Genererer mappen `out/` som kan serveres statisk.

## Deploy til GitHub Pages

Koden er satt opp for [GitHub Pages](https://edbro78.github.io/ny_marketplace2026.github.io/). Ved push til `main` eller `master` bygger GitHub Actions prosjektet og deployer automatisk.

1. I repo-innstillingene: **Settings → Pages → Build and deployment → Source**: velg **GitHub Actions**.
2. Push til `main` – workflowen bygger og publiserer siden.

Siden blir tilgjengelig på: **https://edbro78.github.io/ny_marketplace2026.github.io/**

# RekenRace

Een 3D-rekenspel in de browser. Rijd over de snelweg, ontwijk verkeer en los elke 15 seconden een som op.

## Auto's

1. Bugatti
2. Ferrari
3. Lamborghini
4. Formule 1
5. Boaz Auto

## Spelen

```bash
npm install
npm run dev
```

Open daarna het adres dat Vite toont.

- Sturen: pijltjes of A/D
- Gas: pijl omhoog of W
- Remmen: pijl omlaag of S
- Som: typ het antwoord en druk op Enter

Bots je, dan begin je de rit opnieuw. Ga je te langzaam, dan ontploft de snelheidsbom. De politie zit achter je aan.

## GitHub Pages

Bouw een pakket dat je direct kunt hosten:

```bash
npm install
npm run build:pages
```

De map `pages-dist` is de complete site. Die kun je als root van GitHub Pages gebruiken.

Lokaal controleren:

```bash
npm run preview:pages
```

Na een push naar `main` bouwt GitHub Actions hetzelfde pakket en zet het live op Pages.

## 3D-modellen

De auto's komen uit de CC0-packs Car Park and Road Vehicle Fleet en Vehicle Collection HD van 3DAssets.dev.

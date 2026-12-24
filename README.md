# Helt feil

Partyspill på nett for 2–12 spillere, på hver sin mobil. Én leser opp spørsmålet, og de andre trykker på det *gale* svaret, hver gang.

Verten velger variant i rommet: **Alltid feil** (standard) eller **Veksling**, der man skal svare riktig når flaggermusa snur seg.

## Kjør lokalt

    npm install
    npm start

Åpne http://localhost:3000. QR-koden peker på adressen du selv har åpnet, så for å teste med mobil på samme nett må du åpne spillet med maskinens IP-adresse, for eksempel http://192.168.1.20:3000. `npm test` kjører testene.

## Legg ut på nett

Spillet trenger en vert som kjører Node eller Docker og støtter WebSocket. Rene statiske verter, som GitHub Pages, holder ikke.

- **Render:** legg koden i et GitHub-repo, velg New → Blueprint og pek på repoet. `render.yaml` er klar.
- **Andre:** bruk `Dockerfile`. Appen lytter på `PORT`.

Kjør bare **én** instans. Rommene ligger i minnet, så de forsvinner ved omstart.

## Endre spillet

- Spørsmål (500 stk.): `questions.js`, én linje per spørsmål, delt i typene `refleks`, `vri` og `lur`. Siste felt er kategorien, som også styrer fargene (`.t-…` i `style.css`) og landskapet (`#scene` i `index.html`). Endrer du antallet, må du også endre tallet i testen.
- Tider: `T` øverst i `server.js`. Poeng: `STEPS` og `MISS` samme sted.
- Utseende: `public/`.

QR-koden lages med qrcode-generator (MIT, Kazuhiko Arase). Skriften Rubik er lisensiert under SIL OFL, se `RUBIK-LICENSE.txt`.

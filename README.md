# Probir

Lokalni alat za samoprocjenu ADHD-a i autističnih obilježja. Sučelje je na hrvatskom. Obrada je u pregledniku: nema poslužitelja, prijave ni baze.

Ovaj korak donosi dizajn-sustav, naslovnicu i praznu ljusku procjene (jedna stavka po zaslonu, trak napretka, kontrole s tipkovnice). Baza pitanja, bodovanje i PDF sažetak još nisu uključeni.

## Pokretanje

```bash
npm install
npm run dev
```

Aplikacija sluša na [http://localhost:4731](http://localhost:4731).

## Provjera

```bash
npm run lint
npm run build
```

## Proba na telefonu

Repozitorij je javan: [github.com/davaly40/probir](https://github.com/davaly40/probir).

Na telefonu otvori [Render deploy](https://render.com/deploy?repo=https://github.com/davaly40/probir), potvrdi statički site i pričekaj adresu. Ta se adresa otvara u pregledniku mobitela. `render.yaml` gradi `dist` i preusmjerava nepoznate putanje na `index.html`, pa rute poput `/procjena/asrs` rade i kad se stranica osvježi.

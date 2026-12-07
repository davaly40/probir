# Probir

Lokalni alat za samoprocjenu pažnje, impulzivnosti i autističnih obilježja. Sučelje je na hrvatskom. Obrada je u pregledniku: nema poslužitelja, prijave ni baze.

Tri izvorna upitnika (PAZ, OBR, TIJ) s primjerom uz svako pitanje, Go/No-Go test i sažetak koji se preuzima kao PDF ili ispisuje. Odgovori ostaju u `localStorage` dok ih korisnik ne obriše. Pitanja su pisana za Probir i pokrivaju područja kliničkog razgovora. Nisu prijepis zaštićenih obrazaca. Prije procjene sprema se godina rođenja i svakodnevica, samo u pregledniku, da se primjeri prilagode. Ime se ne traži. Test reakcije za osobe mlađe od 18 godina koristi kvadrat i krug, a za odrasle i trokut. Uvjeti, privatnost i kolačići su na `/uvjeti`, `/privatnost` i `/kolacici`.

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

Na telefonu otvori [Render deploy](https://render.com/deploy?repo=https://github.com/davaly40/probir), potvrdi statički site i pričekaj adresu. Ta se adresa otvara u pregledniku mobitela. `render.yaml` gradi `dist` i preusmjerava nepoznate putanje na `index.html`, pa rute poput `/procjena/paznja` i `/rezultat` rade i kad se stranica osvježi.

Nakon nove inačice na GitHubu, na Renderu pokreni ručni deploy ako se site ne osvježi sam.

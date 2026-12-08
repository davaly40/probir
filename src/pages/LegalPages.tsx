import { useEffect } from "react";
import type { ReactNode } from "react";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";

function Frame({ title, children }: { title: string; children: ReactNode }) {
  useEffect(() => {
    document.title = `${title}: Probir`;
  }, [title]);

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader links={[{ label: "Početna", to: "/" }]} />
      <main id="sadrzaj" className="mx-auto w-full max-w-3xl flex-1 px-5 py-8 md:px-8">
        <h1 className="text-[34px] font-semibold leading-[1.15] tracking-[-0.03em] text-ink">{title}</h1>
        <div className="mt-6 flex flex-col gap-4 text-[17px] leading-[1.5] text-ink">{children}</div>
      </main>
      <SiteFooter />
    </div>
  );
}

export function TermsPage() {
  return (
    <Frame title="Uvjeti korištenja">
      <p>
        Probir je besplatan alat u pregledniku za samoprocjenu pažnje, obilježja spektra autizma,
        raspoloženja, tjeskobe i osobnosti. Rješavanje i dobivanje rezultata su besplatni, bez prijave i bez naknade na kraju.
        Čine ga upitnici o pažnji, obrascima, raspoloženju, tjeskobi, snu, traumi i osobnosti te kratki test reakcije. Osoba koja odgovara o sebi može
        zasebno ispuniti raspoloženje i tjeskobu. San ide uz pažnju. Trauma je od šesnaeste
        godine, bez opisa događaja. Osobnost opisuje pet crta. Nema dobrog ni lošeg rezultata. Na kraju dobivate sažetak koji možete
        čitati na zaslonu, preuzeti kao PDF ili ponijeti na razgovor sa stručnjakom.
      </p>
      <p>
        Od četvrte godine upitnike može ispuniti roditelj ili skrbnik, o djetetu. Ime djeteta se ne
        traži. Od desete godine osoba odgovara o sebi. Prije pitanja upisuje se godina rođenja i
        bira vrtić, škola, posao ili svakodnevica. Prema tome se mijenjaju primjeri. Test reakcije
        dijete radi samo, otprilike od desete godine, i ima dječju i odraslu inačicu.
        Raspoloženje i tjeskoba nisu predviđeni za dijete mlađe od deset godina.
      </p>
      <p>
        Pitanja su napisana za Probir, svakodnevnim hrvatskim jezikom, i uz svako stoji primjer. Nisu
        prijepis službenih obrazaca ASRS, AQ ni RAADS-R. Ti obrasci nisu zaključani. Njihov točan tekst
        pripada autorima, a objava na stranici ima svoja pravila. Besplatno rješavanje ta pravila ne skida.
      </p>
      <p>
        Dijagnozu postavlja stručnjak. Probir je ne postavlja i nije medicinski proizvod. Sažetak nije
        klinički nalaz i ne zamjenjuje pregled. Nemojte po njemu samom odlučivati o liječenju, školi
        ili poslu.
      </p>
      <p>
        Korištenje je besplatno i račun nije potreban. Procjenu možete prekinuti. U sažetku unos
        možete obrisati: odgovore, godinu rođenja, svakodnevicu i rezultat testa reakcije.
      </p>
      <p>
        Svrha projekta je osobni sažetak za razgovor sa stručnjakom.
      </p>
      <p>Ako se s ovim uvjetima ne slažete, alat nemojte koristiti.</p>
    </Frame>
  );
}

export function PrivacyPage() {
  return (
    <Frame title="Politika privatnosti">
      <p>
        Ime i prezime se ne koriste. Ne traže se ni e-pošta, adresa ni telefonski broj. Račun ne
        postoji.
      </p>
      <p>
        Procjena traži godinu rođenja i odabir škole, posla ili svakodnevice, da primjeri odgovaraju
        dobi. Upitnici traže odgovore o pažnji, impulzivnosti i obrascima. Test reakcije bilježi
        pogotke, promašaje i vrijeme odgovora.
      </p>
      <p>
        Ti podaci služe sažetku. Ne prodaju se i ne ustupaju oglašivačima.
      </p>
      <p>
        Probir nije načinjen da prikuplja ime djeteta. Ime se ne traži ni od djece ni od odraslih ni
        od roditelja koji ispunjava upitnik. Traži se godina rođenja, da primjeri odgovaraju dobi.
        Upitnike za dijete od četvrte godine ispunjava roditelj ili skrbnik. Od desete godine osoba
        odgovara o sebi. Test reakcije u mlađoj dobi nije predviđen.
      </p>
      <p>Kontakt izdavača navest ćemo kad Probir dobije registriranog izdavača.</p>
    </Frame>
  );
}

export function CookiesPage() {
  return (
    <Frame title="Kolačići">
      <p>
        Probir ne postavlja kolačiće za praćenje, oglašavanje ni analitiku. Ne prati vas na drugim
        stranicama. Prozor s pitanjem o privoli se ne prikazuje, jer takvih kolačića nema.
      </p>
      <p>U sažetku unos možete obrisati.</p>
    </Frame>
  );
}

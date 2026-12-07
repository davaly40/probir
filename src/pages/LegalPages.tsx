import { useEffect } from "react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { navLinkClass } from "../lib/classes";

function Frame({ title, children }: { title: string; children: ReactNode }) {
  useEffect(() => {
    document.title = `${title}: Probir`;
  }, [title]);

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader
        nav={
          <Link className={navLinkClass} to="/">
            Početna
          </Link>
        }
      />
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
        Probir je besplatan alat u pregledniku za samoprocjenu pažnje, impulzivnosti i autističnih
        obilježja. Čine ga tri upitnika i kratki test reakcije. Na kraju dobivate sažetak koji možete
        čitati na zaslonu, preuzeti kao PDF ili ponijeti na razgovor sa stručnjakom.
      </p>
      <p>
        Od četvrte godine upitnike može ispuniti roditelj ili skrbnik, o djetetu. Ime djeteta se ne
        traži. Od desete godine osoba odgovara o sebi. Prije pitanja upisuje se godina rođenja i
        bira vrtić, škola, posao ili svakodnevica. Prema tome se mijenjaju primjeri. Test reakcije
        dijete radi samo, otprilike od desete godine, i ima dječju i odraslu inačicu.
      </p>
      <p>
        Pitanja su napisana za Probir, svakodnevnim hrvatskim jezikom, i uz svako stoji primjer. Nisu
        prijepis zaštićenih obrazaca ASRS, AQ ni RAADS-R.
      </p>
      <p>
        Dijagnozu postavlja stručnjak. Probir je ne postavlja i nije medicinski proizvod. Sažetak nije
        klinički nalaz i ne zamjenjuje pregled. Nemojte po njemu samom odlučivati o liječenju, školi
        ili poslu.
      </p>
      <p>
        Korištenje je besplatno i račun nije potreban. Procjenu možete prekinuti. U sažetku unos
        možete obrisati: odgovore, godinu rođenja, svakodnevicu i mjere reakcije.
      </p>
      <p>
        Svrha projekta je osobni sažetak za razgovor sa stručnjakom. Predviđeno je i kasnije
        istraživanje obrazaca, bez prepoznavanja osobe. Istraživačka baza nije uspostavljena, pa se
        unos s uređaja ne šalje.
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
        Na uređaju se spremaju godina rođenja, odabir škole, posla ili svakodnevice, odgovori na
        pitanja i mjere testa reakcije. Mjere uključuju pogotke, promašaje i vrijeme odgovora.
      </p>
      <p>
        Zapis stoji u lokalnoj pohrani preglednika, na telefonu ili računalu na kojem radite
        procjenu. Drugi ga uređaj ne dobiva. Ostaje dok ga ne obrišete u sažetku ili dok u
        pregledniku ne očistite podatke ove stranice. Ako ste PDF spremili, ta kopija ostaje kod
        vas.
      </p>
      <p>
        Zapis služi vašem sažetku i tome da primjeri te test reakcije odgovaraju dobi. Svrha
        projekta je taj sažetak, a kasnije i istraživanje obrazaca bez prepoznavanja osobe.
        Istraživačka baza nije uspostavljena, pa ovaj unos u nju ne ulazi. Podaci se ne prodaju i ne
        ustupaju oglašivačima.
      </p>
      <p>
        Probir nije načinjen da prikuplja ime djeteta. Ime se ne traži ni od djece ni od odraslih ni
        od roditelja koji ispunjava upitnik. Traži se godina rođenja, da primjeri odgovaraju dobi.
        Upitnike za dijete od četvrte godine ispunjava roditelj ili skrbnik. Od desete godine osoba
        odgovara o sebi. Test reakcije u mlađoj dobi nije predviđen.
      </p>
      <p>Kontakt izdavača bit će naveden kad usluga dobije registriranog izdavača.</p>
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
      <p>
        Odgovori, godina rođenja, svakodnevica i mjere testa spremaju se u lokalnu pohranu
        preglednika. Preglednici je zovu localStorage. To nije kolačić. Služi samo da sažetak ostane
        na ovom uređaju ako stranicu zatvorite i kasnije je opet otvorite.
      </p>
      <p>
        Zapis brišete u sažetku. Možete i u pregledniku očistiti podatke ove stranice. Ako obrišete
        samo kolačiće, lokalna pohrana ostaje, jer nije kolačić.
      </p>
    </Frame>
  );
}

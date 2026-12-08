import { useEffect } from "react";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";

export function AboutPage() {
  useEffect(() => {
    document.title = "O nama: Probir";
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader links={[{ label: "Početna", to: "/" }]} />
      <main id="sadrzaj" className="mx-auto w-full max-w-3xl flex-1 px-5 py-8 md:px-8">
        <h1 className="max-w-[22rem] text-[34px] font-semibold leading-[1.15] tracking-[-0.03em] text-ink">
          O nama
        </h1>
        <p className="mt-4 max-w-[40rem] text-[17px] leading-[1.5] text-ink">
          Probir je besplatna platforma iz Rijeke. Pokrenuli smo je da osoba može složiti vlastite
          odgovore i odmah vidjeti sažetak, bez prijave i bez naknade na kraju. Mnogi slični testovi
          puštaju rješavanje besplatno, a rezultat ostave iza plaćanja. Kod nas su i rješavanje i
          rezultat besplatni.
        </p>

        <h2 className="mt-8 text-[20px] font-semibold tracking-[-0.02em] text-ink">Zašto postoji</h2>
        <p className="mt-3 text-[17px] leading-[1.5] text-ink">
          Teškoće s pažnjom, obrascima u društvu i osjetilima, tjeskobom, teškim raspoloženjem i
          iscrpljenošću često se prepoznaju kasno. Ako se to ranije prepozna, to još nije
          dijagnoza. Daje čovjeku jasniji razgovor sa stručnjakom i razlog da krene raditi na sebi
          prije nego što tegobe otežaju svakodnevicu.
        </p>
        <p className="mt-3 text-[17px] leading-[1.5] text-ink">
          To vrijedi za dijete, za roditelja koji odgovara o djetetu, i za odraslu osobu koja
          odgovara o sebi. Sažetak se može pročitati na zaslonu, preuzeti i ponijeti na pregled.
          Dijagnozu i dalje postavlja stručnjak.
        </p>

        <h2 className="mt-8 text-[20px] font-semibold tracking-[-0.02em] text-ink">Što brojke kažu</h2>
        <p className="mt-3 text-[17px] leading-[1.5] text-ink">
          Prema podacima Registra koje je u prosincu 2026. prenio HRT pozivom na Hrvatski zavod za
          javno zdravstvo, u Hrvatskoj je evidentirano 7.860 osoba s poremećajem iz spektra
          autizma. Oko 70 % njih čine djeca i mladi do 19 godina. U odnosu na 6.909 osoba
          evidentiranih 2025., broj je tijekom 2026. veći za 951 osobu, odnosno 13,8 %.
        </p>
        <p className="mt-3 text-[17px] leading-[1.5] text-ink">
          Novinski naslov o rastu od 140 % odnosi se na šest godina, ne na jednu godinu i ne
          samo na djecu. Od 3.263 osobe u registru 2020. do 7.860 osoba 2026. rast je oko 141 %.
          Predsjednica Društva za preventivnu i socijalnu pedijatriju Mirjana Kolarek Karakaš taj
          rast dijagnoza povezuje sa širom definicijom spektra, ranijim prepoznavanjem i boljom
          dijagnostikom. Nekad se dijagnoza postavljala uglavnom u najtežim oblicima. Danas spektar
          uključuje i osobe koje bi ranije dobile općenitiji opis teškoće.
        </p>
        <p className="mt-3 text-[17px] leading-[1.5] text-ink">
          Anksioznost i teško raspoloženje nisu samo tema odraslih. U istraživanju ESPAD, koje je
          Hrvatski zavod za javno zdravstvo proveo u proljeće 2024. među učenicima od 16 godina,
          8,2 % navodi umjerene anksiozne smetnje u zadnjih sedam dana, a 2 % teške ili vrlo
          teške. Barem četiri od šest depresivnih smetnji, većinu vremena u tih sedam dana, navodi
          5,4 %. Taj udio rastao je nakon 2011., a 2024. je ostao na razini 2019.
        </p>
        <p className="mt-3 text-[17px] leading-[1.5] text-ink">
          Među studentima, u istraživanju EUROSTUDENT VIII za akademsku godinu 2021./2022., 27,5 %
          iskazalo je problem s anksioznošću. Riječ je o vlastitoj prijavi, ne o postavljenoj
          dijagnozi. Hrvatski zavod za javno zdravstvo u pregledu vodećih javnozdravstvenih problema
          iz 2024. procjenjuje prevalenciju anksioznih poremećaja na 13,3 % stanovništva, 17,7 %
          u žena i 8,6 % u muškaraca. Procjena nije ograničena na mlade.
        </p>
        <p className="mt-3 text-[17px] leading-[1.5] text-ink">
          U starijoj dobi depresivni simptomi rastu s godinama. U 9. valu istraživanja SHARE, prikupljenom
          2021. i 2022., među osobama od 65 godina u Hrvatskoj 32 % ima klinički značajne
          depresivne simptome na skali EURO-D. U dobi od 85 godina i više taj je udio 54,1 %.
        </p>
        <p className="mt-3 text-[17px] leading-[1.5] text-ink">
          Na poslu slika nije mirnija. Izvještaj Croatian Workforce Insights 2025, koji je Luppa
          provela na 9.843 zaposlenika, kaže da 32,7 % svoje stanje opisuje kao burnout, a samo
          petina kaže da se na poslu osjeća mirno.
        </p>

        <h2 className="mt-8 text-[20px] font-semibold tracking-[-0.02em] text-ink">Na čemu se pitanja temelje</h2>
        <p className="mt-3 text-[17px] leading-[1.5] text-ink">
          Pitanja nisu sastavljena nasumično. Svaki dio prati područja iz kliničkog opisa ili iz
          modela koji se u struci koristi, a rečenice su napisane za Probir na hrvatskom. Službeni
          obrasci nisu zaključani. Neki se smiju koristiti u ordinaciji bez naknade, ali njihov točan
          tekst pripada autorima. Objava, prijevod i preinaka imaju svoja pravila, a besplatno
          rješavanje ta pravila ne skida. Zato pitanja nisu prepisana. Svatko ipak dobije ista
          područja, istu ljestvicu i isto čitanje rezultata.
        </p>
        <p className="mt-3 text-[17px] leading-[1.5] text-ink">
          Pažnja i impulzivnost prate opis ADHD-a u MKB-11: nepažnja te nemir i impulzivnost.
          Pita se koliko se to često javlja u zadnjih šest mjeseci, što je razdoblje u kojem se
          trajanje tih smetnji klinički opisuje. Zadatak zaustavljanja, u struci poznat kao Go/No-Go,
          mjeri dodir na jedan znak i suzdržavanje na drugi.
        </p>
        <p className="mt-3 text-[17px] leading-[1.5] text-ink">
          Trenutni obrasci i obrasci kroz život prate opis spektra autizma u MKB-11. To su trajnije
          razlike u socijalnoj komunikaciji te ponavljajući i nefleksibilni obrasci, uključujući
          rutine, uske interese i osjetila. Zasebno se pita je li to vrijedilo ranije, sada ili u
          oba razdoblja, jer obrazac iz razvojne dobi nije isto što i obrazac koji se pojavio nedavno.
        </p>
        <p className="mt-3 text-[17px] leading-[1.5] text-ink">
          Raspoloženje u zadnja dva tjedna pokriva područja o kojima se pita kod depresivne epizode:
          volja i interes, samokritičnost, umor, san, jedenje i usporenost. Tjeskoba u istom roku
          pokriva područja generalizirane tjeskobe: brigu koju je teško zaustaviti, očekivanje da
          će nešto krenuti loše, napetost tijela, trzaj te dah i srce. San nije ljestvica
          poremećaja spavanja. Stoji uz pažnju jer loš san može povisiti taj rezultat.
        </p>
        <p className="mt-3 text-[17px] leading-[1.5] text-ink">
          Trauma od šesnaeste godine gleda zadnji mjesec kroz tri područja kojima se opisuje
          traumatski stres: reakcija tijela na podsjetnik, izbjegavanje i oprez iako nove opasnosti
          nema. Ne traži opis događaja. Osobnost je model pet crta koji se u psihologiji
          osobnosti koristi za opis načina: otvorenost, savjesnost, druželjubivost, susretljivost i
          smirenost. Nema dobrog ni lošeg rezultata i to nije poremećaj.
        </p>
        <p className="mt-3 text-[17px] leading-[1.5] text-ink">
          Ovo nije preslika ASRS-a, AQ-a, RAADS-R-a, PHQ-a ni inventara pet crta, i nema objavljenog
          hrvatskog praga iz kojeg bi slijedila dijagnoza. Sažetak kaže što se u odgovorima
          ponavlja. Dijagnozu postavlja stručnjak.
        </p>

        <h2 className="mt-8 text-[20px] font-semibold tracking-[-0.02em] text-ink">Tko stoji iza Probira</h2>
        <p className="mt-3 text-[17px] leading-[1.5] text-ink">
          Probir su pokrenuli Valentina Filipović i Davor Tomljanović iz Rijeke. Valentina je
          odgajateljica. Završila je studij predškolskog odgoja. Davor je stručnjak za sigurnost i
          zaštitu okoliša. Platformu grade u slobodno vrijeme, kao developeri, za dobrobit ljudi
          kojima treba jasan i besplatan prvi korak.
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}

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
          iscrpljenošću često se prepoznaju kasno. Rano ime za ono što se ponavlja ne postavlja
          dijagnozu. Daje čovjeku jasniji razgovor sa stručnjakom i razlog da krene raditi na sebi
          prije nego što se dan suzi.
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
          autizma. Oko 70 posto njih čine djeca i mladi do 19 godina. U odnosu na 6.909 osoba
          evidentiranih 2025., broj je tijekom 2026. veći za 951 osobu, odnosno 13,8 posto.
        </p>
        <p className="mt-3 text-[17px] leading-[1.5] text-ink">
          Novinski naslov o rastu od 140 posto odnosi se na šest godina, ne na jednu godinu i ne
          samo na djecu. Od 3.263 osobe u registru 2020. do 7.860 osoba 2026. rast je oko 141 posto.
          Predsjednica Društva za preventivnu i socijalnu pedijatriju Mirjana Kolarek Karakaš taj
          rast dijagnoza povezuje sa širom definicijom spektra, ranijim prepoznavanjem i boljom
          dijagnostikom. Nekad se dijagnoza postavljala uglavnom u najtežim oblicima. Danas spektar
          uključuje i osobe koje bi ranije dobile općenitiji opis teškoće.
        </p>
        <p className="mt-3 text-[17px] leading-[1.5] text-ink">
          Anksioznost i teško raspoloženje nisu samo tema odraslih. U istraživanju ESPAD, koje je
          Hrvatski zavod za javno zdravstvo proveo u proljeće 2024. među učenicima od 16 godina,
          8,2 posto navodi umjerene anksiozne smetnje u zadnjih sedam dana, a 2 posto teške ili vrlo
          teške. Barem četiri od šest depresivnih smetnji, većinu vremena u tih sedam dana, navodi
          5,4 posto. Taj udio rastao je nakon 2011., a 2024. je ostao na razini 2019.
        </p>
        <p className="mt-3 text-[17px] leading-[1.5] text-ink">
          Među studentima, u istraživanju EUROSTUDENT VIII za akademsku godinu 2021./2022., 27,5
          posto iskazalo je problem s anksioznošću. Riječ je o vlastitoj prijavi, ne o postavljenoj
          dijagnozi. Hrvatski zavod za javno zdravstvo u pregledu vodećih javnozdravstvenih problema
          iz 2024. procjenjuje prevalenciju anksioznih poremećaja na 13,3 posto stanovništva, 17,7
          posto u žena i 8,6 posto u muškaraca. Procjena nije ograničena na mlade.
        </p>
        <p className="mt-3 text-[17px] leading-[1.5] text-ink">
          U starijoj dobi depresivni simptomi rastu s godinama. U 9. valu istraživanja SHARE, prikupljenom
          2021. i 2022., među osobama od 65 godina u Hrvatskoj 32 posto ima klinički značajne
          depresivne simptome na skali EURO-D. U dobi od 85 godina i više taj je udio 54,1 posto.
        </p>
        <p className="mt-3 text-[17px] leading-[1.5] text-ink">
          Na poslu slika nije mirnija. Izvještaj Croatian Workforce Insights 2025, koji je Luppa
          provela na 9.843 zaposlenika, kaže da 32,7 posto svoje stanje opisuje kao burnout, a samo
          petina kaže da se na poslu osjeća mirno.
        </p>

        <h2 className="mt-8 text-[20px] font-semibold tracking-[-0.02em] text-ink">Na čemu pitanja stoje</h2>
        <p className="mt-3 text-[17px] leading-[1.5] text-ink">
          Pitanja nisu sastavljena napreskok. Svaki dio prati područja iz kliničkog opisa ili iz
          modela koji se u struci koristi, a rečenice su napisane za Probir na hrvatskom. Službeni
          obrasci imaju zaštićen tekst, pa nisu preslikani. Svatko ipak dobije ista područja, istu
          ljestvicu i isto čitanje.
        </p>
        <p className="mt-3 text-[17px] leading-[1.5] text-ink">
          Pažnja i impulzivnost prate opis ADHD-a u MKB-11: nepažnja te nemir i impulzivnost.
          Pita se koliko se to često javlja u zadnjih šest mjeseci, što je razdoblje u kojem se
          trajanje tih smetnji klinički opisuje. Go/No-Go je u istraživanju pažnje uobičajen zadatak
          zaustavljanja odgovora: dodir na jedan znak, suzdržavanje na drugi.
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
          poremećaja spavanja. Stoji uz pažnju jer težak san zna podići taj zbroj.
        </p>
        <p className="mt-3 text-[17px] leading-[1.5] text-ink">
          Trauma od šesnaeste godine gleda zadnji mjesec kroz tri područja kojima se opisuje
          traumatski stres: tijelo koje se javi na podsjetnik, izbjegavanje i oprez bez nove
          opasnosti. Ne traži priču o događaju. Osobnost je model pet crta koji se u psihologiji
          osobnosti koristi za opis stila: otvorenost, savjesnost, druželjubivost, susretljivost i
          smirenost. Nijedan kraj nije bolji i to nije poremećaj.
        </p>
        <p className="mt-3 text-[17px] leading-[1.5] text-ink">
          Ovo nije preslika ASRS-a, AQ-a, RAADS-R-a, PHQ-a ni inventara pet crta, i nema objavljenog
          hrvatskog praga iz kojeg bi slijedila dijagnoza. Sažetak kaže što se u odgovorima
          ponavlja. Dijagnozu postavlja stručnjak.
        </p>

        <h2 className="mt-8 text-[20px] font-semibold tracking-[-0.02em] text-ink">Tko stoji iza</h2>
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

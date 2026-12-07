import { useEffect } from "react";
import { Link } from "react-router-dom";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";

const sectionTitle =
  "pb-4 font-sans text-[22px] font-normal italic leading-[1.25] text-ink md:text-[26px]";

type Test = {
  name: string;
  to: string;
  minutes: string;
  who: string;
  purpose: string;
};

const groups: Array<{ title: string; lead: string; tests: Test[] }> = [
  {
    title: "Pažnja",
    lead: "Ovo je opis ADHD-a: pažnja, nemir i nagli odgovor, te može li se osoba zaustaviti. Zaseban je od testa za autizam. Nije dijagnoza.",
    tests: [
      {
        name: "Pažnja i impulzivnost",
        to: "/procjena/paznja",
        minutes: "6 min",
        who: "Od četvrte godine. Do desete odgovara roditelj, o djetetu.",
        purpose:
          "Služi za poteškoće s pažnjom, nemir i nagli odgovor u zadnjih šest mjeseci. To su tri područja kojima se opisuje ADHD. Ne postavlja dijagnozu.",
      },
      {
        name: "Test reakcije",
        to: "/procjena/reakcija",
        minutes: "3 min",
        who: "Dijete ga radi samo, otprilike od desete godine. Nije za mlađu dob.",
        purpose:
          "Služi za to može li se osoba suzdržati od dodira kad treba stati, i koliko brzo dodirne kvadrat. Ide uz pažnju. Nije upitnik i nije dijagnoza.",
      },
    ],
  },
  {
    title: "Autizam",
    lead: "Ovo je opis spektra autizma: druženje, razgovor, rutine i osjetila, sada i kroz život. Zaseban je od testa pažnje. Nije dijagnoza.",
    tests: [
      {
        name: "Trenutni obrasci",
        to: "/procjena/obrasci",
        minutes: "8 min",
        who: "Od četvrte godine. Do desete odgovara roditelj, o djetetu.",
        purpose:
          "Služi za to kako osobi sada idu druženje, razgovor, rutine i osjetila. Tako se opisuje spektar autizma u sadašnjem razdoblju.",
      },
      {
        name: "Obrasci kroz život",
        to: "/procjena/tijek",
        minutes: "7 min",
        who: "Od četvrte godine. Do desete odgovara roditelj, o djetetu.",
        purpose:
          "Služi za pitanje je li isti obrazac vrijedio i ranije, samo sada ili u oba razdoblja. Ne pita koliko često. Obrazac od djetinjstva nije isto što i obrazac koji se pojavio nedavno.",
      },
    ],
  },
  {
    title: "Raspoloženje i tjeskoba",
    lead: "",
    tests: [
      {
        name: "Raspoloženje",
        to: "/procjena/raspolozenje",
        minutes: "4 min",
        who: "Od desete godine. Osoba odgovara o sebi.",
        purpose:
          "Služi za to koliko je raspoloženje bilo teško u zadnja dva tjedna: volja, interes, umor, san, jedenje i tempo. Nije dijagnoza depresije.",
      },
      {
        name: "Tjeskoba",
        to: "/procjena/tjeskoba",
        minutes: "4 min",
        who: "Od desete godine. Osoba odgovara o sebi.",
        purpose:
          "Služi za to koliko je tjeskoba bila jaka u zadnja dva tjedna: briga, napetost tijela, trzanje, dah i rad srca. Nije dijagnoza anksioznog poremećaja.",
      },
    ],
  },
  {
    title: "San, trauma i osobnost",
    lead: "",
    tests: [
      {
        name: "San",
        to: "/procjena/san",
        minutes: "2 min",
        who: "Uz pažnju. Do desete godine odgovara roditelj, o djetetu.",
        purpose:
          "Služi za san u zadnja dva tjedna. Loš san može povisiti rezultat pažnje. Nije dijagnoza poremećaja spavanja.",
      },
      {
        name: "Trauma",
        to: "/procjena/trauma",
        minutes: "3 min",
        who: "Od šesnaeste godine. Osoba odgovara o sebi.",
        purpose:
          "Služi za zadnji mjesec: reakciju tijela, izbjegavanje i oprez. Ne traži opis događaja. Nije dijagnoza traume.",
      },
      {
        name: "Osobnost",
        to: "/procjena/stil",
        minutes: "6 min",
        who: "Od desete godine. Osoba odgovara o sebi.",
        purpose:
          "Služi za opis pet crta: otvorenost, savjesnost, druželjubivost, susretljivost i smirenost. Nema dobrog ni lošeg rezultata i nije poremećaj.",
      },
    ],
  },
];

export function TestsPage() {
  useEffect(() => {
    document.title = "Testovi: Probir";
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader links={[{ label: "Početna", to: "/" }]} />
      <main id="sadrzaj" className="mx-auto w-full max-w-6xl flex-1 px-5 py-8 md:px-8 md:py-12">
        <h1 className="text-[34px] font-semibold leading-[1.12] tracking-[-0.03em] text-ink md:text-[42px]">
          Testovi
        </h1>
        <p className="mt-4 max-w-[40rem] text-[17px] leading-[1.6] text-ink">
          Svaki test gleda jedno područje. Možete otvoriti samo onaj koji vas zanima. Rješavanje i
          rezultat su besplatni. Sažetak nije dijagnoza.
        </p>
        <p className="mt-3 max-w-[40rem] text-[17px] leading-[1.6] text-ink">
          Godina rođenja služi samo da se pitanja i primjeri prilagode dobi. Ime se ne traži.
        </p>

        {groups.map((group) => (
          <section key={group.title} className="mt-10 border-t border-line pt-8 md:mt-12 md:pt-10">
            <h2 className={sectionTitle}>{group.title}</h2>
            {group.lead ? (
              <p className="-mt-1 mb-2 max-w-[40rem] text-[17px] leading-[1.6] text-ink">{group.lead}</p>
            ) : null}
            <ul>
              {group.tests.map((test) => (
                <li key={test.to} className="border-b border-line py-6 last:border-b-0">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="max-w-[40rem]">
                      <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-ink">{test.name}</h3>
                      <p className="mt-1 text-[15px] text-muted">
                        {test.minutes}. {test.who}
                      </p>
                      <p className="mt-3 text-[17px] leading-[1.6] text-ink">{test.purpose}</p>
                    </div>
                    <Link
                      className="shrink-0 text-[17px] font-semibold text-accent"
                      to={test.to}
                    >
                      Započni
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </main>
      <SiteFooter />
    </div>
  );
}

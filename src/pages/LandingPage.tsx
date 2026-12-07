import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BrainFigure } from "../components/BrainFigure";
import { ScoreGuide } from "../components/ScoreGuide";
import { Chevron } from "../components/Icons";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { primaryActionClass } from "../lib/classes";
import { moduleOrder, moodQuestionnaires, questionnaires, reactionModule, sideQuestionnaires } from "../lib/instruments";
import { ageFrom, isParentReport, selfReportAge, traumaAge } from "../lib/profile";
import { scoreQuestionnaire } from "../lib/scoring";
import { loadSession } from "../lib/session";
import type { Session } from "../lib/session";

const pageTitle = "Besplatni test za ADHD, autizam, anksioznost i depresiju | Probir";

const pageDescription =
  "Besplatni test za ADHD, besplatni test za autizam, tjeskobu, raspoloženje i osobnost. Rješavanje i rezultat su besplatni, bez prijave i bez naknade. Nije dijagnoza.";

const questions = [
  {
    q: "Je li ovo dijagnoza?",
    a: "Ne. Dijagnozu postavlja stručnjak. Probir slaže odgovore po područjima iz kliničkog opisa i kaže što se u njima ponavlja. Sažetak možete ponijeti na pregled.",
  },
  {
    q: "Na čemu se pitanja temelje?",
    a: "Pažnja prati opis ADHD-a: nepažnja, nemir i impulzivnost u zadnjih šest mjeseci. Obrasci prate opis spektra autizma: komunikacija s drugima, rutine, interesi i osjetila, te je li to bilo i ranije. Raspoloženje i tjeskoba prate područja depresivne epizode i generalizirane tjeskobe u zadnja dva tjedna. Osobnost je model pet crta. Rečenice su napisane na hrvatskom. Službeni upitnici imaju zaštićen tekst, pa nisu prepisani. Iz rezultata ne slijedi dijagnoza.",
  },
  {
    q: "Zašto kod obrazaca kroz život piše nikada i oduvijek?",
    a: "Taj dio ne pita koliko često. Pita kada je rečenica vrijedila: nikada, samo sada, samo ranije, ili i ranije i sada. Obrazac koji traje od djetinjstva nije isto što i obrazac koji se pojavio nedavno. Koliko se često nešto događa pita dio o pažnji, od nikada do vrlo često.",
  },
  {
    q: "Tko ispunjava upitnik?",
    a: "Od četvrte godine roditelj ili skrbnik, o djetetu, bez imena. Od desete godine osoba odgovara o sebi. Test reakcije dijete radi samo, otprilike od desete godine.",
  },
  {
    q: "Moram li platiti da vidim rezultat?",
    a: "Ne. Rješavanje testa je besplatno. Rezultat i sažetak dobivate bez plaćanja i bez prijave. Na kraju nema naknade.",
  },
];

function answeredCount(session: Session, slug: string) {
  return Object.keys(session.answers[slug] ?? {}).length;
}

export function LandingPage() {
  const [session] = useState<Session>(() => loadSession());

  useEffect(() => {
    document.title = pageTitle;
  }, []);

  const continueSlug = moduleOrder.find((slug) => {
    if (slug === reactionModule.slug) {
      if (isParentReport(session.profile)) return false;
      return !session.reaction;
    }
    const questionnaire = questionnaires.find((item) => item.slug === slug);
    if (!questionnaire) return false;
    return !scoreQuestionnaire(questionnaire, session.answers[slug]).complete;
  });

  const rows = [
    ...questionnaires.map((instrument) => {
      const done = answeredCount(session, instrument.slug);
      const total = instrument.items.length;
      return {
        key: instrument.slug,
        href: `/procjena/${instrument.slug}`,
        name: instrument.name,
        gloss: instrument.gloss,
        meta: `${instrument.minutes} min`,
        done,
        total,
        action: done === 0 ? "Započni" : done === total ? "Pregledaj" : "Nastavi",
      };
    }),
    {
      key: reactionModule.slug,
      href: "/procjena/reakcija",
      name: reactionModule.name,
      gloss: isParentReport(session.profile)
        ? "Nije za ovu dob. Dijete ga radi samo, otprilike od desete godine."
        : reactionModule.gloss,
      meta: isParentReport(session.profile) ? "kasnije" : `${reactionModule.minutes} min`,
      done: session.reaction ? reactionModule.trials : 0,
      total: reactionModule.trials,
      action: isParentReport(session.profile) ? "Nije za dob" : session.reaction ? "Ponovi" : "Započni",
    },
  ];

  const parent = isParentReport(session.profile);
  const age = session.profile ? ageFrom(session.profile) : null;
  const sideRows = sideQuestionnaires.map((instrument) => {
    const done = answeredCount(session, instrument.slug);
    const total = instrument.items.length;
    const closed =
      instrument.slug === "trauma"
        ? age !== null && age < traumaAge
        : instrument.slug === "stil"
          ? age !== null && age < selfReportAge
          : false;
    return {
      key: instrument.slug,
      href: `/procjena/${instrument.slug}`,
      name: instrument.name,
      gloss: closed
        ? instrument.slug === "trauma"
          ? "Od šesnaeste godine. Osoba odgovara o sebi."
          : "Od desete godine. Osoba odgovara o sebi."
        : instrument.gloss,
      meta: closed ? "kasnije" : `${instrument.minutes} min`,
      done: closed ? 0 : done,
      total,
      action: closed ? "Nije za dob" : done === 0 ? "Započni" : done === total ? "Pregledaj" : "Nastavi",
    };
  });
  const moodRows = moodQuestionnaires.map((instrument) => {
    const done = answeredCount(session, instrument.slug);
    const total = instrument.items.length;
    return {
      key: instrument.slug,
      href: `/procjena/${instrument.slug}`,
      name: instrument.name,
      gloss: parent ? "Nije za ovu dob. Osoba odgovara o sebi od desete godine." : instrument.gloss,
      meta: parent ? "kasnije" : `${instrument.minutes} min`,
      done: parent ? 0 : done,
      total,
      action: parent ? "Nije za dob" : done === 0 ? "Započni" : done === total ? "Pregledaj" : "Nastavi",
    };
  });

  const structured = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "Probir",
        applicationCategory: "HealthApplication",
        operatingSystem: "Web",
        inLanguage: "hr",
        isAccessibleForFree: true,
        description: pageDescription,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "EUR",
          description: "Rješavanje testa i dobivanje rezultata su besplatni.",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: questions.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };

  return (
    <div className="flex min-h-screen flex-col">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structured) }} />
      <SiteHeader
        links={[
          { label: "Dijelovi", to: "#instrumenti" },
          { label: "O nama", to: "/o-nama" },
          { label: "Pitanja", to: "#pitanja" },
          { label: "Sažetak", to: "/rezultat" },
        ]}
      />
      <main id="sadrzaj" className="flex-1">
        <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
          <section className="grid grid-cols-[minmax(0,1fr)_6.75rem] items-center gap-x-3 pb-4 pt-6 md:grid-cols-[minmax(0,1fr)_220px] md:gap-x-10 md:pt-14">
            <h1 className="col-start-1 row-start-1 self-center text-[32px] font-semibold leading-[1.08] tracking-[-0.035em] text-ink sm:text-[42px]">
              Besplatni testovi za pažnju, autizam i raspoloženje
            </h1>
            <div className="col-start-2 row-start-1 self-center md:row-span-2">
              <BrainFigure />
            </div>
            <div className="col-span-2 col-start-1 row-start-2 md:col-span-1">
              <p className="mt-4 max-w-[34rem] text-[17px] leading-[1.45] text-ink">
                Besplatni test za ADHD i besplatni test za autizam, uz tjeskobu, raspoloženje, san,
                traumu od šesnaeste godine i pet crta osobnosti. Rješavanje je besplatno. Rezultat i
                sažetak dobivate bez plaćanja i bez prijave. Sažetak nije dijagnoza.
              </p>
              <Link
                className={`${primaryActionClass} mt-6 w-full sm:w-auto sm:min-w-56`}
                to={continueSlug ? `/procjena/${continueSlug}` : "/rezultat"}
              >
                {continueSlug
                  ? hasAnyProgress(session)
                    ? "Nastavi procjenu"
                    : "Započni procjenu"
                  : "Otvori sažetak"}
              </Link>
              <p className="mt-3 max-w-[34rem] text-[15px] leading-[1.45] text-muted">
                Ime se ne traži. Možete stati nakon svakog pitanja.
              </p>
            </div>
          </section>

          <section id="obuhvat" className="scroll-mt-20 pb-8" aria-labelledby="obuhvat-naslov">
            <h2 id="obuhvat-naslov" className="px-4 pb-2 text-[13px] uppercase tracking-[0.04em] text-muted">
              Što se ovdje provjerava
            </h2>
            <div className="sheet flex flex-col gap-3 px-4 py-4 text-[17px] leading-[1.5] text-ink">
              <p>
                Procjena ima više dijelova. Možete ih rješavati redom ili otvoriti samo onaj koji
                vas zanima. Pažnja i impulzivnost gledaju zadnjih šest mjeseci: koliko se često
                javljaju poteškoće s pažnjom, nemir i nagli odgovor. To su tri područja kojima se
                opisuje ADHD. Zadatak zaustavljanja mjeri možete li se suzdržati od dodira kad treba
                stati.
              </p>
              <p>
                Trenutni obrasci i obrasci kroz život gledaju druženje, razgovor, rutine i osjetila
                te je li to bilo i ranije, samo sada ili u oba razdoblja. Tako se opisuje spektar
                autizma: kako osoba komunicira s drugima, koliko joj trebaju navike i kako reagira
                na zvuk, svjetlo i dodir.
              </p>
              <p>
                Raspoloženje i tjeskobu osoba ispunjava o sebi, od desete godine, za zadnja dva
                tjedna. San je kratak dodatak uz pažnju jer loš san može pogoršati pažnju. Trauma je
                od šesnaeste godine i ne traži opis događaja. Osobnost opisuje pet crta. Nema dobrog
                ni lošeg rezultata.
              </p>
            </div>
          </section>

          <section id="instrumenti" className="scroll-mt-20 pb-8" aria-labelledby="instrumenti-naslov">
            <h2 id="instrumenti-naslov" className="px-4 pb-2 text-[13px] uppercase tracking-[0.04em] text-muted">
              Četiri dijela
            </h2>
            <p className="mb-3 px-4 text-[15px] leading-[1.45] text-muted">
              Idu redom. Svaki se može otvoriti i zasebno. Plava riječ kaže je li dio na početku, na pola ili gotov.
            </p>
            <InstrumentList rows={rows} />
          </section>

          <section id="raspolozenje" className="scroll-mt-20 pb-8" aria-labelledby="raspolozenje-naslov">
            <h2 id="raspolozenje-naslov" className="px-4 pb-2 text-[13px] uppercase tracking-[0.04em] text-muted">
              Raspoloženje
            </h2>
            <p className="mb-3 px-4 text-[15px] leading-[1.45] text-muted">
              Zasebno od pažnje. Za osobu koja odgovara o sebi, zadnja dva tjedna. Nije dijagnoza.
            </p>
            <InstrumentList rows={moodRows} />
          </section>

          <section id="uz-paznju" className="scroll-mt-20 pb-8" aria-labelledby="uz-paznju-naslov">
            <h2 id="uz-paznju-naslov" className="px-4 pb-2 text-[13px] uppercase tracking-[0.04em] text-muted">
              Uz pažnju, iskustvo i osobnost
            </h2>
            <p className="mb-3 px-4 text-[15px] leading-[1.45] text-muted">
              Zasebno od četiri dijela. Loš san može povisiti rezultat pažnje. Trauma je od šesnaeste godine.
              Osobnost opisuje pet crta. Nema dobrog ni lošeg rezultata.
            </p>
            <InstrumentList rows={sideRows} />
          </section>

          <section id="granice" className="scroll-mt-20 pb-8" aria-labelledby="granice-naslov">
            <h2 id="granice-naslov" className="px-4 pb-2 text-[13px] uppercase tracking-[0.04em] text-muted">
              Kako se čita zbroj
            </h2>
            <div className="sheet px-4 py-4">
              <ScoreGuide />
            </div>
          </section>

          <section id="zasto" className="scroll-mt-20 pb-8" aria-labelledby="zasto-naslov">
            <h2 id="zasto-naslov" className="px-4 pb-2 text-[13px] uppercase tracking-[0.04em] text-muted">
              Zašto je besplatno
            </h2>
            <div className="sheet flex flex-col gap-3 px-4 py-4 text-[17px] leading-[1.5] text-ink">
              <p>
                Mnogi slični testovi puste rješavanje bez naknade, a rezultat ostave iza plaćanja.
                Probir smo pokrenuli da sažetak bude dio procjene, a ne proizvod na kraju. Rješavanje
                i rezultat su besplatni, bez prijave i bez naknade.
              </p>
              <p>
                Svrha je pomoći osobi da ranije prepozna što joj se ponavlja: poteškoće s pažnjom,
                obrasce u društvu i osjetilima, tjeskobu, teško raspoloženje, san, stres nakon teškog
                iskustva ili crte osobnosti. To nije dijagnoza. To je jasniji razgovor sa stručnjakom
                i razlog da se krene raditi na sebi prije nego što tegobe otežaju svakodnevicu.
                Vrijedi za roditelja koji odgovara o djetetu i za odraslu osobu koja odgovara o sebi.
              </p>
              <p>
                Povod je ono što se u Hrvatskoj već vidi u registrima i istraživanjima. Prema
                podacima Registra koje je u prosincu 2026. prenio HRT pozivom na Hrvatski zavod za
                javno zdravstvo, evidentirano je 7.860 osoba s poremećajem iz spektra autizma, od
                čega oko 70 % čine djeca i mladi do 19 godina. Tijekom 2026. broj je veći za
                13,8 % u odnosu na 2025. Rast od oko 141 % odnosi se na šest godina, od
                2020. do 2026., i stručnjaci ga povezuju s ranijim prepoznavanjem i širom
                dijagnostikom, ne s naglom pojavom u jednoj godini.
              </p>
              <p>
                Među šesnaestogodišnjacima, u istraživanju ESPAD koje je HZJZ proveo 2024., 8,2 %
                navodi umjerene anksiozne smetnje u zadnjih sedam dana. Među osobama od 65
                godina, u istraživanju SHARE 2021./2022., 32 % ima klinički značajne depresivne
                simptome, a od 85 godina 54,1 %. Među zaposlenicima, izvještaj Croatian
                Workforce Insights 2025 na 9.843 osobe navodi da 32,7 % svoje stanje opisuje
                kao burnout.
              </p>
              <p>
                Probir su iz Rijeke pokrenuli Valentina Filipović, odgajateljica predškolskog
                odgoja, i Davor Tomljanović, stručnjak za sigurnost i zaštitu okoliša. Platformu
                grade u slobodno vrijeme.{" "}
                <Link className="font-semibold text-accent" to="/o-nama">
                  Više o nama
                </Link>
              </p>
            </div>
          </section>

          <section id="podloga" className="scroll-mt-20 pb-8" aria-labelledby="podloga-naslov">
            <h2 id="podloga-naslov" className="px-4 pb-2 text-[13px] uppercase tracking-[0.04em] text-muted">
              Na čemu se pitanja temelje
            </h2>
            <div className="sheet flex flex-col gap-3 px-4 py-4 text-[17px] leading-[1.5] text-ink">
              <p>
                Pitanja nisu sastavljena nasumično. Svaki dio prati područja iz kliničkog opisa ili
                iz modela koji se u struci koristi. Rečenice su napisane za Probir, na hrvatskom,
                jer službeni upitnici imaju zaštićen tekst i nisu prepisani. Svatko dobije ista
                područja, istu ljestvicu i isto čitanje rezultata.
              </p>
              <p>
                Pažnja i impulzivnost prate opis ADHD-a u MKB-11: nepažnju te nemir i impulzivnost,
                koliko se često javljaju u zadnjih šest mjeseci. Zadatak zaustavljanja, u struci
                poznat kao Go/No-Go, mjeri možete li se suzdržati od odgovora. Obrasci prate opis
                spektra autizma u MKB-11: komunikaciju s drugima, rutine, uske interese i osjetila,
                te je li to vrijedilo ranije, sada ili u oba razdoblja.
              </p>
              <p>
                Raspoloženje pokriva područja depresivne epizode u zadnja dva tjedna: volju i
                interes, samokritičnost, umor, san, jedenje i usporenost. Tjeskoba u istom roku
                pokriva područja generalizirane tjeskobe: brigu, očekivanje da će nešto krenuti
                loše, napetost tijela, trzanje te dah i rad srca. San je uz pažnju jer loš san može
                povisiti taj rezultat. Trauma, od šesnaeste godine, gleda zadnji mjesec: reakciju
                tijela, izbjegavanje i oprez, bez opisa događaja.
              </p>
              <p>
                Osobnost je model pet crta: otvorenost, savjesnost, druželjubivost, susretljivost i
                smirenost. To je opis načina, a ne ocjena. Nema dobrog ni lošeg rezultata. Iz ovih
                rezultata ne slijedi dijagnoza i nema objavljenog hrvatskog praga za ovaj tekst.
                Sažetak kaže što se u odgovorima ponavlja. Dijagnozu postavlja stručnjak.
              </p>
            </div>
          </section>

          <section id="pitanja" className="scroll-mt-20 pb-6" aria-labelledby="pitanja-naslov">
            <h2 id="pitanja-naslov" className="px-4 pb-2 text-[13px] uppercase tracking-[0.04em] text-muted">
              Česta pitanja
            </h2>
            <div className="sheet overflow-hidden">
              {questions.map((item) => (
                <details key={item.q} className="group border-b border-line last:border-b-0">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-4 text-[17px] text-ink [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <span className="text-[20px] leading-none text-muted transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="px-4 pb-4 text-[15px] leading-[1.45] text-muted">{item.a}</p>
                </details>
              ))}
            </div>
          </section>

        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

function InstrumentList({
  rows,
}: {
  rows: Array<{
    key: string;
    href: string;
    name: string;
    gloss: string;
    meta: string;
    done: number;
    total: number;
    action: string;
  }>;
}) {
  return (
    <ul className="sheet overflow-hidden">
      {rows.map((row) => {
        const width = row.total === 0 ? 0 : Math.round((row.done / row.total) * 100);
        return (
          <li key={row.key} className="border-b border-line last:border-b-0">
            <Link to={row.href} className="flex items-center gap-3 px-4 py-3.5 active:bg-canvas">
              <div className="min-w-0 flex-1">
                <p className="text-[17px] leading-snug text-ink">{row.name}</p>
                <p className="mt-0.5 text-[13px] leading-snug text-muted">{row.gloss}</p>
                <div className="mt-2 h-[3px] w-24 overflow-hidden rounded-full bg-fill">
                  <div className="h-full rounded-full bg-accent" style={{ width: `${width}%` }} />
                </div>
              </div>
              <div className="shrink-0 text-right">
                <p className="text-[15px] font-semibold text-accent">{row.action}</p>
                <p className="text-[13px] tabular-nums text-muted">
                  {row.done}/{row.total}
                </p>
                <p className="text-[12px] text-muted">{row.meta}</p>
              </div>
              <Chevron />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function hasAnyProgress(session: Session) {
  return (
    session.reaction !== null ||
    Object.values(session.answers).some((group) => Object.keys(group).length > 0)
  );
}

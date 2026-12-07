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

const pageTitle = "Besplatni test za ADHD i autizam | Probir";

const pageDescription =
  "Besplatni test za ADHD i besplatni test za autizam. Rješavanje je besplatno, a rezultat i sažetak dobivate bez plaćanja i bez prijave. Nije dijagnoza.";

const questions = [
  {
    q: "Je li ovo dijagnoza?",
    a: "Ne. Dijagnozu postavlja stručnjak. Probir slaže odgovore i kaže javlja li se obrazac rijetko, povremeno ili često. Sažetak možete ponijeti na pregled.",
  },
  {
    q: "Je li ovo službeni ASRS, AQ ili RAADS-R?",
    a: "Nije. Ti obrasci imaju zaštićen tekst. Probir ima vlastita pitanja o temama o kojima se na pregledu razgovara.",
  },
  {
    q: "Zašto kod obrazaca kroz život piše nikada i oduvijek?",
    a: "Taj dio ne pita koliko često. Pita kad je rečenica vrijedila: nikada, samo sada, samo ranije, ili i ranije i sada. Obrazac koji traje od malena nije isto što i obrazac koji se pojavio nedavno. Koliko često nešto ulazi u dan pita dio o pažnji, od nikada do vrlo često.",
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
          { label: "Pitanja", to: "#pitanja" },
          { label: "Sažetak", to: "/rezultat" },
        ]}
      />
      <main id="sadrzaj" className="flex-1">
        <div className="mx-auto w-full max-w-3xl px-5 md:px-8">
          <section className="grid grid-cols-[minmax(0,1fr)_6.75rem] items-center gap-x-3 pb-4 pt-6 md:grid-cols-[minmax(0,1fr)_220px] md:gap-x-10 md:pt-14">
            <h1 className="col-start-1 row-start-1 self-center text-[32px] font-semibold leading-[1.08] tracking-[-0.035em] text-ink sm:text-[42px]">
              Besplatni test za ADHD i autizam
            </h1>
            <div className="col-start-2 row-start-1 self-center md:row-span-2">
              <BrainFigure />
            </div>
            <div className="col-span-2 col-start-1 row-start-2 md:col-span-1">
              <p className="mt-4 max-w-[34rem] text-[17px] leading-[1.45] text-ink">
                Rješavanje je potpuno besplatno. Rezultat i sažetak dobivate bez plaćanja i bez
                prijave. Sažetak nije dijagnoza.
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

          <section id="instrumenti" className="scroll-mt-20 pb-8" aria-labelledby="instrumenti-naslov">
            <h2 id="instrumenti-naslov" className="px-4 pb-2 text-[13px] uppercase tracking-[0.04em] text-muted">
              Četiri dijela
            </h2>
            <p className="mb-3 px-4 text-[15px] leading-[1.45] text-muted">
              Idu redom. Svaki se može otvoriti zasebno. Plava riječ kaže je li dio nov, na pola ili gotov.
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
              Zasebno od četiri dijela. San može dignuti zbroj pažnje. Trauma je od šesnaeste godine.
              Osobnost opisuje pet crta i nijedan kraj nije bolji.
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

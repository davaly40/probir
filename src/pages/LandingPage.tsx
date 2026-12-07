import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BrainFigure } from "../components/BrainFigure";
import { ScoreGuide } from "../components/ScoreGuide";
import { Chevron } from "../components/Icons";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { navLinkClass, primaryActionClass } from "../lib/classes";
import { moduleOrder, questionnaires, reactionModule } from "../lib/instruments";
import { isParentReport } from "../lib/profile";
import { scoreQuestionnaire } from "../lib/scoring";
import { loadSession } from "../lib/session";
import type { Session } from "../lib/session";

const pageTitle = "Probir: besplatna samoprocjena pažnje i autističnih obilježja";

const pageDescription =
  "Besplatna samoprocjena pažnje, impulzivnosti i autističnih obilježja. Test pažnje bez prijave, u pregledniku. PDF je sažetak za liječnika. Nije dijagnoza.";

const questions = [
  {
    q: "Je li ovo dijagnoza ADHD-a ili autizma?",
    a: "Ne. Dijagnozu ADHD-a ili autizma postavlja stručnjak nakon razgovora i pregleda. Probir slaže vaše odgovore o pažnji, impulzivnosti i autističnim obilježjima i kaže javlja li se obrazac rijetko, povremeno ili često. Sažetak možete ponijeti na pregled.",
  },
  {
    q: "Je li Probir službeni ASRS, AQ ili RAADS-R?",
    a: "Nije. Ti obrasci imaju zaštićen tekst i vežu se uz određeni postupak u ordinaciji. Probir ima vlastita pitanja, običnim jezikom i s primjerom, o temama o kojima se na pregledu razgovara.",
  },
  {
    q: "Gdje mogu napraviti besplatni test pažnje bez prijave?",
    a: "Na Probiru, u pregledniku. Samoprocjena pažnje i test reakcije besplatni su i otvaraju se bez prijave. Prije pitanja unosite samo godinu rođenja i je li vam bliža škola, posao ili svakodnevica. Ime i prezime se ne upisuju.",
  },
  {
    q: "Što dobijem kao sažetak za liječnika?",
    a: "PDF u kojem su odgovori složeni po područjima, s običnom i stručnom rečenicom te s granicom pojasa, i s rezultatom testa reakcije ako ste ga napravili. Liječnik i dalje procjenjuje što to znači za vas.",
  },
  {
    q: "Je li isti test za djecu i odrasle?",
    a: "Od četvrte godine upitnike ispunjava roditelj ili skrbnik, o djetetu, bez imena. Od desete godine dijete ili odrasla osoba odgovara o sebi. Primjeri se mijenjaju prema vrtiću, školi, poslu ili danu. Test reakcije dijete radi samo, otprilike od desete godine: kvadrat se dodirne, krug se preskoči. Odrasli preskaču i trokut.",
  },
  {
    q: "Skupljate li ime i prezime?",
    a: "Ime i prezime se ne skupljaju. Odgovori ostaju u pregledniku na ovom telefonu ili računalu. Ne šalju se na poslužitelj. Istraživačka baza nije uključena. Ako unos u sažetku obrišete, nestaje s ovog uređaja. Svrha projekta je vaš sažetak, a kasnije i istraživanje obrazaca bez prepoznavanja osobe.",
  },
  {
    q: "Što znače brojke i gdje su granice?",
    a: "Udio je zbroj podijeljen s najvećim mogućim zbrojem tog dijela. Ispod 0,35 je slabo izraženo, od 0,35 do ispod 0,60 umjereno, od 0,60 izraženo. Za pažnju je to do 25, od 26 do 43 i od 44 boda od 72. Test reakcije posebno čita zaustavljanje, propuštene kvadrate i vrijeme dodira. To su pojasevi čitanja na Probiru, a ne prag dijagnoze.",
  },
  {
    q: "Znači li visok rezultat da imam ADHD kod odraslih?",
    a: "Ne znači. Udio od 0,60 naviše kaže samo da se pažnja, nemir ili impulzivnost u vašim odgovorima javljaju često. Ako vas zanima ADHD kod odraslih, o tom zbroju razgovarajte sa stručnjakom. Brojka u sažetku nije potvrda.",
  },
  {
    q: "Što u upitniku znače impulzivnost i autistična obilježja?",
    a: "Impulzivnost ovdje znači nagli odgovor, prekidanje tuđe rečenice, teško čekanje i odluku koja izleti prije razmišljanja. Autistična obilježja znače obrasce u društvu, razgovoru, rutinama i osjetilima. Ispod svake rečenice stoji primjer.",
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
        offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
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
        nav={
          <>
            <a className={navLinkClass} href="#instrumenti">
              Instrumenti
            </a>
            <a className={navLinkClass} href="#pitanja">
              Pitanja
            </a>
            <Link className={navLinkClass} to="/rezultat">
              Sažetak
            </Link>
          </>
        }
      />
      <main id="sadrzaj" className="flex-1">
        <div className="mx-auto w-full max-w-3xl px-5 md:px-8">
          <section className="grid items-center gap-1 pb-4 pt-6 md:grid-cols-[minmax(0,1fr)_240px] md:gap-8 md:pb-10 md:pt-12">
            <div className="order-1 md:order-2">
              <BrainFigure />
            </div>
            <div className="order-2 md:order-1">
              <h1 className="max-w-[22rem] text-[34px] font-semibold leading-[1.08] tracking-[-0.035em] text-ink sm:max-w-none sm:text-[42px]">
                Pažnja, impulzivnost i obrasci koji se vraćaju
              </h1>
              <p className="mt-4 max-w-[36rem] text-[17px] leading-[1.5] text-ink">
                Probir je besplatna samoprocjena pažnje, impulzivnosti i autističnih obilježja.
                Ako vam je teško ostati na jednoj stvari, ako odgovor izleti prije kraja pitanja
                ili ako vas društvo, promjena plana i buka brzo iscrpe, ovdje to možete složiti
                na jedno mjesto. Uz svako pitanje stoji običan primjer iz škole, posla ili dana.
              </p>
              <p className="mt-3 max-w-[36rem] text-[17px] leading-[1.5] text-muted">
                Nakon pitanja slijedi kratki test pažnje. Kvadrat se dodirne, a znak koji nije
                kvadrat se preskoči. Djeca i odrasli ne rade isti test reakcije. Sve je
                besplatno i bez prijave. Ime i prezime se ne traže, a odgovori ostaju u ovom
                pregledniku. Istraživačka baza nije uključena. Na kraju preuzimate PDF, sažetak
                za liječnika. Sažetak nije dijagnoza.
              </p>
              <Link
                className={`${primaryActionClass} mt-7 w-full sm:w-auto sm:min-w-56`}
                to={continueSlug ? `/procjena/${continueSlug}` : "/rezultat"}
              >
                {continueSlug
                  ? hasAnyProgress(session)
                    ? "Nastavi procjenu"
                    : "Započni procjenu"
                  : "Otvori sažetak"}
              </Link>
              <p className="mt-3 max-w-[36rem] text-[15px] leading-[1.45] text-muted">
                Ako ne znate odakle, počnite ovdje. Prvi dio je pažnja i impulzivnost. Svaki
                se dio može proći zasebno, a možete stati nakon bilo kojeg pitanja.
              </p>
            </div>
          </section>

          <section className="pb-8" aria-labelledby="pokrice">
            <h2 id="pokrice" className="px-4 pb-2 text-[13px] uppercase tracking-[0.04em] text-muted">
              Što alat pokriva
            </h2>
            <div className="sheet px-4 py-4">
              <p className="text-[17px] leading-[1.5] text-ink">
                Pažnja i impulzivnost pitaju koliko su česti problemi sa zadatkom, nutarnjim
                nemirom i naglim odgovorima u zadnjih šest mjeseci. Trenutni obrasci pitaju
                kako vam sada idu društvo, razgovor, rutine i osjetila. Obrasci kroz život
                pitaju je li isto vrijedilo u djetinjstvu i mladosti.
              </p>
              <p className="mt-3 text-[17px] leading-[1.5] text-muted">
                Go/No-Go je kratka proba reakcije: kvadrat se dodirne, krug se preskoči, a
                odrasli preskaču i trokut. Dijete ga radi samo, otprilike od desete godine. Mlađem
                djetetu upitnike ispunjava roditelj ili skrbnik, od četvrte godine, bez imena.
                Uz brojku stoji pojas i rečenica što taj pojas znači.
              </p>
            </div>
          </section>

          <section className="pb-8" aria-labelledby="tijek">
            <h2 id="tijek" className="px-4 pb-2 text-[13px] uppercase tracking-[0.04em] text-muted">
              Kako to ide
            </h2>
            <ol className="sheet overflow-hidden">
              <Step
                n="1"
                title="Odgovarate redom"
                text="Na svako pitanje dodirnete jedan odgovor. Ispod pitanja stoji primjer, da bude jasno što se pita. Možete stati i vratiti se."
              />
              <Step
                n="2"
                title="Kratki test reakcije"
                text="Kvadrat se dodirne, a drugi znak preskoči. Djeca preskaču krug, odrasli krug i trokut. Prvo ide vježba, zatim sama proba."
              />
              <Step
                n="3"
                title="Sažetak za vas"
                text="Uz zbroj piše granica: do koje je brojke slabo, odakle umjereno i odakle izraženo. Isto dobiva i test reakcije. Sažetak se može preuzeti ili obrisati."
              />
            </ol>
          </section>

          <section id="instrumenti" className="scroll-mt-20 pb-6" aria-labelledby="instrumenti-naslov">
            <h2 id="instrumenti-naslov" className="px-4 pb-2 text-[13px] uppercase tracking-[0.04em] text-muted">
              Instrumenti
            </h2>
            <p className="mb-3 px-4 text-[15px] leading-[1.45] text-muted">
              Otvorite bilo koji red. Plava riječ kaže je li dio nov, na pola ili gotov.
              Unos ostaje na ovom uređaju.
            </p>
            <ul className="sheet overflow-hidden">
              {rows.map((row) => {
                const width = row.total === 0 ? 0 : Math.round((row.done / row.total) * 100);
                return (
                  <li key={row.key} className="border-b border-line last:border-b-0">
                    <Link
                      to={row.href}
                      className="flex items-center gap-3 px-4 py-3.5 active:bg-canvas"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-[17px] leading-snug text-ink">{row.name}</p>
                        <p className="mt-0.5 text-[13px] leading-snug text-muted">{row.gloss}</p>
                        <div className="mt-2 h-[3px] w-24 overflow-hidden rounded-full bg-fill">
                          <div
                            className="h-full rounded-full bg-accent"
                            style={{ width: `${width}%` }}
                          />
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

          <section id="napomena" className="scroll-mt-20 pb-4" aria-labelledby="napomena-naslov">
            <h2 id="napomena-naslov" className="px-4 pb-2 text-[13px] uppercase tracking-[0.04em] text-muted">
              Napomena
            </h2>
            <div className="sheet overflow-hidden">
              <div className="border-b border-line px-4 py-4">
                <h3 className="text-[17px] text-ink">Privatnost</h3>
                <p className="mt-1 text-[15px] leading-[1.45] text-muted">
                  Odgovori se zapisuju samo u pregledniku na ovom telefonu ili računalu.
                  Ne šalju se nikamo. Ako ih obrišete u sažetku, nestaju s ovog uređaja.
                </p>
              </div>
              <div className="px-4 py-4">
                <h3 className="text-[17px] text-ink">Što sažetak jest</h3>
                <p className="mt-1 text-[15px] leading-[1.45] text-muted">
                  Sažetak slaže odgovore po područjima i kaže javlja li se obrazac rijetko,
                  povremeno ili često. Pitanja su pisana za Probir, jasno i s primjerom, da
                  pokriju ono o čemu se razgovara na pregledu. Dijagnozu postavlja stručnjak.
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

function Step({ n, title, text }: { n: string; title: string; text: string }) {
  return (
    <li className="step-cycle flex gap-3 border-b border-line px-4 py-4 last:border-b-0">
      <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-paper text-[13px] font-semibold text-accent">
        {n}
      </span>
      <div>
        <p className="text-[17px] text-ink">{title}</p>
        <p className="mt-0.5 text-[15px] leading-[1.45] text-muted">{text}</p>
      </div>
    </li>
  );
}

function hasAnyProgress(session: Session) {
  return (
    session.reaction !== null ||
    Object.values(session.answers).some((group) => Object.keys(group).length > 0)
  );
}

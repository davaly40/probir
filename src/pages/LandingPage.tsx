import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BrainFigure } from "../components/BrainFigure";
import { Chevron } from "../components/Icons";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { navLinkClass, primaryActionClass } from "../lib/classes";
import { moduleOrder, questionnaires, reactionModule } from "../lib/instruments";
import { scoreQuestionnaire } from "../lib/scoring";
import { loadSession } from "../lib/session";
import type { Session } from "../lib/session";

function answeredCount(session: Session, slug: string) {
  return Object.keys(session.answers[slug] ?? {}).length;
}

export function LandingPage() {
  const [session] = useState<Session>(() => loadSession());

  useEffect(() => {
    document.title = "Probir: samoprocjena pažnje i autističnih obilježja";
  }, []);

  const continueSlug = moduleOrder.find((slug) => {
    if (slug === reactionModule.slug) return !session.reaction;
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
      gloss: reactionModule.gloss,
      meta: `${reactionModule.minutes} min`,
      done: session.reaction ? reactionModule.trials : 0,
      total: reactionModule.trials,
      action: session.reaction ? "Ponovi" : "Započni",
    },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader
        nav={
          <>
            <a className={navLinkClass} href="#instrumenti">
              Instrumenti
            </a>
            <Link className={navLinkClass} to="/rezultat">
              Sažetak
            </Link>
          </>
        }
      />
      <main id="sadrzaj" className="flex-1">
        <div className="mx-auto w-full max-w-3xl px-5 md:px-8">
          <section className="grid items-center gap-1 pb-4 pt-6 md:grid-cols-[minmax(0,1fr)_220px] md:gap-8 md:pb-10 md:pt-12">
            <div className="order-1 md:order-2">
              <BrainFigure />
            </div>
            <div className="order-2 md:order-1">
              <h1 className="max-w-[22rem] text-[34px] font-semibold leading-[1.08] tracking-[-0.035em] text-ink sm:max-w-none sm:text-[42px]">
                Pažnja, impulzivnost i obrasci koji se vraćaju
              </h1>
              <p className="mt-4 max-w-[36rem] text-[17px] leading-[1.5] text-ink">
                Ako vam je teško ostati na jednoj stvari, ako vas nemir potjera dalje prije
                nego završite, ili ako vas društvo, promjena plana i buka brzo iscrpe, ovdje
                to možete složiti na jedno mjesto.
              </p>
              <p className="mt-3 max-w-[36rem] text-[17px] leading-[1.5] text-muted">
                Tri upitnika i kratki test reakcije. Oko 25 minuta ako prođete sve odjednom.
                Sažetak možete ispisati i ponijeti na razgovor sa stručnjakom. Ime, račun i
                adresa nisu potrebni.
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
            </div>
          </section>

          <section className="pb-8">
            <h2 className="px-4 pb-2 text-[13px] uppercase tracking-[0.04em] text-muted">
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
                text="Kvadrat dodirnete, krug preskočite. Prvo ide vježba, zatim sama proba. Traje oko tri minute."
              />
              <Step
                n="3"
                title="Sažetak za vas"
                text="Vidite zbroj po područjima i rečenicu što taj zbroj znači. Možete preuzeti PDF, ispisati ga ili obrisati unos."
              />
            </ol>
          </section>

          <section id="instrumenti" className="scroll-mt-20 pb-6">
            <h2 className="px-4 pb-2 text-[13px] uppercase tracking-[0.04em] text-muted">
              Instrumenti
            </h2>
            <p className="mb-3 px-4 text-[15px] leading-[1.45] text-muted">
              Četiri dijela, svaki za sebe. Ako stanete, unos ostaje na ovom uređaju.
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
                        <p className="text-[15px] tabular-nums text-muted">
                          {row.done}/{row.total}
                        </p>
                        <p className="text-[12px] text-muted">{row.meta}</p>
                        <p className="sr-only">{row.action}</p>
                      </div>
                      <Chevron />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>

          <section id="napomena" className="scroll-mt-20 pb-4">
            <h2 className="px-4 pb-2 text-[13px] uppercase tracking-[0.04em] text-muted">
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
                <h3 className="text-[17px] text-ink">Klinička granica</h3>
                <p className="mt-1 text-[15px] leading-[1.45] text-muted">
                  Ovo je samoprocjena, a ne pregled i ne dijagnoza. Pitanja su sastavljena
                  za Probir i nisu službeni upitnici ASRS, AQ ni RAADS-R. Sažetak je
                  podsjetnik za razgovor, ako ga odlučite potražiti.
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
    <li className="flex gap-3 border-b border-line px-4 py-4 last:border-b-0">
      <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-canvas text-[13px] font-semibold text-accent">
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

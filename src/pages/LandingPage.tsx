import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { primaryActionClass, textLinkClass } from "../lib/classes";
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

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader
        nav={
          <>
            <a className={textLinkClass} href="#instrumenti">
              Instrumenti
            </a>
            <Link className={textLinkClass} to="/rezultat">
              Sažetak
            </Link>
          </>
        }
      />
      <main id="sadrzaj" className="flex-1">
        <div className="mx-auto w-full max-w-3xl px-6 md:px-8">
          <section className="pb-16 pt-14 md:pb-24 md:pt-20">
            <h1 className="max-w-[22rem] text-[2rem] font-medium leading-[1.15] tracking-[-0.03em] text-ink sm:max-w-[40rem] sm:text-[2.75rem]">
              Samoprocjena pažnje i autističnih obilježja
            </h1>
            <p className="mt-8 max-w-[38rem] text-[17px] leading-[1.65] text-ink">
              Tri upitnika i kratki test reakcije mjere usredotočenost, impulzivnost,
              društvene obrasce i osjetilnu osjetljivost. Unos ostaje u ovom
              pregledniku, a na kraju možete ispisati sažetak za razgovor sa
              stručnjakom.
            </p>
            <Link
              className={`${primaryActionClass} mt-10`}
              to={continueSlug ? `/procjena/${continueSlug}` : "/rezultat"}
            >
              {continueSlug
                ? hasAnyProgress(session)
                  ? "Nastavi procjenu"
                  : "Započni procjenu"
                : "Otvori sažetak"}
            </Link>
          </section>

          <section
            id="instrumenti"
            className="scroll-mt-8 border-t border-line py-14 md:py-20"
          >
            <h2 className="text-[1.5rem] font-medium tracking-[-0.02em] text-ink">
              Instrumenti
            </h2>
            <p className="mt-3 max-w-[38rem] text-[16px] leading-[1.6] text-ink">
              Svaki dio ispunjava se zasebno. Odgovor se sprema na ovom uređaju,
              pa možete stati i nastaviti kasnije.
            </p>

            <div className="mt-10 hidden border-b border-line pb-3 md:grid md:grid-cols-[5.5rem_minmax(0,1fr)_5.5rem_4.5rem_6.5rem] md:gap-x-4">
              <span className="font-mono text-[12px] uppercase tracking-[0.06em] text-muted">
                Kod
              </span>
              <span className="font-mono text-[12px] uppercase tracking-[0.06em] text-muted">
                Instrument
              </span>
              <span className="text-right font-mono text-[12px] uppercase tracking-[0.06em] text-muted">
                Trajanje
              </span>
              <span className="text-right font-mono text-[12px] uppercase tracking-[0.06em] text-muted">
                Unos
              </span>
              <span className="sr-only">Radnja</span>
            </div>

            <ul className="max-md:mt-8 max-md:border-t max-md:border-line">
              {questionnaires.map((instrument) => {
                const done = answeredCount(session, instrument.slug);
                return (
                  <li
                    key={instrument.slug}
                    className="border-b border-line py-5 md:grid md:grid-cols-[5.5rem_minmax(0,1fr)_5.5rem_4.5rem_6.5rem] md:items-baseline md:gap-x-4 md:py-4"
                  >
                    <p className="font-mono text-[13px] text-ink">{instrument.code}</p>
                    <div className="mt-2 md:mt-0">
                      <p className="text-[16px] leading-snug text-ink">
                        {instrument.name}
                      </p>
                      <p className="mt-1 text-[14px] leading-snug text-muted">
                        {instrument.gloss}
                      </p>
                    </div>
                    <p className="mt-3 font-mono text-[13px] text-muted md:mt-0 md:text-right">
                      <span className="md:hidden">Trajanje </span>
                      {instrument.minutes} min
                      <span className="md:hidden">
                        {" "}
                        · {done}/{instrument.items.length}
                      </span>
                    </p>
                    <p className="hidden text-right font-mono text-[13px] text-muted md:block">
                      {done}/{instrument.items.length}
                    </p>
                    <p className="mt-3 md:mt-0 md:text-right">
                      <Link
                        className="text-[14px] text-accent underline underline-offset-4"
                        to={`/procjena/${instrument.slug}`}
                      >
                        {done === 0
                          ? "Započni"
                          : done === instrument.items.length
                            ? "Pregledaj"
                            : "Nastavi"}
                        <span className="sr-only"> {instrument.name}</span>
                      </Link>
                    </p>
                  </li>
                );
              })}
              <li className="border-b border-line py-5 md:grid md:grid-cols-[5.5rem_minmax(0,1fr)_5.5rem_4.5rem_6.5rem] md:items-baseline md:gap-x-4 md:py-4">
                <p className="font-mono text-[13px] text-ink">{reactionModule.code}</p>
                <div className="mt-2 md:mt-0">
                  <p className="text-[16px] leading-snug text-ink">
                    {reactionModule.name}
                  </p>
                  <p className="mt-1 text-[14px] leading-snug text-muted">
                    {reactionModule.gloss}
                  </p>
                </div>
                <p className="mt-3 font-mono text-[13px] text-muted md:mt-0 md:text-right">
                  <span className="md:hidden">Trajanje </span>
                  {reactionModule.minutes} min
                  <span className="md:hidden">
                    {" "}
                    · {session?.reaction ? "gotovo" : "0"}/{reactionModule.trials}
                  </span>
                </p>
                <p className="hidden text-right font-mono text-[13px] text-muted md:block">
                  {session?.reaction ? reactionModule.trials : 0}/{reactionModule.trials}
                </p>
                <p className="mt-3 md:mt-0 md:text-right">
                  <Link
                    className="text-[14px] text-accent underline underline-offset-4"
                    to="/procjena/reakcija"
                  >
                    {session?.reaction ? "Ponovi" : "Započni"}
                    <span className="sr-only"> {reactionModule.name}</span>
                  </Link>
                </p>
              </li>
            </ul>
            <p className="mt-4 font-mono text-[12px] leading-relaxed text-muted">
              N je broj odgovorenih stavki od ukupnog broja. Za Go/No-Go označava
              broj pokušaja.
            </p>
          </section>

          <section
            id="napomena"
            className="scroll-mt-8 border-t border-line py-14 md:py-20"
          >
            <h2 className="text-[1.5rem] font-medium tracking-[-0.02em] text-ink">
              Napomena
            </h2>
            <div className="mt-10 flex max-w-[40rem] flex-col gap-10">
              <div>
                <h3 className="font-mono text-[12px] text-muted">01 Privatnost</h3>
                <p className="mt-3 text-[16px] leading-[1.65] text-ink">
                  Odgovori se spremaju samo u ovom pregledniku. Ne šalju se na
                  poslužitelj i ne vezuju se uz račun. Brisanjem unosa u sažetku
                  nestaju s uređaja.
                </p>
              </div>
              <div>
                <h3 className="font-mono text-[12px] text-muted">
                  02 Klinička granica
                </h3>
                <p className="mt-3 text-[16px] leading-[1.65] text-ink">
                  Probir je alat za samoprocjenu, a ne dijagnostički postupak.
                  Stavke su sastavljene za ovaj alat. Nisu službeni upitnici ASRS,
                  AQ ni RAADS-R. Rezultat ne utvrđuje dijagnozu i ne zamjenjuje
                  klinički pregled.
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

function hasAnyProgress(session: Session) {
  return (
    session.reaction !== null ||
    Object.values(session.answers).some((group) => Object.keys(group).length > 0)
  );
}

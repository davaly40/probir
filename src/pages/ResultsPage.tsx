import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { primaryActionClass, textLinkClass } from "../lib/classes";
import { questionnaires, reactionModule } from "../lib/instruments";
import { bandLabel, scoreQuestionnaire } from "../lib/scoring";
import type { Band } from "../lib/scoring";
import { clearSession, loadSession } from "../lib/session";
import type { Session } from "../lib/session";

function tone(band: Band) {
  if (band === "low") return "text-good";
  if (band === "high") return "text-note";
  return "text-ink";
}

export function ResultsPage() {
  const [session, setSession] = useState<Session>(() => loadSession());
  const [confirmClear, setConfirmClear] = useState(false);
  const [stamped] = useState(() =>
    new Intl.DateTimeFormat("hr-HR", {
      dateStyle: "long",
      timeZone: "Europe/Zagreb",
    }).format(new Date()),
  );

  useEffect(() => {
    document.title = "Sažetak: Probir";
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <div className="no-print">
        <SiteHeader
          nav={
            <Link className={textLinkClass} to="/">
              Na popis
            </Link>
          }
        />
      </div>
      <main id="sadrzaj" className="mx-auto w-full max-w-3xl flex-1 px-6 py-14 md:px-8 md:py-20">
        <p className="font-mono text-[12px] text-muted">Probir · {stamped}</p>
        <h1 className="mt-4 text-[2rem] font-medium tracking-[-0.03em] text-ink md:text-[2.5rem]">
          Sažetak samoprocjene
        </h1>
        <p className="mt-6 max-w-[38rem] text-[16px] leading-[1.65] text-ink">
          Viši zbroj znači da su opisani obrasci češći. Brojke služe razgovoru sa
          stručnjakom. Ne postavljaju dijagnozu.
        </p>

        <div className="mt-12 flex flex-col gap-12">
          {questionnaires.map((questionnaire) => {
            const score = scoreQuestionnaire(questionnaire, session.answers[questionnaire.slug]);
            return (
              <section key={questionnaire.slug} className="border-t border-line pt-6">
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="text-[1.25rem] font-medium tracking-[-0.02em] text-ink">
                    {questionnaire.name}
                  </h2>
                  <p className="font-mono text-[13px] text-muted">{questionnaire.code}</p>
                </div>
                {score.answered === 0 ? (
                  <p className="mt-4 text-[15px] text-muted">Modul još nije započet.</p>
                ) : (
                  <>
                    <p className="mt-4 font-mono text-[14px] text-ink">
                      {score.complete ? (
                        <>
                          {score.points} / {score.max}
                          <span className={`ml-3 ${tone(score.band)}`}>{bandLabel(score.band)}</span>
                        </>
                      ) : (
                        <span className="text-muted">
                          Djelomičan unos, {score.answered} od {score.total}
                        </span>
                      )}
                    </p>
                    {score.complete ? (
                      <p className="mt-1 font-mono text-[12px] text-muted">
                        {score.answered} / {score.total} stavki
                      </p>
                    ) : null}
                    {score.complete ? (
                      <dl className="mt-5">
                        {score.domains.map((domain) => (
                          <div
                            key={domain.domain}
                            className="grid grid-cols-[6.5rem_1fr_3.75rem] items-center gap-3 py-2 sm:grid-cols-[8.5rem_1fr_4.5rem]"
                          >
                            <dt className="text-[14px] text-ink">{domain.domain}</dt>
                            <dd className="h-[2px] bg-line" aria-hidden="true">
                              <div
                                className="h-[2px] bg-accent"
                                style={{
                                  width: `${domain.max === 0 ? 0 : Math.round((domain.points / domain.max) * 100)}%`,
                                }}
                              />
                            </dd>
                            <dd className="text-right font-mono text-[12px] text-muted">
                              {domain.points}/{domain.max}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    ) : null}
                  </>
                )}
                <p className="no-print mt-3">
                  <Link className="text-[14px] text-accent" to={`/procjena/${questionnaire.slug}`}>
                    {score.complete ? "Pregledaj odgovore" : score.answered ? "Nastavi" : "Započni"}
                  </Link>
                </p>
              </section>
            );
          })}

          <section className="border-t border-line pt-6">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="text-[1.25rem] font-medium tracking-[-0.02em] text-ink">
                {reactionModule.name}
              </h2>
              <p className="font-mono text-[13px] text-muted">{reactionModule.code}</p>
            </div>
            {!session.reaction ? (
              <p className="mt-4 text-[15px] text-muted">Test još nije napravljen.</p>
            ) : (
              <dl className="mt-4">
                <Line label="Pogoci" value={`${session.reaction.hits} / ${session.reaction.goTrials}`} />
                <Line label="Propušteni kvadrati" value={String(session.reaction.omissions)} />
                <Line
                  label="Dodiri na krug"
                  value={`${session.reaction.commissions} / ${session.reaction.nogoTrials}`}
                />
                <Line
                  label="Srednje vrijeme"
                  value={
                    session.reaction.meanRtMs === null
                      ? "nema pogodaka"
                      : `${session.reaction.meanRtMs} ms`
                  }
                />
              </dl>
            )}
            <p className="no-print mt-3">
              <Link className="text-[14px] text-accent" to="/procjena/reakcija">
                {session.reaction ? "Ponovi test" : "Započni test"}
              </Link>
            </p>
          </section>
        </div>

        <p className="mt-12 max-w-[40rem] border-t border-line pt-6 text-[15px] leading-[1.65] text-ink">
          Stavke su sastavljene za ovaj alat. Nisu službeni upitnici ASRS, AQ ni
          RAADS-R. Sažetak ne zamjenjuje klinički pregled.
        </p>

        <div className="no-print mt-8 flex flex-wrap items-center gap-6">
          <button type="button" className={primaryActionClass} onClick={() => window.print()}>
            Ispiši sažetak
          </button>
          {confirmClear ? (
            <>
              <button
                type="button"
                className="text-[14px] text-note"
                onClick={() => {
                  clearSession();
                  setSession(loadSession());
                  setConfirmClear(false);
                }}
              >
                Da, obriši unos
              </button>
              <button
                type="button"
                className={textLinkClass}
                onClick={() => setConfirmClear(false)}
              >
                Odustani
              </button>
            </>
          ) : (
            <button type="button" className={textLinkClass} onClick={() => setConfirmClear(true)}>
              Obriši unos na ovom uređaju
            </button>
          )}
        </div>
      </main>
      <div className="no-print">
        <SiteFooter />
      </div>
    </div>
  );
}

function Line({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-6 border-b border-line py-2">
      <dt className="text-[15px] text-ink">{label}</dt>
      <dd className="font-mono text-[14px] text-ink">{value}</dd>
    </div>
  );
}

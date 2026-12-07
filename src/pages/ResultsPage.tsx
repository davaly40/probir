import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { primaryActionClass, secondaryActionClass } from "../lib/classes";
import { closedCopy } from "../lib/access";
import { moduleMeasure, moodQuestionnaires, questionnaires, reactionModule, sleepQuestionnaire, styleQuestionnaire, traumaQuestionnaire } from "../lib/instruments";
import { isParentReport, profileSummary } from "../lib/profile";
import { reactionNotes } from "../lib/reactionCopy";
import { PlainAndPro } from "../components/PlainAndPro";
import { ScoreGuide } from "../components/ScoreGuide";
import { moduleReading, sleepBesideAttention } from "../lib/parameters";
import type { ModuleReading } from "../lib/parameters";
import { styleReading } from "../lib/style";
import { scoreQuestionnaire } from "../lib/scoring";
import { clearSession, loadSession } from "../lib/session";
import type { Session } from "../lib/session";
import { countedLines, overviewLines, stoodOutLines, visitSentences } from "../lib/visitCopy";

export function ResultsPage() {
  const [session, setSession] = useState<Session>(() => loadSession());
  const [confirmClear, setConfirmClear] = useState(false);
  const [pdfState, setPdfState] = useState<"idle" | "busy" | "error">("idle");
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
        <SiteHeader links={[{ label: "Početna", to: "/" }]} />
      </div>
      <main id="sadrzaj" className="mx-auto w-full max-w-6xl flex-1 px-5 py-8 md:px-8">
        <p className="text-[13px] uppercase tracking-[0.04em] text-muted">{stamped}</p>
        <h1 className="mt-2 text-[34px] font-semibold tracking-[-0.035em] text-ink">Sažetak</h1>
        <p className="mt-3 max-w-[36rem] text-[17px] leading-[1.45] text-muted">
          Svaki dio mjeri drugo. Ispod naziva piše je li riječ o učestalosti, slaganju,
          razdoblju, težini raspoloženja ili zaustavljanju. Brojke daju razgovoru sa
          stručnjakom konkretan početak.
        </p>

        <div className="mt-8 grid grid-cols-1 items-stretch gap-3 lg:grid-cols-2 print:grid-cols-1">
          <Overview session={session} />
          <Visit session={session} />
        </div>

        <div className="no-print mt-6 flex flex-col gap-3 sm:max-w-sm">
          <button
            type="button"
            className={`${primaryActionClass} disabled:!bg-accent disabled:!text-white`}
            disabled={pdfState === "busy"}
            aria-busy={pdfState === "busy"}
            onClick={() => {
              setPdfState("busy");
              import("../lib/reportPdf")
                .then((module) => module.downloadReport(session))
                .then(() => setPdfState("idle"))
                .catch(() => setPdfState("error"));
            }}
          >
            {pdfState === "busy" ? (
              <>
                <span
                  className="mr-2 inline-block size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
                  aria-hidden="true"
                />
                Spremam PDF
              </>
            ) : (
              "Preuzmi PDF"
            )}
          </button>
          {pdfState === "error" ? (
            <p className="text-[14px] text-note">PDF se nije spremio. Pokušajte ponovo.</p>
          ) : null}
          <button type="button" className={secondaryActionClass} onClick={() => window.print()}>
            Ispiši sažetak
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 items-stretch gap-3 lg:grid-cols-2 print:grid-cols-1">
          <StoodOut session={session} />
          <section className="sheet h-full px-4 py-4">
          <h2 className="text-[17px] font-semibold text-ink">O vama</h2>
          <p className="mt-2 text-[15px] leading-[1.45] text-muted">{profileSummary(session.profile)}</p>
          <p className="no-print mt-3">
            <Link className="text-[17px] font-semibold text-accent" to="/o-vama?dalje=/rezultat">
              {session.profile ? "Promijeni" : "Upiši godinu"}
            </Link>
          </p>
        </section>
        </div>

        <div className="mt-8 grid grid-cols-1 items-start gap-3 lg:grid-cols-2 print:grid-cols-1">
          {[
            questionnaires[0],
            sleepQuestionnaire,
            ...questionnaires.slice(1),
            ...moodQuestionnaires,
            traumaQuestionnaire,
          ].map((questionnaire) => {
            const score = scoreQuestionnaire(questionnaire, session.answers[questionnaire.slug]);
            const parent = isParentReport(session.profile);
            const closed = session.profile ? closedCopy(questionnaire.slug, session.profile) : "";
            const reading = score.complete && !closed ? moduleReading(questionnaire, score, parent) : null;
            const sleepLine =
              questionnaire.slug === "paznja" && scoreQuestionnaire(sleepQuestionnaire, session.answers.san).complete
                ? sleepBesideAttention(scoreQuestionnaire(sleepQuestionnaire, session.answers.san).band, parent)
                : "";
            return (
              <section key={questionnaire.slug} className="sheet px-4 py-4">
                <p className="text-[13px] text-muted">{questionnaire.code}</p>
                <h2 className="mt-0.5 text-[20px] font-semibold tracking-[-0.02em] text-ink">
                  {questionnaire.name}
                </h2>
                {reading ? (
                  <p className="mt-3">
                    <span className="text-[13px] uppercase tracking-[0.04em] text-muted">Zbroj</span>
                    <span className="mt-0.5 block whitespace-nowrap">
                      <span className="text-[28px] font-semibold tabular-nums tracking-[-0.03em] text-ink">
                        {score.points}
                      </span>
                      <span className="text-[17px] text-muted"> od {score.max}</span>
                    </span>
                    <span className="mt-1 block text-[15px] font-semibold text-accent">{reading.label}</span>
                  </p>
                ) : null}
                <p className="mt-3 text-[15px] leading-[1.45] text-muted">
                  {moduleMeasure(questionnaire.slug, parent)}
                </p>
                {closed ? (
                  <p className="mt-3 text-[15px] leading-[1.45] text-muted">{closed}</p>
                ) : score.answered === 0 ? (
                  <p className="mt-3 text-[15px] text-muted">Ovaj dio još nije započet.</p>
                ) : reading ? (
                  <ModuleParameters reading={reading} note={sleepLine} />
                ) : (
                  <p className="mt-3 text-[15px] text-muted">
                    Uneseno je {score.answered} od {score.total}
                  </p>
                )}
                <p className="no-print mt-3">
                  <Link
                    className="text-[17px] font-semibold text-accent"
                    to={
                      !closed && score.complete
                        ? `/procjena/${questionnaire.slug}?pregled=1`
                        : `/procjena/${questionnaire.slug}`
                    }
                  >
                    {closed ? "Zašto nije u ovoj dobi" : score.complete ? "Pregledaj odgovore" : score.answered ? "Nastavi" : "Započni"}
                  </Link>
                </p>
              </section>
            );
          })}

          <StyleCard session={session} />

          <section className="sheet px-4 py-4">
            <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-ink">
              {reactionModule.name}
            </h2>
            <p className="mt-0.5 text-[13px] text-muted">{reactionModule.code}</p>
            <p className="mt-2 text-[15px] leading-[1.45] text-muted">{moduleMeasure(reactionModule.slug)}</p>
            {!session.reaction ? (
              <p className="mt-3 text-[15px] leading-[1.45] text-muted">
                {isParentReport(session.profile)
                  ? "Test reakcije nije za ovu dob. Upitnike ispunjava roditelj ili skrbnik. Dijete taj test radi samo, otprilike od desete godine, jer se mjeri djetetov dodir."
                  : "Test još nije napravljen."}
              </p>
            ) : (
              <dl className="mt-3">
                <Line label="Pogoci" value={`${session.reaction.hits} / ${session.reaction.goTrials}`} />
                <Line label="Propušteni dodiri" value={String(session.reaction.omissions)} />
                <Line
                  label="Dodiri kad je trebalo stati"
                  value={`${session.reaction.commissions} / ${session.reaction.nogoTrials}`}
                />
                <Line
                  label="Ispravno preskočeni znakovi"
                  value={`${session.reaction.correctRejects} / ${session.reaction.nogoTrials}`}
                />
                <Line
                  label="Srednje vrijeme"
                  value={
                    session.reaction.meanRtMs === null ? "Nema pogodaka" : `${session.reaction.meanRtMs} ms`
                  }
                />
              </dl>
            )}
            {session.reaction ? (
              <div className="mt-2">
                {reactionNotes(session.reaction).map((note) => (
                  <div key={note.title} className="mt-3">
                    <p className="text-[13px] font-semibold uppercase tracking-[0.04em] text-muted">{note.title}</p>
                    <PlainAndPro lay={note.lay} pro={note.pro} />
                  </div>
                ))}
              </div>
            ) : null}
            <p className="no-print mt-3">
              <Link className="text-[17px] font-semibold text-accent" to="/procjena/reakcija">
                {session.reaction ? "Ponovi test" : isParentReport(session.profile) ? "Zašto nije u ovoj dobi" : "Započni test"}
              </Link>
            </p>
          </section>
        </div>

        <section className="sheet mt-6 px-4 py-4">
          <h2 className="text-[17px] font-semibold text-ink">Kako čitati brojke</h2>
          <div className="mt-3">
            <ScoreGuide />
          </div>
        </section>

        <p className="mt-6 px-1 text-[13px] leading-[1.45] text-muted">
          Pitanja su pisana za Probir, običnim jezikom i s primjerom. Pokrivaju područja
          o kojima se razgovara na pregledu. Dijagnozu postavlja stručnjak.
        </p>

        <div className="no-print mt-6 flex flex-col gap-3 sm:max-w-sm">
          {confirmClear ? (
            <>
              <button
                type="button"
                className="control inline-flex min-h-14 items-center justify-center bg-white px-8 text-[17px] font-semibold text-danger"
                onClick={() => {
                  clearSession();
                  setSession(loadSession());
                  setConfirmClear(false);
                }}
              >
                Da, obriši unos
              </button>
              <button type="button" className={secondaryActionClass} onClick={() => setConfirmClear(false)}>
                Odustani
              </button>
            </>
          ) : (
            <button type="button" className={secondaryActionClass} onClick={() => setConfirmClear(true)}>
              Obriši unos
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

function StoodOut({ session }: { session: Session }) {
  return (
    <section className="sheet h-full px-4 py-4">
      <h2 className="text-[17px] font-semibold text-ink">Što se izdvojilo</h2>
      <ul className="mt-3 flex flex-col gap-3">
        {stoodOutLines(session).map((line) => (
          <li key={line} className="text-[15px] leading-[1.45] text-ink">
            {line}
          </li>
        ))}
      </ul>
    </section>
  );
}

function Overview({ session }: { session: Session }) {
  const lines = overviewLines(session);
  const counted = countedLines(lines);
  const done = counted.filter((line) => line.done).length;
  return (
    <section className="sheet h-full px-4 py-4">
      <h2 className="text-[17px] font-semibold text-ink">Što je gotovo</h2>
      <p className="mt-1 text-[28px] font-semibold tabular-nums tracking-[-0.03em] text-ink">
        {done}
        <span className="text-[17px] font-medium text-muted"> od {counted.length} dijelova</span>
      </p>
      <OverviewList lines={counted} />
      {lines.some((line) => line.inCount === false) ? (
        <>
          <p className="mt-4 text-[13px] uppercase tracking-[0.04em] text-muted">Zasebno, ne ulazi u broj gotovih dijelova</p>
          <OverviewList lines={lines.filter((line) => line.inCount === false)} />
        </>
      ) : null}
    </section>
  );
}

function ModuleParameters({ reading, note }: { reading: ModuleReading; note?: string }) {
  return (
    <>
      <p className="mt-3 text-[15px] leading-[1.45] text-ink">{reading.summary}</p>
      {note ? <p className="mt-2 text-[15px] leading-[1.45] text-ink">{note}</p> : null}
      <dl className="mt-3">
        {reading.parameters.map((parameter) => (
          <div key={parameter.name} className="border-b border-line py-2.5 last:border-b-0">
            <div className="flex items-baseline justify-between gap-3">
              <dt className="min-w-0 text-[15px] text-ink">
                <span className="font-semibold">{parameter.name}</span>
                <span className="mt-0.5 block font-semibold text-accent">{parameter.label}</span>
              </dt>
              <dd className="shrink-0 whitespace-nowrap text-[15px] tabular-nums text-muted">
                {parameter.points} od {parameter.max}
              </dd>
            </div>
            {parameter.ratio >= 0.6 ? (
              <p className="mt-1 text-[15px] leading-[1.45] text-ink">{parameter.sentence}</p>
            ) : null}
          </div>
        ))}
      </dl>
    </>
  );
}

function StyleCard({ session }: { session: Session }) {
  const closed = session.profile ? closedCopy(styleQuestionnaire.slug, session.profile) : "";
  const reading = closed ? null : styleReading(styleQuestionnaire, session.answers.stil);
  const answered = Object.keys(session.answers.stil ?? {}).length;
  return (
    <section className="sheet px-4 py-4">
      <p className="text-[13px] text-muted">{styleQuestionnaire.code}</p>
      <h2 className="mt-0.5 text-[20px] font-semibold tracking-[-0.02em] text-ink">{styleQuestionnaire.name}</h2>
      <p className="mt-3 text-[15px] leading-[1.45] text-muted">{moduleMeasure(styleQuestionnaire.slug)}</p>
      {closed ? (
        <p className="mt-3 text-[15px] leading-[1.45] text-muted">{closed}</p>
      ) : reading ? (
        <>
          <p className="mt-3 text-[15px] leading-[1.45] text-ink">{reading.intro}</p>
          <dl className="mt-3">
            {reading.lines.map((line) => (
              <div key={line.name} className="border-b border-line py-2.5 last:border-b-0">
                <dt className="text-[15px] font-semibold text-ink">{line.name}</dt>
                <dd className="mt-0.5 text-[15px] font-semibold text-accent">{line.word}</dd>
                <dd className="mt-1 text-[15px] leading-[1.45] text-ink">{line.about}</dd>
                <dd className="mt-1 text-[15px] leading-[1.45] text-ink">{line.day}</dd>
              </div>
            ))}
          </dl>
        </>
      ) : (
        <p className="mt-3 text-[15px] text-muted">
          {answered === 0 ? "Ovaj dio još nije započet." : `Uneseno je ${answered} od ${styleQuestionnaire.items.length}`}
        </p>
      )}
      <p className="no-print mt-3">
        <Link className="text-[17px] font-semibold text-accent" to="/procjena/stil">
          {closed ? "Zašto nije u ovoj dobi" : reading ? "Pregledaj odgovore" : answered ? "Nastavi" : "Započni"}
        </Link>
      </p>
    </section>
  );
}

function OverviewList({ lines }: { lines: ReturnType<typeof overviewLines> }) {
  return (
    <ul className="mt-3">
      {lines.map((line) => (
        <li key={line.name} className="border-b border-line py-3 last:border-b-0">
          <p className="text-[13px] text-muted">{line.name}</p>
          <p className={line.done ? "text-[17px] font-semibold text-ink" : "text-[17px] text-muted"}>{line.status}</p>
        </li>
      ))}
    </ul>
  );
}

function Visit({ session }: { session: Session }) {
  return (
    <section className="sheet h-full px-4 py-4">
      <h2 className="text-[17px] font-semibold text-ink">Za razgovor sa stručnjakom</h2>
      <p className="mt-1 text-[15px] leading-[1.45] text-muted">Ove rečenice možete pročitati na pregledu.</p>
      <ol className="mt-3 flex flex-col gap-3">
        {visitSentences(session).map((sentence) => (
          <li key={sentence} className="text-[15px] leading-[1.45] text-ink">
            {sentence}
          </li>
        ))}
      </ol>
    </section>
  );
}

function Line({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-6 border-b border-line py-2.5 last:border-b-0">
      <dt className="text-[17px] text-ink">{label}</dt>
      <dd className="text-[17px] tabular-nums text-muted">{value}</dd>
    </div>
  );
}

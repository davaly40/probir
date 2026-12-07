import { useEffect, useRef, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { SiteHeader } from "../components/SiteHeader";
import { navLinkClass, primaryActionClass, secondaryActionClass } from "../lib/classes";
import { reactionModule } from "../lib/instruments";
import { ageFrom, isParentReport } from "../lib/profile";
import { PlainAndPro } from "../components/PlainAndPro";
import { reactionNotes } from "../lib/reactionCopy";
import { loadSession, saveSession } from "../lib/session";
import type { ReactionResult, ReactionVariant } from "../lib/session";

type Shape = "square" | "circle" | "triangle";
type Phase = "intro" | "ready" | "fixation" | "practice" | "test" | "between" | "done";

type Trial = { shape: Shape };

const PRACTICE_CHILD: Trial[] = [
  { shape: "square" },
  { shape: "square" },
  { shape: "circle" },
  { shape: "square" },
  { shape: "circle" },
  { shape: "square" },
];

const PRACTICE_ADULT: Trial[] = [
  { shape: "square" },
  { shape: "square" },
  { shape: "circle" },
  { shape: "square" },
  { shape: "triangle" },
  { shape: "square" },
  { shape: "circle" },
  { shape: "triangle" },
];

const STIMULUS_MS = 800;
const PRACTICE_MS = 1200;
const GAP_MS = 350;
const FIXATION_MS = 400;

function nowMs() {
  return performance.now();
}

function buildTest(adult: boolean): Trial[] {
  const trials: Trial[] = [
    ...Array.from({ length: 30 }, () => ({ shape: "square" as const })),
    ...Array.from({ length: adult ? 5 : 10 }, () => ({ shape: "circle" as const })),
    ...Array.from({ length: adult ? 5 : 0 }, () => ({ shape: "triangle" as const })),
  ];
  for (let index = trials.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    const current = trials[index];
    const other = trials[swap];
    if (!current || !other) continue;
    trials[index] = other;
    trials[swap] = current;
  }
  if (trials[0]?.shape !== "square") {
    const squareAt = trials.findIndex((trial) => trial.shape === "square");
    if (squareAt > 0) {
      const first = trials[0];
      const square = trials[squareAt];
      if (first && square) {
        trials[0] = square;
        trials[squareAt] = first;
      }
    }
  }
  const stopped = (trial: Trial | undefined) => Boolean(trial && trial.shape !== "square");
  for (let pass = 0; pass < 3; pass += 1) {
    for (let index = 2; index < trials.length; index += 1) {
      if (!stopped(trials[index - 2]) || !stopped(trials[index - 1]) || !stopped(trials[index])) continue;
      let swap = index + 1;
      while (swap < trials.length && trials[swap]?.shape !== "square") swap += 1;
      if (swap >= trials.length) {
        swap = index - 1;
        while (swap > 0 && trials[swap]?.shape !== "square") swap -= 1;
      }
      const current = trials[index];
      const other = trials[swap];
      if (!current || !other || swap === index || swap === 0) continue;
      trials[index] = other;
      trials[swap] = current;
    }
  }
  return trials;
}

function emptyResult(): ReactionResult {
  return {
    trials: 0,
    goTrials: 0,
    nogoTrials: 0,
    hits: 0,
    omissions: 0,
    commissions: 0,
    correctRejects: 0,
    meanRtMs: null,
    finishedAt: "",
  };
}

export function ReactionPage() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [practice, setPractice] = useState(true);
  const [index, setIndex] = useState(0);
  const [shape, setShape] = useState<Shape | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [result, setResult] = useState<ReactionResult>(emptyResult());
  const [total, setTotal] = useState(reactionModule.trials);
  const trials = useRef<Trial[]>(PRACTICE_CHILD);
  const rts = useRef<number[]>([]);
  const responded = useRef(false);
  const started = useRef(0);
  const timer = useRef<number | null>(null);
  const tally = useRef<ReactionResult>(emptyResult());
  const practiceRef = useRef(true);

  useEffect(() => {
    document.title = "GNG: Probir";
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const profile = loadSession().profile;
  if (!profile) {
    return <Navigate to={`/o-vama?dalje=${encodeURIComponent("/procjena/reakcija")}`} replace />;
  }
  if (isParentReport(profile)) {
    return (
      <div className="min-h-screen">
        <div className="no-print">
          <SiteHeader
            nav={
              <>
                <Link className={navLinkClass} to="/rezultat">
                  Sažetak
                </Link>
                <Link className={navLinkClass} to="/">
                  Početna
                </Link>
              </>
            }
          />
        </div>
        <main id="sadrzaj" className="mx-auto w-full max-w-3xl px-5 pb-16 pt-8 md:px-8">
          <h1 className="max-w-[24rem] text-[34px] font-semibold leading-[1.12] tracking-[-0.035em] text-ink">
            Test reakcije nije za ovu dob
          </h1>
          <p className="mt-3 max-w-[36rem] text-[17px] leading-[1.45] text-ink">
            Upitnike za dijete mlađe od deset godina ispunjava roditelj ili skrbnik. Test s kvadratom
            i krugom dijete radi samo, otprilike od desete godine. Znak traje kratko i mjeri djetetov
            dodir, ne vaš.
          </p>
          <Link className={`${primaryActionClass} mt-6 w-full sm:w-auto sm:min-w-56`} to="/rezultat">
            Otvori sažetak
          </Link>
        </main>
      </div>
    );
  }
  const adult = ageFrom(profile) >= 18;
  const variant: ReactionVariant = adult ? "adult" : "child";

  function later(ms: number, fn: () => void) {
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(fn, ms);
  }

  function finish(finalTally: ReactionResult) {
    const mean =
      rts.current.length > 0
        ? Math.round(rts.current.reduce((sum, value) => sum + value, 0) / rts.current.length)
        : null;
    const stored: ReactionResult = {
      ...finalTally,
      meanRtMs: mean,
      finishedAt: new Date().toISOString(),
      variant,
    };
    const session = loadSession();
    session.reaction = stored;
    saveSession(session);
    setResult(stored);
    setShape(null);
    setPhase("done");
  }

  function showTrial(nextIndex: number, list: Trial[], isPractice: boolean) {
    const trial = list[nextIndex];
    if (!trial) {
      setShape(null);
      setFeedback(null);
      if (isPractice) {
        setPhase("ready");
        return;
      }
      finish(tally.current);
      return;
    }
    responded.current = false;
    setIndex(nextIndex);
    setShape(null);
    setFeedback(null);
    setPhase("fixation");
    later(FIXATION_MS, () => presentStimulus(nextIndex, list, trial, isPractice));
  }

  function presentStimulus(nextIndex: number, list: Trial[], trial: Trial, isPractice: boolean) {
    responded.current = false;
    started.current = nowMs();
    setShape(trial.shape);
    setFeedback(null);
    setPhase(isPractice ? "practice" : "test");
    later(isPractice ? PRACTICE_MS : STIMULUS_MS, () =>
      closeTrial(nextIndex, list, trial, null, isPractice),
    );
  }

  function closeTrial(
    trialIndex: number,
    list: Trial[],
    trial: Trial,
    rt: number | null,
    isPractice: boolean,
  ) {
    if (responded.current && rt === null) return;
    responded.current = true;
    if (timer.current) window.clearTimeout(timer.current);

    const next = { ...tally.current, trials: tally.current.trials + 1 };
    let note = "Točno.";
    if (trial.shape === "square") {
      next.goTrials += 1;
      if (rt === null) {
        next.omissions += 1;
        note = "Pogrešno. Kvadrat traži dodir.";
      } else {
        next.hits += 1;
        rts.current.push(rt);
      }
    } else {
      next.nogoTrials += 1;
      if (rt === null) {
        next.correctRejects += 1;
      } else {
        next.commissions += 1;
        note = trial.shape === "triangle" ? "Pogrešno. Trokut se preskače." : "Pogrešno. Krug se preskače.";
      }
    }
    tally.current = next;

    if (isPractice) {
      setShape(null);
      setFeedback(note);
      setPhase("between");
      later(700, () => showTrial(trialIndex + 1, list, true));
      return;
    }

    setShape(null);
    setPhase("between");
    later(GAP_MS, () => showTrial(trialIndex + 1, list, false));
  }

  function respond() {
    if (phase !== "practice" && phase !== "test") return;
    if (responded.current || !shape) return;
    const rt = Math.round(nowMs() - started.current);
    const list = trials.current;
    const trial = list[index];
    if (!trial) return;
    closeTrial(index, list, trial, rt, practiceRef.current);
  }

  function begin(nextPractice: boolean) {
    const list = nextPractice ? (adult ? PRACTICE_ADULT : PRACTICE_CHILD) : buildTest(adult);
    trials.current = list;
    setTotal(list.length);
    practiceRef.current = nextPractice;
    rts.current = [];
    tally.current = emptyResult();
    setPractice(nextPractice);
    setResult(emptyResult());
    showTrial(0, list, nextPractice);
  }

  const active = phase === "practice" || phase === "test" || phase === "fixation";

  return (
    <div className="min-h-screen">
      <div className="no-print">
        <SiteHeader
          nav={
            <>
              <Link className={navLinkClass} to="/rezultat">
                Sažetak
              </Link>
              <Link className={navLinkClass} to="/">
                Početna
              </Link>
            </>
          }
        />
      </div>
      <main id="sadrzaj" className="mx-auto w-full max-w-3xl px-5 pb-16 pt-6 md:px-8">
        <div className="flex items-baseline justify-between gap-4">
          <p className="text-[15px] font-semibold text-ink">{reactionModule.name}</p>
          <p className="text-[15px] tabular-nums text-muted">
            {phase === "intro" || phase === "ready"
              ? `0 / ${reactionModule.trials}`
              : phase === "done"
                ? `${result.trials} / ${result.trials}`
                : `${Math.min(index + 1, total)} / ${total}`}
          </p>
        </div>

        {phase === "intro" ? (
          <>
            <h1 className="mt-8 max-w-[24rem] text-[34px] font-semibold leading-[1.12] tracking-[-0.035em] text-ink">
              {adult ? "Dodirnite samo kvadrat. Krug i trokut preskočite." : "Kvadrat dodirnite. Krug preskočite."}
            </h1>
            <p className="mt-3 max-w-[36rem] text-[17px] leading-[1.45] text-ink">
              {adult
                ? "Na zaslonu se pojavljuje jedan znak. Dodirnite samo kvadrat, čim ga vidite. Krug i trokut ne dodirujte."
                : "Na zaslonu se pojavljuje jedan znak. Kvadrat dodirnite čim ga vidite. Krug ne dodirujte, ruka ostaje mirna."}
            </p>
            <p className="mt-3 max-w-[36rem] text-[17px] leading-[1.45] text-muted">
              Prije svakog znaka na sredini stoji križić. Gledajte u njega, pa odgovorite čim se znak pojavi.
            </p>
            <p className="mt-3 max-w-[36rem] text-[17px] leading-[1.45] text-muted">
              {adult
                ? "Prvo ide vježba od 8 pokušaja, da oba znaka koja se preskaču dođu na red. Zatim slijedi test od 40 pokušaja, bez te poruke. Vježba se ne sprema."
                : "Prvo ide vježba od 6 pokušaja. Nakon svakog stoji kratka poruka je li odgovor točan. Zatim slijedi test od 40 pokušaja, bez te poruke. Vježba se ne sprema."}
            </p>
            <div className="sheet mt-6 flex flex-wrap gap-8 px-5 py-5">
              <figure className="flex shrink-0 flex-col items-center">
                <ShapeMark shape="square" adult={adult} />
                <figcaption className="mt-2 text-[13px] text-muted">Kvadrat: dodir</figcaption>
              </figure>
              <figure className="flex shrink-0 flex-col items-center">
                <ShapeMark shape="circle" adult={adult} />
                <figcaption className="mt-2 text-[13px] text-muted">Krug: ništa</figcaption>
              </figure>
              {adult ? (
                <figure className="flex shrink-0 flex-col items-center">
                  <ShapeMark shape="triangle" adult={adult} />
                  <figcaption className="mt-2 text-[13px] text-muted">Trokut: ništa</figcaption>
                </figure>
              ) : null}
            </div>
            <button type="button" className={`${primaryActionClass} mt-6 w-full sm:w-auto sm:min-w-56`} onClick={() => begin(true)}>
              Započni vježbu
            </button>
          </>
        ) : phase === "ready" ? (
          <>
            <h1 className="mt-8 text-[34px] font-semibold tracking-[-0.035em] text-ink">Vježba je gotova</h1>
            <p className="mt-3 max-w-[36rem] text-[17px] leading-[1.45] text-muted">
              {adult
                ? "Slijedi 40 pokušaja, bez povratne informacije. Kvadrat i dalje traži dodir. Krug i trokut se preskaču."
                : "Slijedi 40 pokušaja, bez povratne informacije. Kvadrat i dalje traži dodir, krug se preskače."}
            </p>
            <button type="button" className={`${primaryActionClass} mt-6 w-full sm:w-auto sm:min-w-56`} onClick={() => begin(false)}>
              Započni test
            </button>
          </>
        ) : phase === "done" ? (
          <>
            <h1 className="mt-8 text-[34px] font-semibold tracking-[-0.035em] text-ink">Test je završen</h1>
            <dl className="sheet mt-6 px-4">
              <ResultRow label="Pogoci" value={`${result.hits} / ${result.goTrials}`} />
              <ResultRow label="Propušteni dodiri" value={String(result.omissions)} />
              <ResultRow label="Dodiri kad je trebalo stati" value={`${result.commissions} / ${result.nogoTrials}`} />
              <ResultRow label="Točno propušteni znakovi" value={`${result.correctRejects} / ${result.nogoTrials}`} />
              <ResultRow
                label="Srednje vrijeme"
                value={result.meanRtMs === null ? "nema pogodaka" : `${result.meanRtMs} ms`}
              />
            </dl>
            <div className="mt-4 max-w-[36rem]">
              {reactionNotes(result).map((note) => (
                <div key={note.title} className="mt-4">
                  <p className="text-[13px] font-semibold uppercase tracking-[0.04em] text-muted">{note.title}</p>
                  <PlainAndPro lay={note.lay} pro={note.pro} />
                </div>
              ))}
              <p className="mt-4 text-[13px] leading-[1.45] text-muted">
                Brojke opisuju ovaj prolaz. Nisu dijagnoza.
              </p>
            </div>
            <div className="no-print mt-6 flex flex-col gap-3 sm:max-w-sm">
              <Link className={primaryActionClass} to="/rezultat">
                Otvori sažetak
              </Link>
              <button type="button" className={secondaryActionClass} onClick={() => begin(false)}>
                Ponovi test
              </button>
            </div>
          </>
        ) : (
          <button
            type="button"
            onPointerDown={(event) => {
              event.preventDefault();
              respond();
            }}
            className="sheet mt-6 flex min-h-[52vh] w-full touch-none flex-col items-center justify-center text-center"
          >
            <span className="sr-only">
              {phase === "fixation" ? "Križić, gledajte u sredinu" : shapeLabel(shape)}
            </span>
            {phase === "fixation" ? <Fixation /> : null}
            {shape ? <ShapeMark shape={shape} adult={adult} large /> : null}
            {feedback ? <span className="max-w-[16rem] text-[17px] text-ink">{feedback}</span> : null}
            {active ? (
              <span className="mt-8 text-[13px] font-semibold uppercase tracking-[0.04em] text-muted">
                {practice ? "Vježba" : "Test"}
              </span>
            ) : null}
          </button>
        )}
      </main>
    </div>
  );
}

function Fixation() {
  return (
    <span className="relative size-8" aria-hidden="true">
      <span className="absolute top-1/2 left-0 h-[3px] w-full -translate-y-1/2 rounded-full bg-ink" />
      <span className="absolute top-0 left-1/2 h-full w-[3px] -translate-x-1/2 rounded-full bg-ink" />
    </span>
  );
}

function shapeLabel(shape: Shape | null) {
  if (shape === "square") return "Kvadrat, dodirnite";
  if (shape === "circle") return "Krug, preskočite";
  if (shape === "triangle") return "Trokut, preskočite";
  return "Pauza";
}

function ShapeMark({ shape, adult, large = false }: { shape: Shape; adult: boolean; large?: boolean }) {
  const size = large ? "size-28 shrink-0" : "size-16 shrink-0";
  if (shape === "square") {
    return <span className={`${size} rounded-[10px] bg-accent`} aria-hidden="true" />;
  }
  if (shape === "circle") {
    return adult ? (
      <span className={`${size} rounded-full bg-accent`} aria-hidden="true" />
    ) : (
      <span className={`${size} rounded-full border-[3px] border-accent`} aria-hidden="true" />
    );
  }
  return (
    <svg viewBox="0 0 100 90" className={size} aria-hidden="true">
      <polygon points="50,4 97,86 3,86" fill="#007aff" />
    </svg>
  );
}

function ResultRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-6 border-b border-line py-3 last:border-b-0">
      <dt className="text-[17px] text-ink">{label}</dt>
      <dd className="text-[17px] tabular-nums text-muted">{value}</dd>
    </div>
  );
}

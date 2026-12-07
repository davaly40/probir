import { useEffect, useRef, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { SiteHeader } from "../components/SiteHeader";
import { navLinkClass, primaryActionClass, secondaryActionClass } from "../lib/classes";
import { reactionModule } from "../lib/instruments";
import { loadSession, saveSession } from "../lib/session";
import type { ReactionResult } from "../lib/session";

type Kind = "go" | "nogo";
type Phase = "intro" | "ready" | "practice" | "test" | "between" | "done";

type Trial = { kind: Kind };

const PRACTICE: Trial[] = [
  { kind: "go" },
  { kind: "go" },
  { kind: "nogo" },
  { kind: "go" },
  { kind: "nogo" },
  { kind: "go" },
];

const STIMULUS_MS = 800;
const PRACTICE_MS = 1200;
const GAP_MS = 350;

function nowMs() {
  return performance.now();
}

function buildTest(): Trial[] {
  const trials: Trial[] = [
    ...Array.from({ length: 30 }, () => ({ kind: "go" as const })),
    ...Array.from({ length: 10 }, () => ({ kind: "nogo" as const })),
  ];
  for (let index = trials.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    const current = trials[index];
    const other = trials[swap];
    if (!current || !other) continue;
    trials[index] = other;
    trials[swap] = current;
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
  const [kind, setKind] = useState<Kind | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [result, setResult] = useState<ReactionResult>(emptyResult());
  const [total, setTotal] = useState(reactionModule.trials);
  const trials = useRef<Trial[]>(PRACTICE);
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

  if (!loadSession().profile) {
    return <Navigate to={`/o-vama?dalje=${encodeURIComponent("/procjena/reakcija")}`} replace />;
  }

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
    };
    const session = loadSession();
    session.reaction = stored;
    saveSession(session);
    setResult(stored);
    setKind(null);
    setPhase("done");
  }

  function showTrial(nextIndex: number, list: Trial[], isPractice: boolean) {
    const trial = list[nextIndex];
    if (!trial) {
      setKind(null);
      setFeedback(null);
      if (isPractice) {
        setPhase("ready");
        return;
      }
      finish(tally.current);
      return;
    }
    responded.current = false;
    started.current = nowMs();
    setIndex(nextIndex);
    setKind(trial.kind);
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
    if (trial.kind === "go") {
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
        note = "Pogrešno. Krug se preskače.";
      }
    }
    tally.current = next;

    if (isPractice) {
      setKind(null);
      setFeedback(note);
      setPhase("between");
      later(700, () => showTrial(trialIndex + 1, list, true));
      return;
    }

    setKind(null);
    setPhase("between");
    later(GAP_MS, () => showTrial(trialIndex + 1, list, false));
  }

  function respond() {
    if (phase !== "practice" && phase !== "test") return;
    if (responded.current || !kind) return;
    const rt = Math.round(nowMs() - started.current);
    const list = trials.current;
    const trial = list[index];
    if (!trial) return;
    closeTrial(index, list, trial, rt, practiceRef.current);
  }

  function begin(nextPractice: boolean) {
    const list = nextPractice ? PRACTICE : buildTest();
    trials.current = list;
    setTotal(list.length);
    practiceRef.current = nextPractice;
    rts.current = [];
    tally.current = emptyResult();
    setPractice(nextPractice);
    setResult(emptyResult());
    showTrial(0, list, nextPractice);
  }

  const active = phase === "practice" || phase === "test";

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
              Kvadrat dodirnite. Krug preskočite.
            </h1>
            <p className="mt-3 max-w-[36rem] text-[17px] leading-[1.45] text-muted">
              Prvo ide kratka vježba. Zatim slijedi {reactionModule.trials} pokušaja. Na primjer:
              pojavi se kvadrat, dodirnete. Pojavi se krug, ruka ostane mirna.
            </p>
            <div className="sheet mt-6 flex gap-8 px-5 py-5">
              <figure>
                <div className="size-16 rounded-[8px] bg-accent" />
                <figcaption className="mt-2 text-[13px] text-muted">Kvadrat: dodir</figcaption>
              </figure>
              <figure>
                <div className="size-16 rounded-full border-[3px] border-accent" />
                <figcaption className="mt-2 text-[13px] text-muted">Krug: ništa</figcaption>
              </figure>
            </div>
            <button type="button" className={`${primaryActionClass} mt-6 w-full sm:w-auto sm:min-w-56`} onClick={() => begin(true)}>
              Započni vježbu
            </button>
          </>
        ) : phase === "ready" ? (
          <>
            <h1 className="mt-8 text-[34px] font-semibold tracking-[-0.035em] text-ink">
              Vježba je gotova
            </h1>
            <p className="mt-3 max-w-[36rem] text-[17px] leading-[1.45] text-muted">
              Slijedi {reactionModule.trials} pokušaja, bez povratne informacije. Kvadrat i dalje
              traži dodir, krug se preskače.
            </p>
            <button type="button" className={`${primaryActionClass} mt-6 w-full sm:w-auto sm:min-w-56`} onClick={() => begin(false)}>
              Započni test
            </button>
          </>
        ) : phase === "done" ? (
          <>
            <h1 className="mt-8 text-[34px] font-semibold tracking-[-0.035em] text-ink">
              Test je završen
            </h1>
            <dl className="sheet mt-6 px-4">
              <ResultRow label="Pogoci" value={`${result.hits} / ${result.goTrials}`} />
              <ResultRow label="Propušteni kvadrati" value={String(result.omissions)} />
              <ResultRow label="Dodiri na krug" value={`${result.commissions} / ${result.nogoTrials}`} />
              <ResultRow
                label="Srednje vrijeme"
                value={result.meanRtMs === null ? "nema pogodaka" : `${result.meanRtMs} ms`}
              />
            </dl>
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
              {kind === "go" ? "Kvadrat, dodirnite" : kind === "nogo" ? "Krug, preskočite" : "Pauza"}
            </span>
            {kind === "go" ? <span className="size-28 rounded-[12px] bg-accent" aria-hidden="true" /> : null}
            {kind === "nogo" ? (
              <span className="size-28 rounded-full border-[3px] border-accent" aria-hidden="true" />
            ) : null}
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

function ResultRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-6 border-b border-line py-3 last:border-b-0">
      <dt className="text-[17px] text-ink">{label}</dt>
      <dd className="text-[17px] tabular-nums text-muted">{value}</dd>
    </div>
  );
}

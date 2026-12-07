import { useEffect, useId, useRef, useState } from "react";
import type { RefObject } from "react";
import { Link, useParams } from "react-router-dom";
import { SiteHeader } from "../components/SiteHeader";
import { primaryActionClass, textLinkClass } from "../lib/classes";
import { getQuestionnaire, moduleOrder } from "../lib/instruments";
import type { Questionnaire } from "../lib/instruments";
import { scoreQuestionnaire } from "../lib/scoring";
import { loadSession, saveSession } from "../lib/session";

function pad(value: number) {
  return String(value).padStart(2, "0");
}

export function AssessmentPage() {
  const { slug } = useParams();
  const questionnaire = getQuestionnaire(slug);

  useEffect(() => {
    document.title = questionnaire
      ? `${questionnaire.code}: Probir`
      : "Nepoznat instrument: Probir";
  }, [questionnaire]);

  if (!questionnaire) {
    return (
      <div className="min-h-screen">
        <SiteHeader
          nav={
            <Link className={textLinkClass} to="/">
              Na popis
            </Link>
          }
        />
        <main id="sadrzaj" className="mx-auto w-full max-w-3xl px-6 py-20 md:px-8">
          <h1 className="text-[2rem] font-medium tracking-[-0.03em] text-ink">
            Instrument nije u popisu
          </h1>
          <p className="mt-6 max-w-[36rem] text-[16px] leading-[1.65] text-ink">
            Vratite se na popis i odaberite jedan od modula.
          </p>
          <Link className={`${primaryActionClass} mt-10`} to="/">
            Natrag na popis
          </Link>
        </main>
      </div>
    );
  }

  return <QuestionnaireRun key={questionnaire.slug} questionnaire={questionnaire} />;
}

function QuestionnaireRun({ questionnaire }: { questionnaire: Questionnaire }) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const headingId = useId();
  const previousStep = useRef<number | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>(() => {
    return loadSession().answers[questionnaire.slug] ?? {};
  });
  const [step, setStep] = useState(() => {
    const stored = loadSession().answers[questionnaire.slug] ?? {};
    const firstOpen = questionnaire.items.findIndex((entry) => !stored[entry.id]);
    return firstOpen === -1 ? questionnaire.items.length : firstOpen;
  });

  const total = questionnaire.items.length;
  const done = step >= total;
  const item = questionnaire.items[step];
  const selectedKey = item ? answers[item.id] : undefined;
  const selectedIndex = questionnaire.scale.findIndex(
    (option) => option.key === selectedKey,
  );
  const progress = done ? 100 : Math.round(((step + 1) / total) * 100);

  useEffect(() => {
    if (previousStep.current === null) {
      previousStep.current = step;
      return;
    }
    if (previousStep.current === step) return;
    previousStep.current = step;
    headingRef.current?.focus();
  }, [step]);

  function persist(next: Record<string, string>) {
    const session = loadSession();
    session.answers[questionnaire.slug] = next;
    saveSession(session);
  }

  function select(index: number) {
    const option = questionnaire.scale[index];
    const current = questionnaire.items[step];
    if (!option || !current) return;
    const next = { ...answers, [current.id]: option.key };
    setAnswers(next);
    persist(next);
    optionRefs.current[index]?.focus();
  }

  function goNext() {
    const current = questionnaire.items[step];
    if (!current || !answers[current.id]) return;
    setStep((value) => Math.min(total, value + 1));
  }

  function goPrev() {
    setStep((value) => Math.max(0, value - 1));
  }

  useEffect(() => {
    if (done) return;

    function onKey(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target;
      if (!(target instanceof HTMLElement)) return;
      if (target.closest("a")) return;
      const inRadio = target.getAttribute("role") === "radio";
      if (target.closest("button") && !inRadio) return;

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setStep((value) => Math.max(0, value - 1));
        return;
      }
      if (event.key === "Enter" || event.key === "ArrowRight") {
        event.preventDefault();
        const current = questionnaire.items[step];
        if (!current || !answers[current.id]) return;
        setStep((value) => Math.min(total, value + 1));
        return;
      }
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        const direction = event.key === "ArrowDown" ? 1 : -1;
        const count = questionnaire.scale.length;
        const next =
          selectedIndex < 0
            ? direction === 1
              ? 0
              : count - 1
            : (selectedIndex + direction + count) % count;
        select(next);
        return;
      }
      if (/^[1-9]$/.test(event.key)) {
        const picked = Number(event.key) - 1;
        if (picked >= 0 && picked < questionnaire.scale.length) {
          event.preventDefault();
          select(picked);
        }
      }
    }

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });

  const score = scoreQuestionnaire(questionnaire, answers);
  const nextSlug = moduleOrder[moduleOrder.indexOf(questionnaire.slug) + 1];

  return (
    <div className="min-h-screen">
      <div
        className="no-print fixed inset-x-0 top-0 z-20 h-[2px] bg-line"
        role="progressbar"
        aria-label="Napredak kroz modul"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
        aria-valuetext={done ? "Završeno" : `${Math.min(step + 1, total)} od ${total}`}
      >
        <div className="h-full bg-accent" style={{ width: `${progress}%` }} />
      </div>

      <div className="no-print">
        <SiteHeader
          nav={
            <>
              <Link className={textLinkClass} to="/rezultat">
                Sažetak
              </Link>
              <Link className={textLinkClass} to="/">
                Na popis
              </Link>
            </>
          }
        />
      </div>

      <main
        id="sadrzaj"
        className="mx-auto w-full max-w-3xl px-6 pb-24 pt-12 md:px-8 md:pt-16"
      >
        <div className="flex items-baseline justify-between gap-6 border-b border-line pb-4">
          <p className="font-mono text-[13px] text-ink">{questionnaire.code}</p>
          <p className="font-mono text-[13px] text-muted">
            {pad(done ? total : step + 1)}
            <span> / </span>
            {pad(total)}
          </p>
        </div>
        <p className="mt-3 text-[14px] text-muted">{questionnaire.name}</p>

        {done ? (
          <Complete
            headingRef={headingRef}
            name={questionnaire.name}
            points={score.points}
            max={score.max}
            nextSlug={nextSlug}
            onReview={() => setStep(0)}
          />
        ) : item ? (
          <>
            <p className="mt-10 font-mono text-[12px] uppercase tracking-[0.06em] text-muted">
              {item.domain}
            </p>
            <h1
              id={headingId}
              ref={headingRef}
              tabIndex={-1}
              className="shell-heading mt-3 max-w-[40rem] text-[1.65rem] font-medium leading-[1.3] tracking-[-0.022em] text-ink md:text-[2rem]"
            >
              {item.text}
            </h1>
            <div
              role="radiogroup"
              aria-labelledby={headingId}
              className="mt-10 border-t border-line"
            >
              {questionnaire.scale.map((option, index) => {
                const selected = option.key === selectedKey;
                const tabIndex =
                  selectedIndex < 0 ? (index === 0 ? 0 : -1) : selected ? 0 : -1;
                return (
                  <button
                    key={option.key}
                    ref={(node) => {
                      optionRefs.current[index] = node;
                    }}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    tabIndex={tabIndex}
                    onClick={() => select(index)}
                    className={`flex min-h-14 w-full items-center gap-4 border-b border-line py-3 text-left ${
                      selected ? "text-accent" : "text-ink"
                    }`}
                  >
                    <span className="w-8 shrink-0 font-mono text-[13px]">
                      {index + 1}
                    </span>
                    <span className="flex-1 text-[16px] leading-snug">{option.label}</span>
                    <span
                      aria-hidden="true"
                      className={`size-2.5 shrink-0 border ${
                        selected ? "border-accent bg-accent" : "border-ink bg-transparent"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </>
        ) : null}

        {!done ? (
          <div className="no-print sticky bottom-0 z-10 mt-10 flex items-center justify-between gap-4 border-t border-line bg-paper py-4">
            <button
              type="button"
              onClick={goPrev}
              disabled={step === 0}
              className="text-left text-[14px] text-ink disabled:cursor-not-allowed disabled:text-muted"
            >
              Natrag
            </button>
            <p className="hidden flex-1 text-center font-mono text-[12px] text-muted sm:block">
              {`1-${questionnaire.scale.length} odabir, strelice, Enter dalje`}
            </p>
            <button
              type="button"
              onClick={goNext}
              disabled={!selectedKey}
              className={primaryActionClass}
            >
              {step === total - 1 ? "Završi" : "Dalje"}
            </button>
          </div>
        ) : null}
      </main>
    </div>
  );
}

function Complete({
  headingRef,
  name,
  points,
  max,
  nextSlug,
  onReview,
}: {
  headingRef: RefObject<HTMLHeadingElement | null>;
  name: string;
  points: number;
  max: number;
  nextSlug: string | undefined;
  onReview: () => void;
}) {
  return (
    <>
      <h1
        ref={headingRef}
        tabIndex={-1}
        className="shell-heading mt-12 text-[1.75rem] font-medium tracking-[-0.03em] text-ink md:text-[2rem]"
      >
        Modul je ispunjen
      </h1>
      <p className="mt-6 font-mono text-[14px] text-ink">
        Zbroj {points} / {max}
      </p>
      <p className="mt-4 max-w-[38rem] text-[16px] leading-[1.65] text-ink">
        Odgovori za modul {name} su spremljeni. Viši zbroj znači da su opisani
        obrasci češći. Tumačenje stoji u sažetku.
      </p>
      <div className="no-print mt-10 flex flex-wrap gap-6">
        <Link className={primaryActionClass} to="/rezultat">
          Otvori sažetak
        </Link>
        <button type="button" className={`${textLinkClass} self-center`} onClick={onReview}>
          Pregledaj odgovore
        </button>
        {nextSlug ? (
          <Link className={`${textLinkClass} self-center`} to={`/procjena/${nextSlug}`}>
            Sljedeći modul
          </Link>
        ) : null}
      </div>
    </>
  );
}

import { useEffect, useId, useRef, useState } from "react";
import type { RefObject } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { Check } from "../components/Icons";
import { SiteHeader } from "../components/SiteHeader";
import { primaryActionClass, secondaryActionClass, textLinkClass } from "../lib/classes";
import { closedCopy } from "../lib/access";
import { getQuestionnaire, isMoodSlug, moduleOrder, moodOrder } from "../lib/instruments";
import type { Questionnaire } from "../lib/instruments";
import { exampleFor, guideFor } from "../lib/examples";
import { parentLifetimeLabel, parentText } from "../lib/parentVoice";
import { isParentReport } from "../lib/profile";
import type { Profile } from "../lib/session";
import { PlainAndPro } from "../components/PlainAndPro";
import { parameterLabel } from "../lib/parameters";
import { styleReading } from "../lib/style";
import { optionFor, affectBandLabel, affectProReading, affectReading, bandFor, bandLabel, layReading, proReading, scoreQuestionnaire } from "../lib/scoring";
import { loadSession, saveSession } from "../lib/session";

export function AssessmentPage() {
  const { slug } = useParams();
  const questionnaire = getQuestionnaire(slug);

  useEffect(() => {
    document.title = questionnaire
      ? `${questionnaire.name}: Probir`
      : "Nepoznat dio: Probir";
  }, [questionnaire]);

  if (!questionnaire) {
    return (
      <div className="min-h-screen">
        <SiteHeader links={[{ label: "Početna", to: "/" }]} />
        <main id="sadrzaj" className="mx-auto w-full max-w-3xl px-5 py-16 md:px-8">
          <h1 className="text-[34px] font-semibold tracking-[-0.03em] text-ink">
            Ovaj dio nije na popisu
          </h1>
          <p className="mt-3 max-w-[36rem] text-[17px] leading-snug text-muted">
            Vratite se na početnu i odaberite jedan od dijelova.
          </p>
          <Link className={`${primaryActionClass} mt-8 w-full sm:w-auto`} to="/">
            Natrag na početnu
          </Link>
        </main>
      </div>
    );
  }

  const profile = loadSession().profile;
  if (!profile) {
    return (
      <Navigate to={`/o-vama?dalje=${encodeURIComponent(`/procjena/${questionnaire.slug}`)}`} replace />
    );
  }

  const closed = closedCopy(questionnaire.slug, profile);
  if (closed) {
    return (
      <div className="flex min-h-screen flex-col">
        <SiteHeader
          links={[
            { label: "Sažetak", to: "/rezultat" },
            { label: "Početna", to: "/" },
          ]}
        />
        <main id="sadrzaj" className="mx-auto w-full max-w-3xl flex-1 px-5 py-8 md:px-8">
          <h1 className="max-w-[24rem] text-[34px] font-semibold leading-[1.12] tracking-[-0.035em] text-ink">
            {questionnaire.name} nije za ovu dob
          </h1>
          <p className="mt-3 max-w-[36rem] text-[17px] leading-[1.45] text-ink">{closed}</p>
          <Link className={`${primaryActionClass} mt-6 w-full sm:w-auto sm:min-w-56`} to="/rezultat">
            Otvori sažetak
          </Link>
        </main>
      </div>
    );
  }

  return <QuestionnaireRun key={questionnaire.slug} questionnaire={questionnaire} profile={profile} />;
}

function QuestionnaireRun({
  questionnaire,
  profile,
}: {
  questionnaire: Questionnaire;
  profile: Profile;
}) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const advanceTimer = useRef<number | null>(null);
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
  const [showIntro, setShowIntro] = useState(() => {
    const stored = loadSession().answers[questionnaire.slug] ?? {};
    return Object.keys(stored).length === 0;
  });
  const [closed, setClosed] = useState(() => {
    if (new URLSearchParams(window.location.search).get("pregled") === "1") return false;
    const stored = loadSession().answers[questionnaire.slug] ?? {};
    return questionnaire.items.every((entry) => stored[entry.id]);
  });
  const [fromReview, setFromReview] = useState(false);

  const total = questionnaire.items.length;
  const done = step >= total;
  const item = questionnaire.items[step];
  const selectedKey = item ? answers[item.id] : undefined;
  const selectedIndex = questionnaire.scale.findIndex((option) => option.key === selectedKey);
  const progress = showIntro ? 0 : done ? 100 : Math.round(((step + 1) / total) * 100);

  useEffect(() => {
    return () => {
      if (advanceTimer.current) window.clearTimeout(advanceTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!done || closed) return;
    headingRef.current?.focus();
  }, [done, closed]);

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

  function queueAdvance(fromStep: number) {
    if (advanceTimer.current) window.clearTimeout(advanceTimer.current);
    advanceTimer.current = window.setTimeout(() => {
      setStep((current) => (current === fromStep ? Math.min(total, current + 1) : current));
    }, 260);
  }

  function select(index: number, advance: boolean) {
    const option = questionnaire.scale[index];
    const current = questionnaire.items[step];
    if (!option || !current) return;
    const next = { ...answers, [current.id]: option.key };
    setAnswers(next);
    persist(next);
    if (advance && fromReview) {
      setFromReview(false);
      setStep(total);
      return;
    }
    if (advance) {
      queueAdvance(step);
      return;
    }
    optionRefs.current[index]?.focus();
  }

  function backToReview() {
    if (advanceTimer.current) window.clearTimeout(advanceTimer.current);
    setFromReview(false);
    setStep(total);
  }

  function goNext() {
    if (fromReview) {
      const current = questionnaire.items[step];
      if (!current || !answers[current.id]) return;
      backToReview();
      return;
    }
    if (advanceTimer.current) window.clearTimeout(advanceTimer.current);
    const current = questionnaire.items[step];
    if (!current || !answers[current.id]) return;
    setStep((value) => Math.min(total, value + 1));
  }

  function goPrev() {
    if (fromReview) {
      backToReview();
      return;
    }
    if (advanceTimer.current) window.clearTimeout(advanceTimer.current);
    if (step === 0) {
      setShowIntro(true);
      return;
    }
    setStep((value) => Math.max(0, value - 1));
  }

  useEffect(() => {
    if (done || showIntro) return;

    function onKey(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target;
      if (!(target instanceof HTMLElement)) return;
      if (target.closest("a")) return;
      const inRadio = target.getAttribute("role") === "radio";
      if (target.closest("button") && !inRadio) return;

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        if (fromReview) {
          setFromReview(false);
          setStep(total);
          return;
        }
        if (advanceTimer.current) window.clearTimeout(advanceTimer.current);
        if (step === 0) {
          setShowIntro(true);
          return;
        }
        setStep((value) => Math.max(0, value - 1));
        return;
      }
      if (event.key === "Enter" || event.key === "ArrowRight") {
        event.preventDefault();
        if (fromReview) {
          const current = questionnaire.items[step];
          if (!current || !answers[current.id]) return;
          setFromReview(false);
          setStep(total);
          return;
        }
        if (advanceTimer.current) window.clearTimeout(advanceTimer.current);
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
        select(next, false);
        return;
      }
      if (/^[1-9]$/.test(event.key)) {
        const picked = Number(event.key) - 1;
        if (picked >= 0 && picked < questionnaire.scale.length) {
          event.preventDefault();
          select(picked, true);
        }
      }
    }

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });

  const score = scoreQuestionnaire(questionnaire, answers);
  const parent = isParentReport(profile);
  const moodIndex = moodOrder.indexOf(questionnaire.slug);
  const coreIndex = moduleOrder.indexOf(questionnaire.slug);
  const following = moodIndex >= 0 ? moodOrder[moodIndex + 1] : coreIndex >= 0 ? moduleOrder[coreIndex + 1] : undefined;
  const nextSlug = following === "reakcija" && parent ? undefined : following;

  return (
    <div className="min-h-screen">
      <SiteHeader
        links={[
          { label: "Sažetak", to: "/rezultat" },
          { label: "Početna", to: "/" },
        ]}
      />

      <main id="sadrzaj" className="mx-auto w-full max-w-3xl px-5 pb-32 pt-6 md:px-8">
        <div className="flex items-baseline justify-between gap-4">
          <p className="text-[15px] font-semibold text-ink">{questionnaire.name}</p>
          <p className="text-[15px] tabular-nums text-muted">
            {showIntro ? "Uvod" : done && !closed ? "Pregled" : `${done ? total : step + 1} od ${total}`}
          </p>
        </div>
        <div
          className="mt-3 h-1 overflow-hidden rounded-full bg-fill"
          role="progressbar"
          aria-label="Napredak kroz dio"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
          aria-valuetext={done ? "Završeno" : `${Math.min(step + 1, total)} od ${total}`}
        >
          <div
            className="h-full rounded-full bg-accent transition-[width] duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        {showIntro ? (
          <Intro
            name={questionnaire.name}
            minutes={questionnaire.minutes}
            count={total}
            guide={guideFor(questionnaire.slug, profile)}
            onStart={() => setShowIntro(false)}
          />
        ) : done && !closed ? (
          <Review
            headingRef={headingRef}
            questionnaire={questionnaire}
            answers={answers}
            onEdit={(index) => {
              setFromReview(true);
              setStep(index);
            }}
            onClose={() => setClosed(true)}
            parent={parent}
          />
        ) : done ? (
          <Complete
            headingRef={headingRef}
            name={questionnaire.name}
            points={score.points}
            max={score.max}
            nextSlug={nextSlug}
            onReview={() => setClosed(false)}
            parent={parent}
            slug={questionnaire.slug}
            answers={answers}
            questionnaire={questionnaire}
          />
        ) : item ? (
          <div key={item.id} className="question-in">
            <p className="mt-8 text-[13px] font-semibold uppercase tracking-[0.04em] text-accent">
              {item.domain}
            </p>
            <h1
              id={headingId}
              ref={headingRef}
              tabIndex={-1}
              className="shell-heading mt-2 text-[28px] font-semibold leading-[1.2] tracking-[-0.03em] text-ink"
            >
              {parent ? parentText(item.id) : item.text}
            </h1>
            <p className="mt-3 text-[15px] leading-[1.45] text-muted">
              {questionnaire.slug === "tijek"
                ? parent
                  ? "Odgovarate o djetetu. Odaberite razdoblje, ne koliko često se to događa."
                  : "Odaberite razdoblje u kojem je rečenica točna. Ne pita se koliko često."
                : questionnaire.slug === "san"
                  ? "Zadnja dva tjedna. Odaberite koliko je to bilo prisutno."
                  : questionnaire.slug === "trauma"
                    ? "Zadnji mjesec. Ako vas rečenica ne opisuje, odaberite da nije bilo tako."
                    : questionnaire.slug === "stil"
                      ? "Odgovorite kako je većinom, ne kako biste htjeli biti."
                      : isMoodSlug(questionnaire.slug)
                        ? "Zadnja dva tjedna. Odaberite koliko je to bilo prisutno."
                  : parent
                    ? "Odgovarate o djetetu, ne o sebi. Sljedeće pitanje dolazi samo."
                    : "Dodirnite odgovor koji vam je najbliži. Sljedeće pitanje dolazi samo."}
            </p>
            {item.ask ? (
              <p className="mt-3 max-w-[36rem] text-[15px] leading-[1.45] text-ink">Ovo pita: {item.ask}</p>
            ) : null}
            {exampleFor(item.id, profile) ? (
              <p className="mt-3 max-w-[36rem] text-[13px] leading-[1.45] text-muted">
                Primjer. {exampleFor(item.id, profile)}
              </p>
            ) : null}
            <div role="radiogroup" aria-labelledby={headingId} className="mt-6 flex flex-col gap-2">
              {questionnaire.scale.map((option, index) => {
                const selected = option.key === selectedKey;
                const tabIndex = selectedIndex < 0 ? (index === 0 ? 0 : -1) : selected ? 0 : -1;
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
                    onClick={() => select(index, true)}
                    className={`control flex min-h-14 w-full items-center gap-3 px-6 text-left transition-[transform,background-color,color] duration-150 active:scale-[0.99] ${
                      selected ? "bg-accent text-white" : "bg-paper text-ink shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
                    }`}
                  >
                    <span
                      className={`flex size-7 shrink-0 items-center justify-center rounded-full text-[13px] font-semibold tabular-nums ${
                        selected ? "bg-white/20 text-white" : "bg-canvas text-muted"
                      }`}
                    >
                      {index + 1}
                    </span>
                    <span className="flex-1 text-[17px] leading-snug">
                      {(parent && parentLifetimeLabel(option.key)) || option.label}
                    </span>
                    {selected ? <Check /> : <span className="size-[18px] shrink-0" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}
      </main>

      {!done && !showIntro ? (
        <div className="no-print fixed inset-x-0 bottom-0 z-20 border-t border-black/5 bg-canvas px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <div className="mx-auto flex w-full max-w-3xl gap-3">
            <button type="button" onClick={goPrev} className={secondaryActionClass}>
              {fromReview ? "Pregled" : "Natrag"}
            </button>
            <button
              type="button"
              onClick={goNext}
              disabled={!selectedKey}
              className={`${primaryActionClass} flex-1`}
            >
              {fromReview ? "Spremi" : step === total - 1 ? "Završi" : "Dalje"}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function Intro({
  name,
  minutes,
  count,
  guide,
  onStart,
}: {
  name: string;
  minutes: number;
  count: number;
  guide: { lead: string; scale: string } | undefined;
  onStart: () => void;
}) {
  return (
    <div className="question-in mt-8">
      <p className="text-[13px] font-semibold uppercase tracking-[0.04em] text-accent">Prije pitanja</p>
      <h1 className="mt-2 text-[32px] font-semibold leading-[1.15] tracking-[-0.03em] text-ink">{name}</h1>
      <p className="mt-4 text-[17px] leading-[1.5] text-ink">
        {guide?.lead} Traje oko {minutes} minuta, {count} pitanja. Ispod svakog pitanja stoji primjer iz
        svakodnevice.
      </p>
      <div className="sheet mt-5 px-4 py-4">
        <p className="text-[15px] font-semibold text-ink">Kako odgovoriti</p>
        <p className="mt-1 text-[15px] leading-[1.45] text-muted">{guide?.scale}</p>
      </div>
      <button type="button" className={`${primaryActionClass} mt-6 w-full sm:w-auto sm:min-w-56`} onClick={onStart}>
        Kreni s pitanjima
      </button>
    </div>
  );
}

function Review({
  headingRef,
  questionnaire,
  answers,
  onEdit,
  onClose,
  parent,
}: {
  headingRef: RefObject<HTMLHeadingElement | null>;
  questionnaire: Questionnaire;
  answers: Record<string, string>;
  onEdit: (index: number) => void;
  onClose: () => void;
  parent: boolean;
}) {
  return (
    <div className="question-in mt-8">
      <h1
        ref={headingRef}
        tabIndex={-1}
        className="shell-heading text-[34px] font-semibold tracking-[-0.03em] text-ink"
      >
        Pregled odgovora
      </h1>
      <p className="mt-3 max-w-[36rem] text-[17px] leading-[1.45] text-muted">
        Provjerite što ste odabrali. Dodirnite red koji želite promijeniti, zatim zaključite ovaj dio.
      </p>
      <ul className="sheet mt-6 overflow-hidden">
        {questionnaire.items.map((entry, index) => {
          const picked = optionFor(questionnaire.scale, answers[entry.id]);
          const label =
            (parent && picked && parentLifetimeLabel(picked.key)) || picked?.label || "Nema odgovora";
          return (
            <li key={entry.id} className="border-b border-line last:border-b-0">
              <button type="button" onClick={() => onEdit(index)} className="flex w-full flex-col items-start gap-1 px-4 py-3 text-left">
                <span className="text-[15px] leading-snug text-ink">
                  {index + 1}. {parent ? parentText(entry.id) : entry.text}
                </span>
                <span className="text-[13px] font-semibold text-accent">{label}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <button type="button" className={`${primaryActionClass} mt-6 w-full sm:w-auto sm:min-w-56`} onClick={onClose}>
        Zaključi ovaj dio
      </button>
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
  parent,
  slug,
  answers,
  questionnaire,
}: {
  headingRef: RefObject<HTMLHeadingElement | null>;
  name: string;
  points: number;
  max: number;
  nextSlug: string | undefined;
  onReview: () => void;
  parent: boolean;
  slug: string;
  answers: Record<string, string>;
  questionnaire: Questionnaire;
}) {
  const band = bandFor(max === 0 ? 0 : points / max);
  const affect = isMoodSlug(slug);
  const style = slug === "stil" ? styleReading(questionnaire, answers) : null;
  return (
    <div className="question-in mt-8">
      <h1
        ref={headingRef}
        tabIndex={-1}
        className="shell-heading text-[34px] font-semibold tracking-[-0.03em] text-ink"
      >
        Ovaj dio je ispunjen
      </h1>
      <div className="sheet mt-6 px-5 py-6">
        <p className="text-[15px] text-muted">{name}</p>
        {style ? (
          <>
            <p className="mt-3 text-[15px] leading-[1.45] text-ink">{style.intro}</p>
            <dl className="mt-4">
              {style.lines.map((line) => (
                <div key={line.name} className="border-b border-line py-3 last:border-b-0">
                  <dt className="text-[15px] font-semibold text-ink">{line.name}</dt>
                  <dd className="mt-0.5 text-[15px] font-semibold text-accent">{line.word}</dd>
                  <dd className="mt-1 text-[15px] leading-[1.45] text-ink">{line.about}</dd>
                  <dd className="mt-1 text-[15px] leading-[1.45] text-ink">{line.day}</dd>
                </div>
              ))}
            </dl>
          </>
        ) : slug === "san" || slug === "trauma" ? (
          <>
            <p className="mt-1 text-[40px] font-semibold tabular-nums tracking-[-0.04em] text-ink">
              {points}
              <span className="text-[20px] font-medium text-muted"> / {max}</span>
            </p>
            <p className="mt-2 text-[15px] font-semibold text-accent">{parameterLabel(slug, band, parent)}</p>
            <p className="mt-3 text-[15px] leading-[1.45] text-ink">
              {slug === "san"
                ? "Ovo gleda zadnja dva tjedna. Loš san može povisiti rezultat pažnje. Nije dijagnoza poremećaja spavanja."
                : "Ovo gleda zadnji mjesec, bez opisa događaja. Nije dijagnoza traume."}
            </p>
          </>
        ) : (
          <>
            <p className="mt-1 text-[40px] font-semibold tabular-nums tracking-[-0.04em] text-ink">
              {points}
              <span className="text-[20px] font-medium text-muted"> / {max}</span>
            </p>
            <p className="mt-2 text-[15px] font-semibold text-ink">{affect ? affectBandLabel(band) : bandLabel(band)}</p>
            <PlainAndPro
              lay={affect ? affectReading(slug, points, max, band) : layReading(points, max, band, parent)}
              pro={affect ? affectProReading(points, max) : proReading(points, max, parent)}
            />
          </>
        )}
      </div>
      <div className="no-print mt-6 flex flex-col gap-3 sm:max-w-sm">
        <Link className={primaryActionClass} to="/rezultat">
          Otvori sažetak
        </Link>
        {nextSlug ? (
          <Link className={secondaryActionClass} to={`/procjena/${nextSlug}`}>
            Sljedeći dio
          </Link>
        ) : null}
        <button type="button" className={`${textLinkClass} self-start py-2`} onClick={onReview}>
          Pregledaj odgovore
        </button>
      </div>
    </div>
  );
}

import { useEffect, useId, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { SiteHeader } from "../components/SiteHeader";
import { primaryActionClass, textLinkClass } from "../lib/classes";
import { getInstrument, padCount } from "../lib/modules";
import type { Instrument } from "../lib/modules";

export function AssessmentPage() {
  const { slug } = useParams();
  const instrument = getInstrument(slug);

  useEffect(() => {
    document.title = instrument
      ? `${instrument.code} — Probir`
      : "Nepoznat instrument — Probir";
  }, [instrument]);

  if (!instrument) {
    return (
      <div className="min-h-screen">
        <SiteHeader
          nav={
            <Link className={textLinkClass} to="/">
              Na popis
            </Link>
          }
        />
        <main
          id="sadrzaj"
          className="mx-auto w-full max-w-3xl px-6 py-20 md:px-8"
        >
          <h1 className="text-[2rem] font-medium tracking-[-0.03em] text-ink">
            Instrument nije u popisu
          </h1>
          <p className="mt-6 max-w-[36rem] text-[16px] leading-[1.65] text-ink">
            Ta adresa ne odgovara nijednom modulu. Vratite se na popis i
            odaberite ASRS, AQ, RAADS-R ili Go/No-Go.
          </p>
          <Link className={`${primaryActionClass} mt-10`} to="/">
            Natrag na popis
          </Link>
        </main>
      </div>
    );
  }

  return <Shell key={instrument.slug} instrument={instrument} />;
}

function Shell({ instrument }: { instrument: Instrument }) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const headingId = useId();
  const previousStep = useRef(0);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});

  const total = instrument.previewSteps;
  const done = step >= total;
  const selectedKey = answers[step];
  const selectedIndex = instrument.scale.findIndex(
    (option) => option.key === selectedKey,
  );
  const progress = done ? 100 : Math.round(((step + 1) / total) * 100);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [instrument.slug]);

  useEffect(() => {
    if (previousStep.current === step) return;
    previousStep.current = step;
    headingRef.current?.focus();
  }, [step]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target;
      if (!(target instanceof HTMLElement)) return;
      if (target.closest("a")) return;
      const inRadio = target.getAttribute("role") === "radio";
      if (target.closest("button") && !inRadio) return;

      if (done) {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          setStep(total - 1);
        }
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setStep((current) => Math.max(0, current - 1));
        return;
      }

      if (event.key === "Enter") {
        event.preventDefault();
        if (inRadio) {
          const index = optionRefs.current.findIndex((node) => node === target);
          const option = instrument.scale[index];
          if (option && option.key !== answers[step]) {
            choose(index);
            return;
          }
        }
        setStep((current) => {
          if (!answers[current]) return current;
          return Math.min(total, current + 1);
        });
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        setStep((current) => {
          if (!answers[current]) return current;
          return Math.min(total, current + 1);
        });
        return;
      }

      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        const direction = event.key === "ArrowDown" ? 1 : -1;
        const count = instrument.scale.length;
        const next =
          selectedIndex < 0
            ? direction === 1
              ? 0
              : count - 1
            : (selectedIndex + direction + count) % count;
        choose(next);
        return;
      }

      const found = instrument.scale.findIndex(
        (option) => option.key.toLowerCase() === event.key.toLowerCase(),
      );
      if (found >= 0) {
        event.preventDefault();
        choose(found);
      }
    }

    function choose(index: number) {
      const option = instrument.scale[index];
      if (!option) return;
      setAnswers((current) => ({ ...current, [step]: option.key }));
      optionRefs.current[index]?.focus();
    }

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [answers, done, instrument.scale, selectedIndex, step, total]);

  function select(index: number) {
    const option = instrument.scale[index];
    if (!option) return;
    setAnswers((current) => ({ ...current, [step]: option.key }));
  }

  function goNext() {
    if (!answers[step]) return;
    setStep((current) => Math.min(total, current + 1));
  }

  function goPrev() {
    setStep((current) => Math.max(0, current - 1));
  }

  const stem = instrument.stimulus
    ? "Ovdje će stajati jedan poticaj, a odgovor je jedna tipka. Vrijeme reakcije se još ne mjeri."
    : "Ovdje će stajati jedna stavka. Na zaslonu ostaju samo njezin tekst i ljestvica odgovora.";

  const hint = done
    ? "← zadnji korak"
    : instrument.stimulus
      ? "F stoj · J idi · ← natrag · Enter dalje"
      : `1–${instrument.scale.length} odabir · ↑↓ kretanje · ← natrag · Enter dalje`;

  return (
    <div className="min-h-screen">
      <div
        className="fixed inset-x-0 top-0 z-20 h-[2px] bg-line"
        role="progressbar"
        aria-label="Napredak kroz pregled"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
        aria-valuetext={
          done ? "Završeno" : `${step + 1} od ${total}`
        }
      >
        <div className="h-full bg-accent" style={{ width: `${progress}%` }} />
      </div>

      <SiteHeader
        nav={
          <Link className={textLinkClass} to="/">
            Na popis
          </Link>
        }
      />

      <main
        id="sadrzaj"
        className="mx-auto w-full max-w-3xl px-6 pb-24 pt-12 md:px-8 md:pt-16"
      >
        <div className="flex items-baseline justify-between gap-6 border-b border-line pb-4">
          <p className="font-mono text-[13px] text-ink">{instrument.code}</p>
          <p className="font-mono text-[13px] text-muted">
            pregled {padCount(done ? total : step + 1)}
            <span> / </span>
            {padCount(total)}
          </p>
        </div>
        <p className="mt-3 text-[14px] text-muted">{instrument.gloss}</p>

        {done ? (
          <>
            <h1
              ref={headingRef}
              tabIndex={-1}
              className="shell-heading mt-12 text-[1.75rem] font-medium leading-[1.25] tracking-[-0.022em] text-ink md:text-[2rem]"
            >
              Kraj pregleda
            </h1>
            <p className="mt-6 max-w-[38rem] text-[16px] leading-[1.65] text-ink">
              Stavke instrumenta, bodovanje i ispis sažetka još nisu uključeni.
              Unos ostaje samo u ovoj kartici.
            </p>
            <p className="mt-8 font-mono text-[13px] text-muted">
              Zabilježeno {padCount(Object.keys(answers).length)} /{" "}
              {padCount(total)}
            </p>
          </>
        ) : (
          <>
            <h1
              id={headingId}
              ref={headingRef}
              tabIndex={-1}
              className="shell-heading mt-12 max-w-[40rem] text-[1.75rem] font-medium leading-[1.28] tracking-[-0.022em] text-ink md:text-[2rem]"
            >
              {stem}
            </h1>
            <p className="mt-5 max-w-[38rem] text-[15px] leading-[1.6] text-muted">
              {instrument.stimulus
                ? "Tijek testa nije uključen. Kontrole ispod služe pregledu sučelja."
                : "Baza stavki nije učitana. Kontrole ispod služe pregledu sučelja."}
            </p>

            {instrument.stimulus ? (
              <figure className="mt-12">
                <div className="flex h-40 w-40 items-center justify-center border border-line">
                  <span className="sr-only">Prazna površina za poticaj</span>
                </div>
                <figcaption className="mt-3 font-mono text-[12px] text-muted">
                  Položaj poticaja
                </figcaption>
              </figure>
            ) : null}

            <div
              role="radiogroup"
              aria-labelledby={headingId}
              className="mt-12 border-t border-line"
            >
              {instrument.scale.map((option, index) => {
                const selected = option.key === selectedKey;
                const tabIndex =
                  selectedIndex < 0
                    ? index === 0
                      ? 0
                      : -1
                    : selected
                      ? 0
                      : -1;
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
                    className={`flex w-full items-center gap-6 border-b border-line py-4 text-left ${
                      selected ? "text-accent" : "text-ink"
                    }`}
                  >
                    <span className="w-6 shrink-0 font-mono text-[13px]">
                      {option.key}
                    </span>
                    <span className="flex-1 text-[16px] leading-snug">
                      {option.label}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`size-2.5 shrink-0 border ${
                        selected
                          ? "border-accent bg-accent"
                          : "border-ink bg-transparent"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </>
        )}

        <div className="mt-12 flex items-center justify-between gap-4 border-t border-line pt-6">
          {done ? (
            <button type="button" onClick={() => setStep(total - 1)} className={textLinkClass}>
              Natrag
            </button>
          ) : (
            <button
              type="button"
              onClick={goPrev}
              disabled={step === 0}
              className="text-left text-[14px] text-ink disabled:cursor-not-allowed disabled:text-muted"
            >
              Natrag
            </button>
          )}
          <p className="hidden flex-1 text-center font-mono text-[12px] leading-relaxed text-muted sm:block">
            {hint}
          </p>
          {done ? (
            <Link className={primaryActionClass} to="/">
              Na popis
            </Link>
          ) : (
            <button
              type="button"
              onClick={goNext}
              disabled={!selectedKey}
              className={primaryActionClass}
            >
              Dalje
            </button>
          )}
        </div>
      </main>
    </div>
  );
}

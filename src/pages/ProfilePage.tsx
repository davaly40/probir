import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { primaryActionClass } from "../lib/classes";
import { ageFrom, currentYear, isParentReport, isPlausibleYear, safeNext, stageLabel, yearsLabel, youngestAge } from "../lib/profile";
import { loadSession, saveSession } from "../lib/session";
import type { Stage } from "../lib/session";

const stages: Stage[] = ["skola", "posao", "svakodnevica"];

export function ProfilePage() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const next = safeNext(params.get("dalje"));
  const existing = loadSession().profile;
  const [yearText, setYearText] = useState(existing ? String(existing.birthYear) : "");
  const [stage, setStage] = useState<Stage | null>(existing?.stage ?? null);
  const [error, setError] = useState("");

  const year = Number(yearText);
  const yearOk = yearText.length === 4 && isPlausibleYear(year);
  const draft = yearOk ? { birthYear: year, stage: stage ?? "svakodnevica" } : null;
  const parent = draft ? isParentReport(draft) : false;
  const tooYoung =
    yearText.length === 4 && Number.isInteger(year) && year <= currentYear() && year > currentYear() - youngestAge;
  const choices: Stage[] = parent ? ["skola", "svakodnevica"] : stages;

  useEffect(() => {
    document.title = parent ? "O djetetu: Probir" : "O vama: Probir";
  }, [parent]);

  function save() {
    if (tooYoung) {
      setError("Za dijete mlađe od četiri godine ovaj alat ne odgovara.");
      return;
    }
    if (!yearOk || !stage || (parent && stage === "posao")) {
      setError(
        parent
          ? "Upišite godinu rođenja djeteta i odaberite vrtić, školu ili kuću."
          : "Upišite godinu rođenja od četiri broja i odaberite što vam je sada bliže.",
      );
      return;
    }
    const session = loadSession();
    session.profile = { birthYear: year, stage };
    saveSession(session);
    navigate(next);
  }

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader links={[{ label: "Početna", to: "/" }]} />
      <main id="sadrzaj" className="mx-auto w-full max-w-3xl flex-1 px-5 py-8 md:px-8">
        <h1 className="max-w-[22rem] text-[34px] font-semibold leading-[1.12] tracking-[-0.03em] text-ink">
          {parent ? "Godina djeteta" : "Godina i svakodnevica"}
        </h1>
        <div className="mt-4 flex max-w-[40rem] flex-col gap-3 text-[17px] leading-[1.5] text-ink">
          <p>
            Godinu rođenja tražimo samo zato da se pitanja i primjeri prilagode dobi. Ime, prezime i
            adresa ne trebaju.
          </p>
          <p>
            {parent
              ? "Za ovu dob upitnike ispunjavate vi, o djetetu. Rečenice govore o djetetu, a primjeri su iz vrtića, škole ili kuće. Test reakcije u ovoj dobi nije predviđen. Raspoloženje, tjeskobu i osobnost osoba ispunjava o sebi od desete godine."
              : "Do desete godine upitnik ispunjava roditelj ili skrbnik, o djetetu, s primjerima iz vrtića, škole ili kuće. Od desete godine odgovarate o sebi. Primjeri tada prate školu, posao ili svakodnevicu, ovisno o tome što odaberete. Od šesnaeste godine dolazi i dio o traumi. Test reakcije dijete radi samo, otprilike od desete godine, i ima dječju i odraslu inačicu."}
          </p>
          <p>Odabir škole, posla ili svakodnevice mijenja primjere. Pitanje ostaje isto.</p>
        </div>

        <div className="mt-6">
          <label htmlFor="godina" className="text-[15px] font-semibold text-ink">
            {parent ? "Godina rođenja djeteta" : "Godina rođenja"}
          </label>
          <input
            id="godina"
            inputMode="numeric"
            autoComplete="bday-year"
            maxLength={4}
            value={yearText}
            onChange={(event) => {
              const nextYear = event.target.value.replace(/\D/g, "").slice(0, 4);
              setYearText(nextYear);
              const value = Number(nextYear);
              if (nextYear.length === 4 && isPlausibleYear(value) && currentYear() - value < 10 && stage === "posao") {
                setStage(null);
              }
              setError("");
            }}
            className="control mt-2 w-full min-h-14 bg-paper px-6 text-[17px] text-ink shadow-[0_1px_2px_rgba(0,0,0,0.06)] outline-none"
          />
          {yearOk ? (
            <p className="mt-2 text-[15px] leading-[1.45] text-muted">
              To je otprilike {ageFrom({ birthYear: year, stage: stage ?? "svakodnevica" })}{" "}
              {yearsLabel(ageFrom({ birthYear: year, stage: stage ?? "svakodnevica" }))}.
              {parent ? " Upitnike ispunjavate vi. Ime se ne upisuje." : " Ime se ne upisuje."}
            </p>
          ) : (
            <p className="mt-2 text-[15px] leading-[1.45] text-muted">
              {tooYoung
                ? "Za dijete mlađe od četiri godine ovaj alat ne odgovara. Pitanja govore o zadatku, igri i rutinama koje roditelj vidi od vrtića. Za mlađu djecu procjenu radi stručnjak na drugi način."
                : "Četiri broja, na primjer 1998 ili 2019. Ime se ne upisuje."}
            </p>
          )}
        </div>

        <fieldset className="mt-6">
          <legend className="text-[15px] font-semibold text-ink">
            {parent ? "Što je djetetu sada bliže" : "Što vam je sada bliže"}
          </legend>
          <div className="mt-2 flex flex-col gap-2">
            {choices.map((item) => {
              const selected = stage === item;
              return (
                <button
                  key={item}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => {
                    setStage(item);
                    setError("");
                  }}
                  className={`control min-h-14 px-6 text-left text-[17px] ${
                    selected ? "bg-accent text-white" : "bg-paper text-ink shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
                  }`}
                >
                  {stageLabel(item, parent)}
                </button>
              );
            })}
          </div>
        </fieldset>

        {error ? <p className="mt-4 text-[15px] text-note">{error}</p> : null}

        <button type="button" className={`${primaryActionClass} mt-6 w-full sm:w-auto sm:min-w-56`} onClick={save}>
          Spremi i nastavi
        </button>
      </main>
      <SiteFooter />
    </div>
  );
}

import { useEffect } from "react";
import { Link } from "react-router-dom";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { primaryActionClass, textLinkClass } from "../lib/classes";
import { instruments } from "../lib/modules";

export function LandingPage() {
  useEffect(() => {
    document.title = "Probir — samoprocjena ADHD-a i autističnih obilježja";
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader
        nav={
          <>
            <a className={textLinkClass} href="#instrumenti">
              Instrumenti
            </a>
            <a className={textLinkClass} href="#napomena">
              Napomena
            </a>
          </>
        }
      />
      <main id="sadrzaj" className="flex-1">
        <div className="mx-auto w-full max-w-3xl px-6 md:px-8">
          <section className="pb-20 pt-16 md:pb-28 md:pt-24">
            <h1 className="text-[1.75rem] font-medium leading-[1.1] tracking-[-0.03em] text-ink min-[380px]:text-[2rem] sm:text-[2.75rem] md:text-[3rem]">
              <span className="block">Samoprocjena ADHD-a</span>
              <span className="block">i autističnih obilježja</span>
            </h1>
            <p className="mt-8 max-w-[38rem] text-[17px] leading-[1.65] text-ink">
              Mjeri obrasce pažnje, hiperaktivnosti i autističnih obilježja
              upitnicima ASRS v1.1, AQ i RAADS-R te kratkim Go/No-Go testom
              reakcije. Cijela obrada odvija se u vašem pregledniku, bez
              otvaranja računa.
            </p>
            <a className={`${primaryActionClass} mt-10`} href="#instrumenti">
              Započni procjenu
            </a>
          </section>

          <section
            id="instrumenti"
            className="scroll-mt-8 border-t border-line py-16 md:py-20"
          >
            <h2 className="text-[1.5rem] font-medium tracking-[-0.02em] text-ink">
              Instrumenti
            </h2>
            <p className="mt-3 max-w-[38rem] text-[16px] leading-[1.6] text-ink">
              Svaki modul ispunjava se zasebno. Unos vrijedi samo dok je kartica
              otvorena.
            </p>

            <div className="mt-10 hidden border-b border-line pb-3 md:grid md:grid-cols-[6.75rem_minmax(0,1fr)_5.25rem_3.5rem_5.25rem] md:gap-x-4">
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
                N
              </span>
              <span className="sr-only">Radnja</span>
            </div>

            <ul className="max-md:mt-8 max-md:border-t max-md:border-line">
              {instruments.map((instrument) => (
                <li
                  key={instrument.slug}
                  className="border-b border-line py-5 md:grid md:grid-cols-[6.75rem_minmax(0,1fr)_5.25rem_3.5rem_5.25rem] md:items-baseline md:gap-x-4 md:py-4"
                >
                  <p className="font-mono text-[13px] text-ink">
                    {instrument.code}
                  </p>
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
                    <span className="md:hidden"> · N {instrument.count}</span>
                  </p>
                  <p className="hidden text-right font-mono text-[13px] text-muted md:block">
                    {instrument.count}
                  </p>
                  <p className="mt-3 md:mt-0 md:text-right">
                    <Link
                      className="text-[14px] text-accent hover:underline hover:underline-offset-4"
                      to={`/procjena/${instrument.slug}`}
                    >
                      Započni
                      <span className="sr-only"> {instrument.name}</span>
                    </Link>
                  </p>
                </li>
              ))}
            </ul>
            <p className="mt-4 font-mono text-[12px] leading-relaxed text-muted">
              N je broj stavki. U Go/No-Go označava broj pokušaja.
            </p>
          </section>

          <section
            id="napomena"
            className="scroll-mt-8 border-t border-line py-16 md:py-20"
          >
            <h2 className="text-[1.5rem] font-medium tracking-[-0.02em] text-ink">
              Napomena
            </h2>
            <div className="mt-10 flex max-w-[40rem] flex-col gap-10">
              <div>
                <h3 className="font-mono text-[12px] text-muted">
                  01&ensp;Privatnost
                </h3>
                <p className="mt-3 text-[16px] leading-[1.65] text-ink">
                  Svi se odgovori obrađuju isključivo u memoriji ovog
                  preglednika. Ništa se ne šalje na poslužitelj i ništa se ne
                  pohranjuje izvan ove kartice. Kad karticu zatvorite, unos
                  nestaje.
                </p>
              </div>
              <div>
                <h3 className="font-mono text-[12px] text-muted">
                  02&ensp;Klinička granica
                </h3>
                <p className="mt-3 text-[16px] leading-[1.65] text-ink">
                  Probir je alat za samoprocjenu, a ne dijagnostički postupak.
                  Rezultat ne utvrđuje ADHD, poremećaj iz spektra autizma ni
                  bilo koju drugu dijagnozu i ne zamjenjuje klinički pregled.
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

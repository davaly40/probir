import { useEffect } from "react";
import { Link } from "react-router-dom";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { primaryActionClass, textLinkClass } from "../lib/classes";

export function MissingPage() {
  useEffect(() => {
    document.title = "Stranica ne postoji: Probir";
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader
        nav={
          <Link className={textLinkClass} to="/">
            Početna
          </Link>
        }
      />
      <main
        id="sadrzaj"
        className="mx-auto w-full max-w-3xl flex-1 px-6 py-20 md:px-8"
      >
        <h1 className="text-[34px] font-semibold tracking-[-0.03em] text-ink">
          Stranica ne postoji
        </h1>
        <p className="mt-3 max-w-[36rem] text-[17px] leading-snug text-muted">
          Tražena adresa nije dio instrumenta.
        </p>
        <Link className={`${primaryActionClass} mt-8 w-full sm:w-auto`} to="/">
          Natrag na popis
        </Link>
      </main>
      <SiteFooter />
    </div>
  );
}

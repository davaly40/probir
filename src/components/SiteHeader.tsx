import type { ReactNode } from "react";
import { Link } from "react-router-dom";

export function SiteHeader({ nav }: { nav: ReactNode }) {
  return (
    <header className="border-b border-line">
      <a className="skip-link" href="#sadrzaj">
        Preskoči na sadržaj
      </a>
      <div className="mx-auto flex w-full max-w-3xl items-center justify-between gap-6 px-6 py-4 md:px-8">
        <Link
          to="/"
          className="text-[15px] font-medium tracking-[-0.02em] text-ink"
        >
          Probir
        </Link>
        <nav aria-label="Stranica" className="flex items-center gap-6">
          {nav}
        </nav>
      </div>
    </header>
  );
}

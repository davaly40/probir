import type { ReactNode } from "react";
import { Link } from "react-router-dom";

export function SiteHeader({ nav }: { nav: ReactNode }) {
  return (
    <header className="no-print sticky top-0 z-30 border-b border-black/5 bg-canvas">
      <a className="skip-link" href="#sadrzaj">
        Preskoči na sadržaj
      </a>
      <div className="mx-auto flex h-14 w-full max-w-3xl items-center justify-between gap-4 px-5 md:px-8">
        <Link to="/" className="text-[17px] font-semibold tracking-[-0.03em] text-ink">
          Probir
        </Link>
        <nav aria-label="Stranica" className="flex items-center gap-5">
          {nav}
        </nav>
      </div>
    </header>
  );
}

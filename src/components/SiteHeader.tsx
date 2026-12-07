import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { LogoLockup } from "./Logo";

export function SiteHeader({ nav }: { nav: ReactNode }) {
  return (
    <header className="no-print sticky top-0 z-30 border-b border-black/[0.06] bg-paper">
      <a className="skip-link" href="#sadrzaj">
        Preskoči na sadržaj
      </a>
      <div className="mx-auto flex h-16 w-full max-w-3xl items-center justify-between gap-4 px-5 md:px-8">
        <Link to="/" aria-label="Probir, početna" className="shrink-0">
          <LogoLockup />
        </Link>
        <nav aria-label="Stranica" className="flex items-center gap-5">
          {nav}
        </nav>
      </div>
    </header>
  );
}

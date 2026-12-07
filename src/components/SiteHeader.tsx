import { useEffect, useId, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { navLinkClass } from "../lib/classes";
import { House, MenuGlyph } from "./Icons";
import { LogoLockup } from "./Logo";

export type HeaderLink = { label: string; to: string };

function HeaderAnchor({ link, className }: { link: HeaderLink; className: string }) {
  if (link.to.startsWith("#")) {
    return (
      <a className={className} href={link.to}>
        {link.label}
      </a>
    );
  }
  return (
    <Link className={className} to={link.to}>
      {link.label}
    </Link>
  );
}

const menuLinkClass =
  "flex min-h-14 items-center rounded-2xl px-3 text-[17px] font-medium text-ink";

export function SiteHeader({ links }: { links: HeaderLink[] }) {
  const location = useLocation();
  const locationKey = `${location.pathname}${location.hash}`;
  const [open, setOpen] = useState(false);
  const [seenLocation, setSeenLocation] = useState(locationKey);
  const menuId = useId();
  const menuLinks = links.filter((link) => link.to !== "/");

  if (seenLocation !== locationKey) {
    setSeenLocation(locationKey);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-30 border-b border-black/[0.06] bg-paper">
      <a className="skip-link" href="#sadrzaj">
        Preskoči na sadržaj
      </a>
      <div className="mx-auto flex h-16 w-full max-w-3xl items-center justify-between gap-4 px-5 md:px-8">
        <Link to="/" aria-label="Probir, početna" className="shrink-0">
          <LogoLockup />
        </Link>
        <nav aria-label="Stranica" className="hidden items-center gap-5 md:flex">
          {links.map((link) => (
            <HeaderAnchor key={link.to} link={link} className={navLinkClass} />
          ))}
        </nav>
        <div className="flex items-center gap-1 md:hidden">
          <Link to="/" aria-label="Početna" className="inline-flex size-11 items-center justify-center text-ink">
            <House />
          </Link>
          {menuLinks.length > 0 ? (
            <button
              type="button"
              className="inline-flex size-11 items-center justify-center text-ink"
              aria-expanded={open}
              aria-controls={menuId}
              aria-label={open ? "Zatvori izbornik" : "Otvori izbornik"}
              onClick={() => setOpen((value) => !value)}
            >
              <MenuGlyph open={open} />
            </button>
          ) : null}
        </div>
      </div>
      {open && menuLinks.length > 0 ? (
        <>
          <button
            type="button"
            className="fixed inset-0 top-16 bg-black/20 md:hidden"
            aria-label="Zatvori izbornik"
            onClick={() => setOpen(false)}
          />
          <nav
            id={menuId}
            aria-label="Stranica"
            className="absolute inset-x-0 top-16 z-10 border-b border-black/[0.06] bg-paper px-3 py-2 shadow-[0_12px_24px_rgba(0,0,0,0.06)] md:hidden"
          >
            {menuLinks.map((link) => (
              <HeaderAnchor key={link.to} link={link} className={menuLinkClass} />
            ))}
          </nav>
        </>
      ) : null}
    </header>
  );
}

import { Link } from "react-router-dom";
import { LogoLockup } from "./Logo";

const columns = [
  {
    title: "Procjena",
    links: [
      { label: "Pažnja i impulzivnost", to: "/procjena/paznja" },
      { label: "Trenutni obrasci", to: "/procjena/obrasci" },
      { label: "Obrasci kroz život", to: "/procjena/tijek" },
      { label: "Go/No-Go", to: "/procjena/reakcija" },
      { label: "Raspoloženje", to: "/procjena/raspolozenje" },
      { label: "Tjeskoba", to: "/procjena/tjeskoba" },
      { label: "San", to: "/procjena/san" },
      { label: "Trauma", to: "/procjena/trauma" },
      { label: "Osobnost", to: "/procjena/stil" },
    ],
  },
  {
    title: "Alat",
    links: [
      { label: "Početna", to: "/" },
      { label: "Dijelovi", to: "/#instrumenti" },
      { label: "Raspoloženje", to: "/#raspolozenje" },
      { label: "Sažetak", to: "/rezultat" },
      { label: "O nama", to: "/o-nama" },
      { label: "O vama", to: "/o-vama" },
      { label: "Pitanja", to: "/#pitanja" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="no-print mt-8 border-t border-black/[0.06] bg-paper">
      <div className="mx-auto w-full max-w-3xl px-5 py-10 md:px-8 md:py-12">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-[16rem]">
            <LogoLockup className="h-9" alt="Probir" />
            <p className="mt-3 text-[15px] leading-[1.45] text-muted">
              Samoprocjena pažnje, impulzivnosti i autističnih obilježja.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:gap-16">
            {columns.map((column) => (
              <div key={column.title}>
                <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-muted">
                  {column.title}
                </p>
                <ul className="mt-3 flex flex-col gap-2">
                  {column.links.map((link) => (
                    <li key={link.to}>
                      <Link to={link.to} className="text-[15px] text-ink hover:text-accent">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-10 border-t border-line pt-4 text-[13px] leading-[1.5] text-muted">
          <p className="mb-3 flex flex-wrap gap-x-4 gap-y-2">
            <Link to="/uvjeti" className="text-ink hover:text-accent">
              Uvjeti korištenja
            </Link>
            <Link to="/privatnost" className="text-ink hover:text-accent">
              Politika privatnosti
            </Link>
            <Link to="/kolacici" className="text-ink hover:text-accent">
              Kolačići
            </Link>
          </p>
          <p>Probir priprema sažetak za razgovor sa stručnjakom, koji postavlja dijagnozu.</p>
          <p>Rješavanje i rezultat su besplatni. Sažetak nema vrijednost kliničkog nalaza.</p>
        </div>
      </div>
    </footer>
  );
}

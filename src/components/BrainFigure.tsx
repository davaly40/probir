import { useEffect, useState } from "react";
import brainSvg from "../assets/brain-lateral.svg?raw";

const drawing = brainSvg
  .replace('role="img"', 'role="presentation"')
  .replace('aria-label="Bočni prikaz ljudskog mozga"', 'aria-hidden="true"');

const notes = [
  { title: "Pažnja", text: "Ostajete li na jednoj stvari dok nije gotova.", x: "27%", y: "40%" },
  { title: "Nemir", text: "Može li tijelo mirovati kad treba sjediti.", x: "52%", y: "24%" },
  { title: "Osjetila", text: "Koliko brzo zvuk, svjetlo ili dodir postanu previše.", x: "40%", y: "64%" },
  { title: "Društvo", text: "Koliko snage troši razgovor i skupina.", x: "70%", y: "42%" },
];

export function BrainFigure() {
  const [active, setActive] = useState(0);
  const [alive, setAlive] = useState(true);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setAlive(!query.matches);
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (!alive) return;
    const id = window.setInterval(() => {
      setActive((value) => (value + 1) % notes.length);
    }, 3400);
    return () => window.clearInterval(id);
  }, [alive]);

  const note = notes[active] ?? notes[0];
  const region = `radial-gradient(circle at ${note.x} ${note.y}, #000 0 24%, transparent 32%)`;

  return (
    <figure className="mx-auto w-full max-w-[280px]">
      <div className="relative">
        <div className="brain-quiet text-[#aeaeb2]" dangerouslySetInnerHTML={{ __html: drawing }} />
        <div
          className="brain-overlay pointer-events-none absolute inset-0 text-accent"
          style={{ maskImage: region, WebkitMaskImage: region }}
          dangerouslySetInnerHTML={{ __html: drawing }}
        />
        {alive ? (
          <div
            className="brain-edge pointer-events-none absolute inset-0 text-accent"
            aria-hidden="true"
            dangerouslySetInnerHTML={{ __html: drawing }}
          />
        ) : null}
      </div>
      <figcaption className="mt-2 min-h-[4.5rem] text-center" aria-live="polite">
        <p key={note.title} className="question-in text-[15px] leading-snug text-ink">
          <span className="font-semibold text-accent">{note.title}. </span>
          {note.text}
        </p>
      </figcaption>
    </figure>
  );
}

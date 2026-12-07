import { useEffect, useState } from "react";
import brainSvg from "../assets/brain-lateral.svg?raw";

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

  return (
    <figure className="mx-auto w-full max-w-[280px]">
      <div className="relative">
        {notes.map((item, index) => (
          <span
            key={item.title}
            aria-hidden="true"
            className="pointer-events-none absolute size-28 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/30 blur-2xl transition-opacity duration-700"
            style={{
              left: item.x,
              top: item.y,
              opacity: !alive ? (index === 0 ? 0.45 : 0) : index === active ? 1 : 0,
            }}
          />
        ))}
        <div
          className="relative text-[#0b63d6] drop-shadow-[0_10px_18px_rgba(0,122,255,0.16)]"
          dangerouslySetInnerHTML={{ __html: brainSvg }}
        />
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

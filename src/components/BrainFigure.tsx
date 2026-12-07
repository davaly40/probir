import brainSvg from "../assets/brain-lateral.svg?raw";

const drawing = brainSvg
  .replace('role="img"', 'role="presentation"')
  .replace('aria-label="Bočni prikaz ljudskog mozga"', 'aria-hidden="true"');

export function BrainFigure() {
  return (
    <figure className="mx-auto w-full max-w-[280px]">
      <div className="relative">
        <div className="brain-quiet text-[#8e8e93]" dangerouslySetInnerHTML={{ __html: drawing }} />
        <div
          className="brain-light pointer-events-none absolute inset-0 text-accent"
          aria-hidden="true"
          dangerouslySetInnerHTML={{ __html: drawing }}
        />
      </div>
      <figcaption className="mt-2 hidden text-center text-[15px] leading-snug text-muted md:block">
        Pažnja, nemir, osjetila i društvo.
      </figcaption>
    </figure>
  );
}

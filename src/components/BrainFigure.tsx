import brainSvg from "../assets/brain-lateral.svg?raw";

const drawing = brainSvg
  .replace('role="img"', 'role="presentation"')
  .replace('aria-label="Bočni prikaz ljudskog mozga"', 'aria-hidden="true"');

export function BrainFigure() {
  return (
    <figure className="mx-auto w-full max-w-[280px]">
      <div className="brain-quiet text-[#636366]" dangerouslySetInnerHTML={{ __html: drawing }} />
      <figcaption className="mt-2 text-center text-[15px] leading-snug text-muted">
        Pažnja, nemir, osjetila i društvo.
      </figcaption>
    </figure>
  );
}

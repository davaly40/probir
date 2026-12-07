import { useEffect, useRef, useState } from "react";

const outline =
  "M86 146 C52 136 40 104 54 74 C68 46 104 28 146 26 C190 24 230 42 246 72 C258 96 250 122 228 134 C218 140 214 150 224 160 C206 176 170 180 148 166 C124 182 92 176 76 158 C66 148 72 140 86 146 Z";
const cerebellum =
  "M188 148 C214 142 240 156 236 176 C232 196 204 202 184 188 C170 178 168 158 188 148 Z";
const stem = "M146 166 C142 184 134 200 122 214";
const sulci = [
  "M156 32 C146 62 140 92 156 120",
  "M78 108 C118 96 168 100 214 118",
  "M108 138 C140 128 172 132 200 144",
];
const folia = [
  "M186 160 C204 154 222 160 230 170",
  "M182 170 C202 164 222 170 230 180",
  "M184 180 C202 176 218 180 224 188",
];

type Point = { x: number; y: number };
type Curve = { from: Point; c1: Point; c2: Point; to: Point };

const routes: Curve[][] = [
  [
    { from: { x: 78, y: 84 }, c1: { x: 112, y: 64 }, c2: { x: 160, y: 56 }, to: { x: 200, y: 72 } },
    { from: { x: 200, y: 72 }, c1: { x: 220, y: 82 }, c2: { x: 232, y: 74 }, to: { x: 242, y: 64 } },
  ],
  [
    { from: { x: 84, y: 120 }, c1: { x: 124, y: 106 }, c2: { x: 170, y: 112 }, to: { x: 210, y: 100 } },
    { from: { x: 210, y: 100 }, c1: { x: 226, y: 94 }, c2: { x: 236, y: 110 }, to: { x: 244, y: 124 } },
  ],
  [{ from: { x: 108, y: 152 }, c1: { x: 140, y: 140 }, c2: { x: 176, y: 146 }, to: { x: 206, y: 138 } }],
];

const regions = [
  { x: 118, y: 62, r: 46 },
  { x: 92, y: 118, r: 34 },
  { x: 176, y: 108, r: 38 },
  { x: 208, y: 168, r: 28 },
];

const notes = [
  { title: "Pažnja", text: "Ostajete li na jednoj stvari dok nije gotova." },
  { title: "Nemir", text: "Može li tijelo mirovati kad treba sjediti." },
  { title: "Osjetila", text: "Koliko brzo zvuk, svjetlo ili dodir postanu previše." },
  { title: "Društvo", text: "Koliko snage troši razgovor i skupina." },
];

function pointOn(curve: Curve, t: number): Point {
  const u = 1 - t;
  return {
    x: u ** 3 * curve.from.x + 3 * u ** 2 * t * curve.c1.x + 3 * u * t ** 2 * curve.c2.x + t ** 3 * curve.to.x,
    y: u ** 3 * curve.from.y + 3 * u ** 2 * t * curve.c1.y + 3 * u * t ** 2 * curve.c2.y + t ** 3 * curve.to.y,
  };
}

function pointOnRoute(route: Curve[], t: number): Point {
  const span = 1 / route.length;
  const index = Math.min(route.length - 1, Math.floor(t / span));
  const local = (t - index * span) / span;
  const curve = route[index];
  return curve ? pointOn(curve, local) : { x: 0, y: 0 };
}

type Spark = { route: number; t: number; speed: number };

export function BrainFigure() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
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
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const sparks: Spark[] = routes.flatMap((_route, routeIndex) =>
      Array.from({ length: routeIndex === 2 ? 2 : 3 }, (_, index) => ({
        route: routeIndex,
        t: index / (routeIndex === 2 ? 2 : 3),
        speed: 0.00016 + routeIndex * 0.00003,
      })),
    );

    let frame = 0;
    let running = true;
    let shown = 0;
    const reduce = !alive;

    function draw(now: number) {
      if (!running || !canvas || !context) return;
      const cssWidth = canvas.clientWidth || 230;
      const cssHeight = (cssWidth * 236) / 260;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const pixelWidth = Math.round(cssWidth * ratio);
      const pixelHeight = Math.round(cssHeight * ratio);
      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
      }
      context.setTransform(pixelWidth / 260, 0, 0, pixelHeight / 236, 0, 0);
      context.clearRect(0, 0, 260, 236);

      const phase = reduce ? 0 : (now / 3200) % regions.length;
      const regionIndex = Math.floor(phase);
      const pulse = reduce ? 0.55 : 0.35 + 0.65 * Math.sin((phase % 1) * Math.PI);
      if (!reduce && regionIndex !== shown) {
        shown = regionIndex;
        setActive(regionIndex);
      }

      regions.forEach((region, index) => {
        const strength = index === regionIndex ? pulse : 0.12;
        const glow = context.createRadialGradient(region.x, region.y, 2, region.x, region.y, region.r);
        glow.addColorStop(0, `rgba(0, 122, 255, ${0.42 * strength})`);
        glow.addColorStop(1, "rgba(0, 122, 255, 0)");
        context.fillStyle = glow;
        context.beginPath();
        context.arc(region.x, region.y, region.r, 0, Math.PI * 2);
        context.fill();
      });

      context.fillStyle = "#e8f2fc";
      context.fill(new Path2D(outline));
      context.fill(new Path2D(cerebellum));

      context.lineJoin = "round";
      context.lineCap = "round";
      context.strokeStyle = "#007aff";
      context.lineWidth = 1.7;
      context.stroke(new Path2D(outline));
      context.stroke(new Path2D(cerebellum));
      context.stroke(new Path2D(stem));
      context.globalAlpha = 0.4;
      context.lineWidth = 1.15;
      for (const d of sulci) context.stroke(new Path2D(d));
      context.globalAlpha = 0.55;
      for (const d of folia) context.stroke(new Path2D(d));
      context.globalAlpha = 0.22;
      for (const route of routes) {
        context.beginPath();
        const first = route[0];
        if (!first) continue;
        context.moveTo(first.from.x, first.from.y);
        for (const curve of route) {
          context.bezierCurveTo(curve.c1.x, curve.c1.y, curve.c2.x, curve.c2.y, curve.to.x, curve.to.y);
        }
        context.stroke();
      }
      context.globalAlpha = 1;

      if (!reduce) {
        for (const spark of sparks) {
          spark.t = (spark.t + spark.speed * 16) % 1;
          const route = routes[spark.route];
          if (!route) continue;
          const point = pointOnRoute(route, spark.t);
          context.beginPath();
          context.fillStyle = "rgba(0, 122, 255, 0.18)";
          context.arc(point.x, point.y, 7, 0, Math.PI * 2);
          context.fill();
          context.beginPath();
          context.fillStyle = "#007aff";
          context.arc(point.x, point.y, 2.5, 0, Math.PI * 2);
          context.fill();
        }
      }

      if (!reduce) frame = window.requestAnimationFrame(draw);
    }

    frame = window.requestAnimationFrame(draw);
    return () => {
      running = false;
      window.cancelAnimationFrame(frame);
    };
  }, [alive]);

  return (
    <figure className="mx-auto w-full max-w-[250px]" aria-hidden="true">
      <canvas ref={canvasRef} className="block h-auto w-full" />
      <ul className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1">
        {notes.map((note, index) => (
          <li key={note.title} className={index === active ? "text-accent" : "text-muted"}>
            <p className="text-[12px] font-semibold">{note.title}</p>
            <p className="text-[11px] leading-snug">{note.text}</p>
          </li>
        ))}
      </ul>
    </figure>
  );
}

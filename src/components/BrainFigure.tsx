import { useEffect, useState } from "react";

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

const routes = [
  "M78 84 C112 64 160 56 200 72 C220 82 232 74 242 64",
  "M84 120 C124 106 170 112 210 100 C226 94 236 110 244 124",
  "M108 152 C140 140 176 146 206 138",
];

const sparks = [
  { path: routes[0], dur: "4.6s", begin: "0s" },
  { path: routes[0], dur: "4.6s", begin: "2.3s" },
  { path: routes[1], dur: "5.2s", begin: "0.6s" },
  { path: routes[1], dur: "5.2s", begin: "3.1s" },
  { path: routes[2], dur: "3.8s", begin: "1.1s" },
];

export function BrainFigure() {
  const [alive, setAlive] = useState(true);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setAlive(!query.matches);
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);

  return (
    <figure className="mx-auto w-full max-w-[230px]" aria-hidden="true">
      <svg viewBox="0 0 260 236" className="h-auto w-full overflow-visible">
        <path className="brain-fill" d={outline} />
        <path className="brain-fill brain-fill-late" d={cerebellum} />
        <path className="brain-line" d={outline} pathLength={1} />
        <path className="brain-line brain-line-late" d={cerebellum} pathLength={1} />
        <path className="brain-stem" d={stem} pathLength={1} />
        {folia.map((d) => (
          <path key={d} className="brain-folia" d={d} pathLength={1} />
        ))}
        {sulci.map((d) => (
          <path key={d} className="brain-sulcus" d={d} pathLength={1} />
        ))}
        {routes.map((d) => (
          <path key={d} className="brain-route" d={d} />
        ))}
        {alive
          ? sparks.map((spark) => (
              <circle key={`${spark.path}-${spark.begin}`} r="3.1" className="brain-spark">
                <animateMotion dur={spark.dur} begin={spark.begin} repeatCount="indefinite" path={spark.path} />
              </circle>
            ))
          : null}
      </svg>
    </figure>
  );
}

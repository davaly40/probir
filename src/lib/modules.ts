export type ScaleOption = {
  key: string;
  label: string;
};

export type Instrument = {
  slug: string;
  code: string;
  name: string;
  gloss: string;
  minutes: number;
  count: number;
  /** Preview length of the empty shell. Not the real item bank. */
  previewSteps: number;
  stimulus: boolean;
  scale: ScaleOption[];
};

export const instruments: Instrument[] = [
  {
    slug: "asrs",
    code: "ASRS",
    name: "ASRS v1.1",
    gloss: "Pažnja, hiperaktivnost i impulzivnost u odraslih",
    minutes: 6,
    count: 18,
    previewSteps: 4,
    stimulus: false,
    scale: [
      { key: "1", label: "Nikada" },
      { key: "2", label: "Rijetko" },
      { key: "3", label: "Ponekad" },
      { key: "4", label: "Često" },
      { key: "5", label: "Vrlo često" },
    ],
  },
  {
    slug: "aq",
    code: "AQ",
    name: "Kvocijent autističnog spektra",
    gloss: "Socijalni obrasci, komunikacija i pažnja na detalje",
    minutes: 12,
    count: 50,
    previewSteps: 4,
    stimulus: false,
    scale: [
      { key: "1", label: "Potpuno se slažem" },
      { key: "2", label: "Donekle se slažem" },
      { key: "3", label: "Donekle se ne slažem" },
      { key: "4", label: "Potpuno se ne slažem" },
    ],
  },
  {
    slug: "raads-r",
    code: "RAADS-R",
    name: "Revidirana Ritvo ljestvica",
    gloss: "Obilježja spektra kroz životno razdoblje",
    minutes: 18,
    count: 80,
    previewSteps: 4,
    stimulus: false,
    scale: [
      { key: "1", label: "Nikada nije točno" },
      { key: "2", label: "Točno samo sada" },
      { key: "3", label: "Točno samo prije 16. godine" },
      { key: "4", label: "Uvijek je točno" },
    ],
  },
  {
    slug: "gng",
    code: "GNG",
    name: "Go/No-Go",
    gloss: "Brzina i inhibicija odgovora",
    minutes: 6,
    count: 120,
    previewSteps: 2,
    stimulus: true,
    scale: [
      { key: "F", label: "Stoj" },
      { key: "J", label: "Idi" },
    ],
  },
];

export function getInstrument(slug: string | undefined): Instrument | undefined {
  return instruments.find((instrument) => instrument.slug === slug);
}

export function padCount(value: number): string {
  return String(value).padStart(2, "0");
}

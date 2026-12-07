import type { Item, Questionnaire, ScaleOption } from "./instruments";

export type Band = "low" | "mid" | "high";

export type DomainScore = {
  domain: string;
  points: number;
  max: number;
};

export type ModuleScore = {
  answered: number;
  total: number;
  points: number;
  max: number;
  ratio: number;
  band: Band;
  domains: DomainScore[];
  complete: boolean;
};

export function optionFor(scale: ScaleOption[], key: string | undefined) {
  return scale.find((option) => option.key === key);
}

export function directedPoints(item: Item, option: ScaleOption, maxPoints: number) {
  return item.reverse ? maxPoints - option.points : option.points;
}

export function bandFor(ratio: number): Band {
  if (ratio < 0.35) return "low";
  if (ratio < 0.6) return "mid";
  return "high";
}

export function bandLabel(band: Band) {
  if (band === "low") return "Slabo izraženo";
  if (band === "mid") return "Umjereno izraženo";
  return "Izraženo";
}

export function bandReading(band: Band) {
  if (band === "low") return "Ovaj obrazac javlja se rijetko.";
  if (band === "mid") {
    return "Ovaj obrazac javlja se povremeno. Vrijedi ga spomenuti u razgovoru.";
  }
  return "Ovaj obrazac javlja se često. Sažetak je dobar povod za razgovor sa stručnjakom.";
}

export function ratioLabel(ratio: number) {
  return ratio.toFixed(2).replace(".", ",");
}

export function bandBounds(max: number) {
  let lowUntil = 0;
  let midUntil = 0;
  for (let points = 0; points <= max; points += 1) {
    const band = bandFor(max === 0 ? 0 : points / max);
    if (band === "low") lowUntil = points;
    if (band === "mid") midUntil = points;
  }
  return {
    lowUntil,
    midFrom: lowUntil + 1,
    midUntil,
    highFrom: midUntil + 1,
  };
}

export function affectBandLabel(band: Band) {
  if (band === "low") return "Blago";
  if (band === "mid") return "Osjetno";
  return "Teško";
}

export function affectReading(slug: string, points: number, max: number, band: Band) {
  const bounds = bandBounds(max);
  const mood = slug === "raspolozenje";
  if (band === "low") {
    return mood
      ? `Od ${max} mogućih bodova imate ${points}. Blago na Probiru ide do ${bounds.lowUntil}. U zadnja dva tjedna raspoloženje je bilo podnošljivo. Viši zbroj značio bi teže raspoloženje. Ovo nije dijagnoza depresije.`
      : `Od ${max} mogućih bodova imate ${points}. Blago na Probiru ide do ${bounds.lowUntil}. U zadnja dva tjedna tjeskoba je bila blaga. Viši zbroj značio bi jaču tjeskobu. Ovo nije dijagnoza anksioznog poremećaja.`;
  }
  if (band === "mid") {
    return mood
      ? `Od ${max} mogućih bodova imate ${points}. Osjetno je od ${bounds.midFrom} do ${bounds.midUntil}. Raspoloženje je bilo osjetno teže i vrijedi ga spomenuti na pregledu. Ovo nije dijagnoza depresije.`
      : `Od ${max} mogućih bodova imate ${points}. Osjetno je od ${bounds.midFrom} do ${bounds.midUntil}. Tjeskoba je bila osjetna i vrijedi je spomenuti na pregledu. Ovo nije dijagnoza anksioznog poremećaja.`;
  }
  return mood
    ? `Od ${max} mogućih bodova imate ${points}. Teško na Probiru počinje na ${bounds.highFrom}. Raspoloženje je u zadnja dva tjedna bilo teško. Ovo nije dijagnoza depresije.`
    : `Od ${max} mogućih bodova imate ${points}. Teško na Probiru počinje na ${bounds.highFrom}. Tjeskoba je u zadnja dva tjedna bila jaka. Ovo nije dijagnoza anksioznog poremećaja.`;
}

export function affectProReading(points: number, max: number) {
  const ratio = max === 0 ? 0 : points / max;
  return `Udio je ${ratioLabel(ratio)}, zbroj podijeljen s najvećim mogućim zbrojem. Blago je ispod 0,35, osjetno od 0,35 do ispod 0,60, teško od 0,60. Pojas opisuje težinu u zadnja dva tjedna, a ne prag dijagnoze.`;
}

export function layReading(points: number, max: number, band: Band, parent = false) {
  const bounds = bandBounds(max);
  const seen = parent ? "U onome što ste kod djeteta vidjeli" : "U vašim odgovorima";
  if (band === "low") {
    return `Od ${max} mogućih bodova imate ${points}. Slabo izraženo na Probiru ide do ${bounds.lowUntil}. ${seen} te se situacije javljaju rijetko.`;
  }
  if (band === "mid") {
    return `Od ${max} mogućih bodova imate ${points}. Umjereno izraženo je od ${bounds.midFrom} do ${bounds.midUntil}. Situacije se javljaju povremeno i vrijedi ih spomenuti na pregledu.`;
  }
  return `Od ${max} mogućih bodova imate ${points}. Izraženo na Probiru počinje na ${bounds.highFrom}. Iznad te granice opisane situacije ${parent ? "kod djeteta" : "u odgovorima"} javljaju se često.`;
}

export function proReading(points: number, max: number, parent = false) {
  const ratio = max === 0 ? 0 : points / max;
  const who = parent ? " Odgovore upisuje roditelj ili skrbnik, o djetetu." : "";
  return `Udio je ${ratioLabel(ratio)}, zbroj podijeljen s najvećim mogućim zbrojem. Slabo je ispod 0,35, umjereno od 0,35 do ispod 0,60, izraženo od 0,60. To su pojasevi čitanja na Probiru, a ne prag dijagnoze.${who}`;
}

export function courseReading(answers: Record<string, string> | undefined, parent = false) {
  const counts = { never: 0, now: 0, past: 0, always: 0 };
  for (const value of Object.values(answers ?? {})) {
    if (value === "never" || value === "now" || value === "past" || value === "always") counts[value] += 1;
  }
  const periods = parent
    ? `nikada ${counts.never}, uglavnom sada ${counts.now}, dok je bilo mlađe ${counts.past}, i prije i sada ${counts.always}`
    : `nikada ${counts.never}, samo sada ${counts.now}, samo ranije ${counts.past}, i ranije i sada ${counts.always}`;
  const same = parent
    ? "Uglavnom sada i dok je bilo mlađe broje se jednako."
    : "Samo sada i samo ranije broje se jednako.";
  return `Po razdoblju: ${periods}. Veći zbroj dolazi od rečenica koje vrijede u oba razdoblja. ${same}`;
}

export function scoreQuestionnaire(
  questionnaire: Questionnaire,
  answers: Record<string, string> | undefined,
): ModuleScore {
  const maxPoints = Math.max(...questionnaire.scale.map((option) => option.points));
  const byDomain = new Map<string, DomainScore>();
  let points = 0;
  let max = 0;
  let answered = 0;

  for (const item of questionnaire.items) {
    const domain = byDomain.get(item.domain) ?? { domain: item.domain, points: 0, max: 0 };
    domain.max += maxPoints;
    max += maxPoints;
    const option = optionFor(questionnaire.scale, answers?.[item.id]);
    if (option) {
      const directed = directedPoints(item, option, maxPoints);
      domain.points += directed;
      points += directed;
      answered += 1;
    }
    byDomain.set(item.domain, domain);
  }

  const ratio = max === 0 ? 0 : points / max;
  return {
    answered,
    total: questionnaire.items.length,
    points,
    max,
    ratio,
    band: bandFor(ratio),
    domains: [...byDomain.values()],
    complete: answered === questionnaire.items.length,
  };
}

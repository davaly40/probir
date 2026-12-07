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

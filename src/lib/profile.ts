import type { Profile, Stage } from "./session";

export function currentYear() {
  return Number(
    new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Zagreb", year: "numeric" }).format(new Date()),
  );
}

export function isPlausibleYear(value: number, year = currentYear()) {
  return Number.isInteger(value) && value >= year - 100 && value <= year - 10;
}

export function ageFrom(profile: Profile, year = currentYear()) {
  return year - profile.birthYear;
}

export function yearsLabel(age: number) {
  const mod10 = age % 10;
  const mod100 = age % 100;
  if (mod10 === 1 && mod100 !== 11) return "godina";
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return "godine";
  return "godina";
}

export function stageLabel(stage: Stage) {
  if (stage === "skola") return "Škola ili studij";
  if (stage === "posao") return "Posao";
  return "Svakodnevica";
}

export function profileSummary(profile: Profile | null) {
  if (!profile) return "Godina rođenja i svakodnevica nisu unesene, pa su primjeri opći.";
  const age = ageFrom(profile);
  return `Dob u trenutku procjene: ${age} ${yearsLabel(age)}. Svakodnevica: ${stageLabel(profile.stage)}. Primjeri u pitanjima prate taj okvir. Ime nije traženo.`;
}

export function safeNext(raw: string | null) {
  if (!raw || !raw.startsWith("/") || raw.startsWith("//") || raw.includes("\\") || raw.includes("://")) {
    return "/procjena/paznja";
  }
  return raw;
}

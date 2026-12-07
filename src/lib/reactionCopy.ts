import type { ReactionResult, ReactionVariant } from "./session";

export function reactionVariant(result: ReactionResult | null): ReactionVariant {
  return result?.variant === "adult" ? "adult" : "child";
}

export type ReactionNote = {
  title: string;
  lay: string;
  pro: string;
};

export function reactionNotes(result: ReactionResult): ReactionNote[] {
  return [commissionNote(result), omissionNote(result), timeNote(result)];
}

function commissionNote(result: ReactionResult): ReactionNote {
  const total = result.nogoTrials;
  const count = result.commissions;
  const rareUntil = Math.max(1, Math.floor(total * 0.1));
  const someUntil = Math.max(rareUntil + 1, Math.floor(total * 0.3));
  const where =
    count <= rareUntil
      ? "To se dogodilo rijetko."
      : count <= someUntil
        ? "Pokret je ponekad krenuo iako je trebalo stati."
        : "U ovom testu pokret se često nije zaustavio.";
  return {
    title: "Zaustavljanje",
    lay: `Dodirnuli ste ${count} od ${total} znakova koje je trebalo preskočiti. ${where} Do ${rareUntil} takvih dodira Probir čita kao rijetko, od ${rareUntil + 1} do ${someUntil} kao ponekad, od ${someUntil + 1} kao često.`,
    pro: `Pogreške komisije su ${count} od ${total}. Znak koji nije kvadrat traži izostanak odgovora. Više takvih dodira znači slabije zaustavljanje u ovom prolazu. Nije prag dijagnoze.`,
  };
}

function omissionNote(result: ReactionResult): ReactionNote {
  const total = result.goTrials;
  const count = result.omissions;
  const rareUntil = Math.max(1, Math.floor((total * 2) / 30));
  const someUntil = Math.max(rareUntil + 1, Math.floor((total * 6) / 30));
  const where =
    count <= rareUntil
      ? "Kvadrat ste uglavnom stigli dodirnuti."
      : count <= someUntil
        ? "Dio kvadrata prošao je bez dodira."
        : "Kvadrat je često ostao bez dodira u 800 milisekundi koliko znak stoji.";
  return {
    title: "Propušteni kvadrati",
    lay: `Bez dodira je ostalo ${count} od ${total} kvadrata. ${where} Do ${rareUntil} znači da ste kvadrat uglavnom stigli dodirnuti, od ${rareUntil + 1} do ${someUntil} dio ostane bez dodira, od ${someUntil + 1} propuštanje je često.`,
    pro: `Propusti su ${count} od ${total} podražaja na koje je trebalo odgovoriti. Znak traje 800 ms. Dodir nakon toga ne ulazi u zbroj.`,
  };
}

function timeNote(result: ReactionResult): ReactionNote {
  if (result.meanRtMs === null) {
    return {
      title: "Vrijeme dodira",
      lay: "Nema uspjelog dodira, pa se srednje vrijeme ne računa. Znak stoji 800 milisekundi.",
      pro: "Srednja latencija pogodaka nije određena jer nema pogodaka. Raspon čitanja na Probiru je ispod 300 ms brzo, od 300 do 500 ms srednje za ovaj zadatak, iznad 500 ms sporije. To nije klinička norma.",
    };
  }
  const mean = result.meanRtMs;
  const where =
    mean < 300
      ? "Ispod 300 ms Probir čita kao brzo."
      : mean <= 500
        ? "Od 300 do 500 ms Probir čita kao srednje za ovaj zadatak, u kojem treba i stati."
        : "Iznad 500 ms Probir čita kao sporije. Znak i dalje traje 800 ms, pa je dodir stigao unutar znaka.";
  return {
    title: "Vrijeme dodira",
    lay: `Srednje vrijeme uspjelog dodira je ${mean} ms. ${where} Ispod 300 ms je brzo, od 300 do 500 ms srednje, iznad 500 ms sporije.`,
    pro: `Srednja latencija pogodaka je ${mean} ms. Okvir čitanja na Probiru: ispod 300 ms, od 300 do 500 ms, iznad 500 ms. To nije norma iz priručnika i ne dijagnosticira ništa.`,
  };
}

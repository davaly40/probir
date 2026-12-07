import type { Questionnaire } from "./instruments";
import { bandFor, scoreQuestionnaire } from "./scoring";
import type { Band } from "./scoring";
import type { Session } from "./session";

export type StyleLine = {
  name: string;
  word: string;
  sentence: string;
};

const portraits: Record<string, Record<Band, { word: string; sentence: string }>> = {
  Otvorenost: {
    low: { word: "Poznato", sentence: "Novo uzimate kad treba, a držite se onoga što već stoji." },
    mid: { word: "Srednje", sentence: "I novo i poznato imaju mjesto." },
    high: { word: "Znatiželjno", sentence: "Nova tema vas povuče prije poznatog puta." },
  },
  Red: {
    low: { word: "Spontano", sentence: "Plan je okvir, a dan se složi usput." },
    mid: { word: "Srednje", sentence: "Dovršite kad treba, a dio ostane za kasnije." },
    high: { word: "Uredno", sentence: "Zadatak ide do kraja, a red vas drži." },
  },
  Druženje: {
    low: { word: "Na miru", sentence: "Društvo ima mjesto, a tišina vas vraća." },
    mid: { word: "Srednje", sentence: "I društvo i tišina vam trebaju." },
    high: { word: "U društvu", sentence: "Ljudi vas pune i kad dan već ima obaveze." },
  },
  Toplina: {
    low: { word: "Izravno", sentence: "Kažete kako jest, i kad bi mekši ton prošao." },
    mid: { word: "Srednje", sentence: "I mekoća i izravnost, ovisno o stvari." },
    high: { word: "Toplo", sentence: "Ljudima priđete mekše i kad je stvar sporna." },
  },
  Mirnoća: {
    low: { word: "Živo", sentence: "Osjećaj se digne brzo i zna ostati i kad je stvar prošla." },
    mid: { word: "Srednje", sentence: "Uzbuna dođe, a mir se vrati u istom danu." },
    high: { word: "Mirno", sentence: "Kad dan krene krivo, tijelo se prije vrati u mir." },
  },
};

export function styleLines(questionnaire: Questionnaire, session: Session): StyleLine[] | null {
  const score = scoreQuestionnaire(questionnaire, session.answers[questionnaire.slug]);
  if (!score.complete) return null;
  return score.domains.map((domain) => {
    const ratio = domain.max === 0 ? 0 : domain.points / domain.max;
    const portrait = portraits[domain.domain][bandFor(ratio)];
    return { name: domain.domain, word: portrait.word, sentence: portrait.sentence };
  });
}

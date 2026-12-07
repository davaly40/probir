import type { Questionnaire } from "./instruments";
import { bandFor, scoreQuestionnaire } from "./scoring";
import type { Band } from "./scoring";

export type StyleLine = {
  name: string;
  word: string;
  about: string;
  day: string;
};

export type StyleReading = {
  intro: string;
  lines: StyleLine[];
};

const portraits: Record<string, Record<Band, { word: string; about: string; day: string }>> = {
  Otvorenost: {
    low: {
      word: "Poznato",
      about: "Novi način uzimate kad stari više ne radi. Poznat alat, ruta i tema drže vas dulje nego znatiželja.",
      day: "Na poslu ili kod kuće ostanete pri onome što već znate. Novi program ili novi recept dođu na red tek kad stari zapne.",
    },
    mid: {
      word: "I novo i poznato",
      about: "Novo probate kad ima razloga, a poznato ostavljate dok radi. Niste ni prvi koji mijenja alat ni zadnji koji ostaje na starom.",
      day: "Jedan novi način isprobate, a ostalo ostavite kako jest. Razgovor o idejama držite dok ima smisla, pa se vratite na konkretan zadatak.",
    },
    high: {
      word: "Znatiželjno",
      about: "Novi način, nova tema i pitanje bez odmah vidljive koristi povuku vas prije poznatog puta.",
      day: "Prije isprobate drugi alat ili drugi redoslijed. Razgovor o ideji držite i kad od nje taj dan nema zadatka.",
    },
  },
  Savjesnost: {
    low: {
      word: "Spontano",
      about: "Krećete prije plana. Rok i popis dođu kad stignu, a ne kao okvir koji dan drži unaprijed.",
      day: "Poruku, račun ili zadatak zatvorite kad vas sjeti rok ili netko pokraj vas. Lista, ako je ima, nastaje usput.",
    },
    mid: {
      word: "Dovoljno uredno",
      about: "Važno dovedete do kraja, a dio ostane za kasnije. Red vam pomaže, ali ne morate sve srediti prije početka.",
      day: "Dogovor zapišete kad je bitan. Sitnice krenu i bez liste, a veći rok ipak ima svoje mjesto.",
    },
    high: {
      word: "Uredno",
      about: "Započeto zatvarate prije novog. Stvari, rokovi i dogovori imaju mjesto, pa ih ne držite samo u glavi.",
      day: "Prije novog zadatka zatvorite onaj koji je otvoren. Ključ, rok i dogovor vrate se na svoje mjesto.",
    },
  },
  Druželjubivost: {
    low: {
      word: "Na miru",
      about: "Društvo ima mjesto, a tišina vas vraća. Nakon ljudi trebate dulji mir, i kad je druženje bilo lijepo.",
      day: "Isti posao lakše zatvorite sami. Nakon večere s ljudima sat ili dva želite biti bez razgovora.",
    },
    mid: {
      word: "I društvo i tišina",
      about: "Ljudi vas znaju oraspoložiti, a tišina vam treba da ostanete svoji. Ni stalno društvo ni stalna samoća nisu vaš dan.",
      day: "Jedan razgovor nakon posla može proći dobro. Dulje druženje traži pauzu, a sam rad nije uvijek lakši.",
    },
    high: {
      word: "U društvu",
      about: "Razgovor i društvo vas pune. Nakon napornog dana društvo vas prije vrati nego tišina.",
      day: "Na pauzi prije započnete razgovor nego da šutite. Posao među ljudima ide vam lakše od istog posla u samoći.",
    },
  },
  Susretljivost: {
    low: {
      word: "Izravno",
      about: "Kažete kako jest. U sporu ostanete pri stvari, a blaži ton i tuđi osjećaj dođu kasnije, ako dođu.",
      day: "Primjedba izađe onakva kakva jest. Dogovor želite zatvoriti i kad bi mekša rečenica prošla bez sukoba.",
    },
    mid: {
      word: "I meko i izravno",
      about: "Ton birate prema stvari. Znate spustiti glas, a znate i reći točno, bez duljeg zaobilaženja.",
      day: "U jednom neslaganju prvo smirite glas. U drugom ostanete pri činjenici i ne ulazite u to kako se tko osjeća.",
    },
    high: {
      word: "Toplo",
      about: "U neslaganju prvo spustite ton. Tuđa teška situacija uspori vas i kad vas se izravno ne tiče.",
      day: "Na sastanku ili kod kuće ne krenete oštrom rečenicom. Ako netko pokraj vas ima loš dan, usporite svoj ritam.",
    },
  },
  Smirenost: {
    low: {
      word: "Živo",
      about: "Sitnica ostane u tijelu i satima nakon što je prošla. Briga se vrati i kad je odgovor već poslan.",
      day: "Kratka oštra poruka drži vas do večeri. Mail je otišao, a vi i dalje vraćate jeste li nešto zaboravili.",
    },
    mid: {
      word: "Vrati se u danu",
      about: "Uzbuna dođe, a mir se vrati u istom danu. Kritika zaboli, ali sljedeći korak ipak napravite.",
      day: "Loša vijest pokvari jutro. Do sljedećeg zadatka dah je opet ravniji, iako stvar nije zaboravljena.",
    },
    high: {
      word: "Mirno",
      about: "Kad dan krene loše, tijelo se vrati u mir prije nego što je sve riješeno. Kritiku primite i nastavite.",
      day: "Nakon loše vijesti sljedeći zadatak krene bez da napetost ostane u prsima. Odgovor, kad je poslan, ostane poslan.",
    },
  },
};

export function styleReading(
  questionnaire: Questionnaire,
  answers: Record<string, string> | undefined,
): StyleReading | null {
  const score = scoreQuestionnaire(questionnaire, answers);
  if (!score.complete) return null;
  const lines = score.domains.map((domain) => {
    const ratio = domain.max === 0 ? 0 : domain.points / domain.max;
    const portrait = portraits[domain.domain][bandFor(ratio)];
    return { name: domain.domain, word: portrait.word, about: portrait.about, day: portrait.day };
  });
  return {
    intro:
      "Ovo je opis uobičajenog načina, ne poremećaj i ne ocjena. Nema dobrog ni lošeg rezultata. Pet crta kaže kako pristupate novome, kako držite dogovore, kako vam odgovara društvo, kako priđete ljudima i kako se vraćate u mir.",
    lines,
  };
}

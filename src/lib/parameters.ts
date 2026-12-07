import type { Questionnaire } from "./instruments";
import type { Band, ModuleScore } from "./scoring";
import { bandFor } from "./scoring";

export type ReadingKind = "paznja" | "obrasci" | "tijek" | "raspolozenje" | "tjeskoba" | "san" | "trauma";

export type ParameterView = {
  name: string;
  points: number;
  max: number;
  ratio: number;
  label: string;
  sentence: string;
};

export type ModuleReading = {
  label: string;
  summary: string;
  parameters: ParameterView[];
};

type Trio = Record<Band, string>;

const selfLines: Record<string, Trio> = {
  "paznja:Pažnja": {
    low: "Zadržavanje na zadatku uglavnom ide, a sitnice rjeđe promaknu.",
    mid: "Pažnja zna pobjeći sa zadatka koji ne vuče, a sitnice ponekad promaknu.",
    high: "Pažnja često ode sa zadatka, a sitnice promaknu. Ovo područje vuče zbroj.",
  },
  "paznja:Nemir": {
    low: "Tijelo i govor uglavnom mogu mirovati, i kad dan traje.",
    mid: "Nemir se javlja povremeno, iznutra ili kao ustajanje i brz govor.",
    high: "Nemir je čest. Teško je sjediti, stati ili ostati na jednoj stvari.",
  },
  "paznja:Impulzivnost": {
    low: "Odgovor uglavnom pričeka. Nagli rezovi su rijetki.",
    mid: "Odgovor ponekad krene prije kraja, ili odluka dođe naglo.",
    high: "Odgovor i odluka često krenu prije nego što stignete stati.",
  },
  "obrasci:Društvo": {
    low: "Rečenice o iscrpljenosti u društvu slabo vas opisuju.",
    mid: "Društvo vas dijelom opisuje: zna iscrpiti ili tražiti povlačenje.",
    high: "Društvo vas dobro opisuju rečenice o iscrpljenosti i povlačenju.",
  },
  "obrasci:Komunikacija": {
    low: "Šala, početak razgovora i red u govoru slabo vam zapinju.",
    mid: "Razgovor vas dijelom opisuje: šala, početak ili red u govoru znaju zapeti.",
    high: "Razgovor vas dobro opisuju rečenice o šali, početku i redu u govoru.",
  },
  "obrasci:Rutine": {
    low: "Čvrst red i prekid plana slabo vam mijenjaju dan.",
    mid: "Rutine vas dijelom opisuju: isti red drži, a prekid zna pokvariti dan.",
    high: "Rutine vas dobro opisuju. Isti red drži, a nenajavljen prekid pokvari dan.",
  },
  "obrasci:Osjetila": {
    low: "Zvuk, svjetlo i dodir slabo vas izbacuju iz onoga što radite.",
    mid: "Osjetila vas dijelom opisuju: buka, svjetlo ili tkanina znaju biti prejaki.",
    high: "Osjetila vas dobro opisuju. Podražaj brzo postane prejak i izbaci iz aktivnosti.",
  },
  "tijek:Društvo": {
    low: "Rečenice o društvu uglavnom nisu vrijedile ni ranije ni sada.",
    mid: "Dio rečenica o društvu vrijedi samo sada ili samo ranije.",
    high: "Rečenice o društvu drže i ranije i sada.",
  },
  "tijek:Jezik": {
    low: "Rečenice o govoru i prenesenom značenju uglavnom nisu vrijedile.",
    mid: "Dio rečenica o govoru vrijedi samo sada ili samo ranije.",
    high: "Rečenice o govoru i prenesenom značenju drže i ranije i sada.",
  },
  "tijek:Osjetila": {
    low: "Rečenice o buci, svjetlu i odjeći uglavnom nisu vrijedile.",
    mid: "Dio rečenica o osjetilima vrijedi samo sada ili samo ranije.",
    high: "Rečenice o buci, svjetlu i odjeći drže i ranije i sada.",
  },
  "tijek:Rutine": {
    low: "Rečenice o rasporedu i prekidu uglavnom nisu vrijedile.",
    mid: "Dio rečenica o rutinama vrijedi samo sada ili samo ranije.",
    high: "Rečenice o rasporedu i prekidu drže i ranije i sada.",
  },
  "raspolozenje:Volja": {
    low: "Volja je u zadnja dva tjedna držala. Dan i zanimanje nisu pali.",
    mid: "Volja je bila osjetno slabija. Dan, zanimanje ili obaveza znali su stati.",
    high: "Volja je bila teška. Dan prolazi bez nje, a i mala obaveza djeluje prevelika.",
  },
  "raspolozenje:Tijelo": {
    low: "San, jedenje i tempo uglavnom su ostali uobičajeni.",
    mid: "Tijelo je osjetno reagiralo: umor, san, jedenje ili sporiji tempo.",
    high: "Tijelo je bilo teško. Umor dođe prije dana, san ne odmori, tempo je sporiji.",
  },
  "tjeskoba:Briga": {
    low: "Briga se u zadnja dva tjedna dala zaustaviti.",
    mid: "Briga je bila osjetna. Ista misao se vrti ili dan čeka da nešto krene po zlu.",
    high: "Briga je bila teška. Teško je stati, i kad je stvar mala.",
  },
  "tjeskoba:Tijelo": {
    low: "Tijelo se u zadnja dva tjedna uglavnom smirilo.",
    mid: "Tijelo je ostajalo osjetno napeto: čeljust, trzaj, dah ili srce.",
    high: "Tijelo je bilo teško napeto i kad opasnosti nema.",
  },
  "san:Noć": {
    low: "Noć je u zadnja dva tjedna uglavnom držala.",
    mid: "Noć je bila osjetno kraća ili isprekidana.",
    high: "Noć je bila teška: kratka, isprekidana ili teško je zaspati.",
  },
  "san:Jutro": {
    low: "Jutro je uglavnom donijelo odmor.",
    mid: "Jutro je ostajalo osjetno teško i dan se vukao.",
    high: "Jutro nije odmorilo. Glava ostane teška kroz dan.",
  },
  "trauma:Tijelo": {
    low: "Tijelo se u zadnjem mjesecu uglavnom nije dizalo na podsjetnik.",
    mid: "Tijelo je bilo prisutno na oprezu: trzaj, noć ili oprez bez nove opasnosti.",
    high: "Tijelo je bilo jako prisutno. Podsjetnik uđe i kad je dan miran.",
  },
  "trauma:Sadašnjost": {
    low: "Sadašnjost je u zadnjem mjesecu uglavnom držala.",
    mid: "Podsjetnik je bio prisutan: izbjegavanje ili osjećaj da se nešto vraća.",
    high: "Sadašnjost je bila jako teška. Podsjetnik izbaci iz ovog trenutka.",
  },
};

const parentLines: Record<string, Trio> = {
  "paznja:Pažnja": {
    low: "Dijete uglavnom ostane na zadatku, a sitnice rjeđe promaknu.",
    mid: "Pažnja djeteta zna pobjeći sa zadatka, a sitnice ponekad promaknu.",
    high: "Pažnja djeteta često ode sa zadatka, a sitnice promaknu.",
  },
  "paznja:Nemir": {
    low: "Dijete uglavnom može sjediti i ostati na jednoj stvari.",
    mid: "Nemir se javlja povremeno: ustajanje, brz govor ili nemir iznutra.",
    high: "Nemir je čest. Djetetu je teško sjediti, stati ili ostati na jednoj stvari.",
  },
  "paznja:Impulzivnost": {
    low: "Odgovor uglavnom pričeka. Nagli rezovi su rijetki.",
    mid: "Odgovor ponekad krene prije kraja pitanja.",
    high: "Odgovor i odluka često krenu prije nego što dijete stane.",
  },
  "obrasci:Društvo": {
    low: "Rečenice o iscrpljenosti u društvu slabo opisuju dijete.",
    mid: "Dijete dijelom opisuju rečenice o društvu: zna se iscrpiti ili povući.",
    high: "Dijete dobro opisuju rečenice o iscrpljenosti u društvu i povlačenju.",
  },
  "obrasci:Komunikacija": {
    low: "Šala, početak razgovora i red u govoru slabo zapinju.",
    mid: "Dijete dijelom opisuju rečenice o razgovoru: šala, početak ili red znaju zapeti.",
    high: "Dijete dobro opisuju rečenice o šali, početku razgovora i redu u govoru.",
  },
  "obrasci:Rutine": {
    low: "Čvrst red i prekid plana slabo mijenjaju djetetov dan.",
    mid: "Dijete dijelom opisuju rečenice o rutinama: isti red drži, a prekid zna pokvariti dan.",
    high: "Dijete dobro opisuju rečenice o rutinama. Isti red drži, a prekid pokvari dan.",
  },
  "obrasci:Osjetila": {
    low: "Zvuk, svjetlo i dodir slabo izbacuju dijete iz onoga što radi.",
    mid: "Dijete dijelom opisuju rečenice o osjetilima: buka, svjetlo ili tkanina znaju biti prejaki.",
    high: "Dijete dobro opisuju rečenice o osjetilima. Podražaj brzo postane prejak.",
  },
  "tijek:Društvo": {
    low: "Rečenice o društvu uglavnom niste viđali ni prije ni sada.",
    mid: "Dio rečenica o društvu vrijedi uglavnom sada ili dok je dijete bilo mlađe.",
    high: "Rečenice o društvu držale su i prije i sada.",
  },
  "tijek:Jezik": {
    low: "Rečenice o govoru uglavnom niste viđali ni prije ni sada.",
    mid: "Dio rečenica o govoru vrijedi uglavnom sada ili dok je dijete bilo mlađe.",
    high: "Rečenice o govoru držale su i prije i sada.",
  },
  "tijek:Osjetila": {
    low: "Rečenice o buci, svjetlu i odjeći uglavnom niste viđali.",
    mid: "Dio rečenica o osjetilima vrijedi uglavnom sada ili dok je dijete bilo mlađe.",
    high: "Rečenice o buci, svjetlu i odjeći držale su i prije i sada.",
  },
  "tijek:Rutine": {
    low: "Rečenice o rasporedu i prekidu uglavnom niste viđali.",
    mid: "Dio rečenica o rutinama vrijedi uglavnom sada ili dok je dijete bilo mlađe.",
    high: "Rečenice o rasporedu i prekidu držale su i prije i sada.",
  },
  "san:Noć": {
    low: "Noć djeteta u zadnja dva tjedna uglavnom je držala.",
    mid: "Noć je bila osjetno kraća ili isprekidana.",
    high: "Noć je bila teška: kratka, isprekidana ili dijete teško zaspe.",
  },
  "san:Jutro": {
    low: "Jutro je uglavnom donijelo odmor.",
    mid: "Jutro ostane osjetno teško i dan se vuče.",
    high: "Jutro nije odmorilo dijete. Glava ostane teška kroz dan.",
  },
};

export function readingKind(slug: string): ReadingKind {
  if (
    slug === "obrasci" ||
    slug === "tijek" ||
    slug === "raspolozenje" ||
    slug === "tjeskoba" ||
    slug === "san" ||
    slug === "trauma"
  ) {
    return slug;
  }
  return "paznja";
}

export function parameterLabel(kind: ReadingKind, band: Band, parent = false) {
  if (kind === "san") {
    if (band === "low") return "Lako";
    if (band === "mid") return "Isprekidano";
    return "Teško";
  }
  if (kind === "trauma") {
    if (band === "low") return "Malo prisutno";
    if (band === "mid") return "Prisutno";
    return "Jako prisutno";
  }
  if (kind === "raspolozenje" || kind === "tjeskoba") {
    if (band === "low") return "Blago";
    if (band === "mid") return "Osjetno";
    return "Teško";
  }
  if (kind === "obrasci") {
    if (band === "low") return "Slabo opisuje";
    if (band === "mid") return "Dijelom opisuje";
    return "Jako opisuje";
  }
  if (kind === "tijek") {
    if (band === "low") return parent ? "Uglavnom nije viđeno" : "Uglavnom nije vrijedilo";
    if (band === "mid") return "U jednom razdoblju";
    return parent ? "I prije i sada" : "I ranije i sada";
  }
  if (band === "low") return "Slabo izraženo";
  if (band === "mid") return "Umjereno izraženo";
  return "Izraženo";
}

function named(names: string[]) {
  const words = names.map((name) => name.toLocaleLowerCase("hr"));
  if (words.length <= 1) return words[0] ?? "";
  return `${words.slice(0, -1).join(", ")} i ${words[words.length - 1]}`;
}

function summaryFor(kind: ReadingKind, parameters: ParameterView[], parent: boolean) {
  const high = parameters.filter((item) => bandFor(item.ratio) === "high").map((item) => item.name);
  const mid = parameters.filter((item) => bandFor(item.ratio) === "mid").map((item) => item.name);
  const who = parent ? "Kod djeteta" : "U odgovorima";
  if (kind === "paznja") {
    if (high.length) return `${who} se najviše ponavlja: ${named(high)}.`;
    if (mid.length) return `${who} se povremeno pojavljuje: ${named(mid)}.`;
    return parent
      ? "Nijedno područje ne strši. Kod djeteta su te situacije uglavnom rijetke."
      : "Nijedno područje ne strši. Situacije su uglavnom rijetke.";
  }
  if (kind === "obrasci") {
    if (high.length) return parent ? `Dijete najbliže opisuju: ${named(high)}.` : `Najbliže vas opisuju: ${named(high)}.`;
    if (mid.length) return parent ? `Dijete dijelom opisuju: ${named(mid)}.` : `Dijelom vas opisuju: ${named(mid)}.`;
    return parent ? "Rečenice uglavnom ne opisuju dijete." : "Rečenice vas uglavnom ne opisuju.";
  }
  if (kind === "tijek") {
    if (high.length) return parent ? `I prije i sada drže: ${named(high)}.` : `I ranije i sada drže: ${named(high)}.`;
    if (mid.length) return `U jednom razdoblju drže: ${named(mid)}.`;
    return parent
      ? "Rečenice uglavnom nisu viđene ni prije ni sada."
      : "Rečenice uglavnom nisu vrijedile ni ranije ni sada.";
  }
  if (kind === "san") {
    const who = parent ? "San djeteta" : "San";
    if (high.length) return `${who} je u zadnja dva tjedna bio težak. To zna podići zbroj pažnje. Nije dijagnoza poremećaja spavanja.`;
    if (mid.length) return `${who} je u zadnja dva tjedna bio isprekidan. To zna podići zbroj pažnje. Nije dijagnoza poremećaja spavanja.`;
    return parent
      ? "San djeteta u zadnja dva tjedna uglavnom je držao. Nije dijagnoza poremećaja spavanja."
      : "San u zadnja dva tjedna uglavnom je držao. Nije dijagnoza poremećaja spavanja.";
  }
  if (kind === "trauma") {
    if (high.length) return `U zadnjem mjesecu jako je prisutno: ${named(high)}. Ovo nije dijagnoza traume.`;
    if (mid.length) return `U zadnjem mjesecu prisutno je: ${named(mid)}. Ovo nije dijagnoza traume.`;
    return "U zadnjem mjesecu podsjetnik je malo prisutan. Ovo nije dijagnoza traume.";
  }
  const caveat = kind === "raspolozenje" ? " Ovo nije dijagnoza depresije." : " Ovo nije dijagnoza anksioznog poremećaja.";
  if (high.length) return `U zadnja dva tjedna teže je bilo ovdje: ${named(high)}.${caveat}`;
  if (mid.length) return `Osjetno je bilo ovdje: ${named(mid)}.${caveat}`;
  return `U zadnja dva tjedna nijedno područje nije bilo teško.${caveat}`;
}

export function sleepBesideAttention(band: Band, parent = false) {
  if (band === "low") return "";
  const who = parent ? "San djeteta" : "San";
  const how = band === "high" ? "bio težak" : "bio isprekidan";
  return `${who} je u zadnja dva tjedna ${how}. To zna podići zbroj pažnje.`;
}

export function moduleReading(questionnaire: Questionnaire, score: ModuleScore, parent = false): ModuleReading {
  const kind = readingKind(questionnaire.slug);
  const parameters = score.domains.map((domain) => {
    const ratio = domain.max === 0 ? 0 : domain.points / domain.max;
    const band = bandFor(ratio);
    const key = `${questionnaire.slug}:${domain.domain}`;
    const table = parent ? parentLines : selfLines;
    const sentence = table[key]?.[band] ?? selfLines[key]?.[band] ?? "";
    return {
      name: domain.domain,
      points: domain.points,
      max: domain.max,
      ratio,
      label: parameterLabel(kind, band, parent),
      sentence,
    };
  });
  return {
    label: parameterLabel(kind, score.band, parent),
    summary: summaryFor(kind, parameters, parent),
    parameters,
  };
}

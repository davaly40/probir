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
    low: "Pažnju uglavnom zadržite na zadatku, a sitne pogreške su rjeđe.",
    mid: "Pažnja ponekad ode sa zadatka koji vas ne zanima, a sitne pogreške se potkradu.",
    high: "Pažnja često ode sa zadatka, a sitne pogreške se potkradu. Ovo područje najviše diže rezultat.",
  },
  "paznja:Nemir": {
    low: "Tijelo i govor uglavnom mogu mirovati, i kad dan dugo traje.",
    mid: "Nemir se javlja povremeno, iznutra ili kao ustajanje i brz govor.",
    high: "Nemir je čest. Teško je sjediti, stati ili ostati na jednoj stvari.",
  },
  "paznja:Impulzivnost": {
    low: "Odgovor uglavnom pričeka. Nagle odluke su rijetke.",
    mid: "Odgovor ponekad krene prije kraja rečenice, ili odluka dođe naglo.",
    high: "Odgovor i odluka često krenu prije nego što stignete stati.",
  },
  "obrasci:Društvo": {
    low: "Rečenice o iscrpljenosti u društvu slabo vas opisuju.",
    mid: "Rečenice o društvu dijelom vas opisuju: društvo zna iscrpiti ili tražiti da se povučete.",
    high: "Rečenice o iscrpljenosti u društvu i povlačenju dobro vas opisuju.",
  },
  "obrasci:Komunikacija": {
    low: "Šala, početak razgovora i red u govoru rijetko vam zapnu.",
    mid: "Rečenice o razgovoru dijelom vas opisuju: šala, početak ili red u govoru znaju zapeti.",
    high: "Rečenice o šali, početku razgovora i redu u govoru dobro vas opisuju.",
  },
  "obrasci:Rutine": {
    low: "Čvrst redoslijed i prekid plana malo vam mijenjaju dan.",
    mid: "Rečenice o rutinama dijelom vas opisuju: isti red drži dan, a prekid ga zna pokvariti.",
    high: "Rečenice o rutinama dobro vas opisuju. Isti red drži dan, a nenajavljen prekid ga pokvari.",
  },
  "obrasci:Osjetila": {
    low: "Zvuk, svjetlo i dodir rijetko vas izbace iz onoga što radite.",
    mid: "Rečenice o osjetilima dijelom vas opisuju: buka, svjetlo ili tkanina znaju biti prejaki.",
    high: "Rečenice o osjetilima dobro vas opisuju. Zvuk, svjetlo ili dodir brzo postanu prejaki.",
  },
  "tijek:Društvo": {
    low: "Rečenice o društvu uglavnom nisu vrijedile ni ranije ni sada.",
    mid: "Dio rečenica o društvu vrijedi samo sada ili samo ranije.",
    high: "Rečenice o društvu vrijede i ranije i sada.",
  },
  "tijek:Jezik": {
    low: "Rečenice o govoru i prenesenom značenju uglavnom nisu vrijedile.",
    mid: "Dio rečenica o govoru vrijedi samo sada ili samo ranije.",
    high: "Rečenice o govoru i prenesenom značenju vrijede i ranije i sada.",
  },
  "tijek:Osjetila": {
    low: "Rečenice o buci, svjetlu i odjeći uglavnom nisu vrijedile.",
    mid: "Dio rečenica o osjetilima vrijedi samo sada ili samo ranije.",
    high: "Rečenice o buci, svjetlu i odjeći vrijede i ranije i sada.",
  },
  "tijek:Rutine": {
    low: "Rečenice o rasporedu i prekidu uglavnom nisu vrijedile.",
    mid: "Dio rečenica o rutinama vrijedi samo sada ili samo ranije.",
    high: "Rečenice o rasporedu i prekidu vrijede i ranije i sada.",
  },
  "raspolozenje:Volja": {
    low: "U zadnja dva tjedna volja je uglavnom bila tu. Dan i ono što vas zanima nisu stali.",
    mid: "Volja je bila osjetno slabija. Dan, zanimanje ili obaveza znali su zapeti.",
    high: "Volja je bila slaba. Dan prolazi bez nje, a i mala obaveza djeluje prevelika.",
  },
  "raspolozenje:Tijelo": {
    low: "San, jedenje i tempo uglavnom su ostali uobičajeni.",
    mid: "Tijelo je osjetno reagiralo: umor, san, jedenje ili sporiji tempo.",
    high: "Tijelo je bilo teško. Umor dođe prije nego što dan počne, san ne odmori, a tempo je sporiji.",
  },
  "tjeskoba:Briga": {
    low: "Brigu ste u zadnja dva tjedna uglavnom mogli zaustaviti.",
    mid: "Briga je bila osjetna. Ista misao se vrti ili dan čeka da nešto krene loše.",
    high: "Briga je bila teška. Teško ju je zaustaviti, i kad je stvar mala.",
  },
  "tjeskoba:Tijelo": {
    low: "Tijelo se u zadnja dva tjedna uglavnom smirilo.",
    mid: "Tijelo je ostajalo osjetno napeto: čeljust, trzanje, dah ili rad srca.",
    high: "Tijelo je bilo jako napeto i kad opasnosti nema.",
  },
  "san:Noć": {
    low: "Spavanje je u zadnja dva tjedna uglavnom bilo mirno.",
    mid: "Noć je bila osjetno kraća ili isprekidana.",
    high: "Noć je bila teška: kratka, isprekidana ili teško je zaspati.",
  },
  "san:Jutro": {
    low: "Jutro je uglavnom donijelo odmor.",
    mid: "Jutro je ostajalo osjetno teško i dan se vukao.",
    high: "Jutro nije donijelo odmor. Glava ostane teška kroz dan.",
  },
  "trauma:Tijelo": {
    low: "Tijelo u zadnjem mjesecu uglavnom nije reagiralo na podsjetnik.",
    mid: "Tijelo je bilo na oprezu: trzanje, nemirna noć ili oprez iako nove opasnosti nema.",
    high: "Tijelo je jako reagiralo. Podsjetnik dođe i kad je dan miran.",
  },
  "trauma:Sadašnjost": {
    low: "U zadnjem mjesecu uglavnom ste ostajali u trenutku u kojem jeste.",
    mid: "Podsjetnik je bio prisutan: izbjegavali ste nešto ili ste imali osjećaj da se to vraća.",
    high: "Teško je ostati u trenutku. Podsjetnik vas izbaci iz onoga što radite.",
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
    low: "Odgovor uglavnom pričeka. Nagle odluke su rijetke.",
    mid: "Odgovor ponekad krene prije kraja pitanja.",
    high: "Odgovor i odluka često krenu prije nego što dijete stane.",
  },
  "obrasci:Društvo": {
    low: "Rečenice o iscrpljenosti u društvu slabo opisuju dijete.",
    mid: "Rečenice o društvu dijelom opisuju dijete: zna se iscrpiti ili povući.",
    high: "Rečenice o iscrpljenosti u društvu i povlačenju dobro opisuju dijete.",
  },
  "obrasci:Komunikacija": {
    low: "Šala, početak razgovora i red u govoru rijetko zapnu.",
    mid: "Rečenice o razgovoru dijelom opisuju dijete: šala, početak ili red znaju zapeti.",
    high: "Rečenice o šali, početku razgovora i redu u govoru dobro opisuju dijete.",
  },
  "obrasci:Rutine": {
    low: "Čvrst redoslijed i prekid plana malo mijenjaju djetetov dan.",
    mid: "Rečenice o rutinama dijelom opisuju dijete: isti red drži dan, a prekid ga zna pokvariti.",
    high: "Rečenice o rutinama dobro opisuju dijete. Isti red drži dan, a prekid ga pokvari.",
  },
  "obrasci:Osjetila": {
    low: "Zvuk, svjetlo i dodir rijetko izbace dijete iz onoga što radi.",
    mid: "Rečenice o osjetilima dijelom opisuju dijete: buka, svjetlo ili tkanina znaju biti prejaki.",
    high: "Rečenice o osjetilima dobro opisuju dijete. Zvuk, svjetlo ili dodir brzo postanu prejaki.",
  },
  "tijek:Društvo": {
    low: "Rečenice o društvu uglavnom niste viđali ni prije ni sada.",
    mid: "Dio rečenica o društvu vrijedi uglavnom sada ili dok je dijete bilo mlađe.",
    high: "Rečenice o društvu vrijedile su i prije i sada.",
  },
  "tijek:Jezik": {
    low: "Rečenice o govoru uglavnom niste viđali ni prije ni sada.",
    mid: "Dio rečenica o govoru vrijedi uglavnom sada ili dok je dijete bilo mlađe.",
    high: "Rečenice o govoru vrijedile su i prije i sada.",
  },
  "tijek:Osjetila": {
    low: "Rečenice o buci, svjetlu i odjeći uglavnom niste viđali.",
    mid: "Dio rečenica o osjetilima vrijedi uglavnom sada ili dok je dijete bilo mlađe.",
    high: "Rečenice o buci, svjetlu i odjeći vrijedile su i prije i sada.",
  },
  "tijek:Rutine": {
    low: "Rečenice o rasporedu i prekidu uglavnom niste viđali.",
    mid: "Dio rečenica o rutinama vrijedi uglavnom sada ili dok je dijete bilo mlađe.",
    high: "Rečenice o rasporedu i prekidu vrijedile su i prije i sada.",
  },
  "san:Noć": {
    low: "Spavanje djeteta u zadnja dva tjedna uglavnom je bilo mirno.",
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
      ? "Nijedno područje se ne ističe. Kod djeteta su te situacije uglavnom rijetke."
      : "Nijedno područje se ne ističe. Situacije su uglavnom rijetke.";
  }
  if (kind === "obrasci") {
    if (high.length) return parent ? `Dijete najbliže opisuju: ${named(high)}.` : `Najbliže vas opisuju: ${named(high)}.`;
    if (mid.length) return parent ? `Dijete dijelom opisuju: ${named(mid)}.` : `Dijelom vas opisuju: ${named(mid)}.`;
    return parent ? "Rečenice uglavnom ne opisuju dijete." : "Rečenice vas uglavnom ne opisuju.";
  }
  if (kind === "tijek") {
    if (high.length) return parent ? `I prije i sada vrijede: ${named(high)}.` : `I ranije i sada vrijede: ${named(high)}.`;
    if (mid.length) return `U jednom razdoblju vrijede: ${named(mid)}.`;
    return parent
      ? "Rečenice uglavnom nisu viđene ni prije ni sada."
      : "Rečenice uglavnom nisu vrijedile ni ranije ni sada.";
  }
  if (kind === "san") {
    const who = parent ? "San djeteta" : "San";
    if (high.length) return `${who} je u zadnja dva tjedna bio težak. To može povisiti rezultat pažnje. Nije dijagnoza poremećaja spavanja.`;
    if (mid.length) return `${who} je u zadnja dva tjedna bio isprekidan. To može povisiti rezultat pažnje. Nije dijagnoza poremećaja spavanja.`;
    return parent
      ? "San djeteta u zadnja dva tjedna uglavnom je bio miran. Nije dijagnoza poremećaja spavanja."
      : "San u zadnja dva tjedna uglavnom je bio miran. Nije dijagnoza poremećaja spavanja.";
  }
  if (kind === "trauma") {
    if (high.length) return `U zadnjem mjesecu jako je prisutno: ${named(high)}. Ovo nije dijagnoza traume.`;
    if (mid.length) return `U zadnjem mjesecu prisutno je: ${named(mid)}. Ovo nije dijagnoza traume.`;
    return "U zadnjem mjesecu podsjetnik na teško iskustvo malo je prisutan. Ovo nije dijagnoza traume.";
  }
  const caveat = kind === "raspolozenje" ? " Ovo nije dijagnoza depresije." : " Ovo nije dijagnoza anksioznog poremećaja.";
  if (high.length) return `U zadnja dva tjedna teže je bilo u ovim područjima: ${named(high)}.${caveat}`;
  if (mid.length) return `Osjetno je bilo u ovim područjima: ${named(mid)}.${caveat}`;
  return `U zadnja dva tjedna nijedno područje nije bilo teško.${caveat}`;
}

export function sleepBesideAttention(band: Band, parent = false) {
  if (band === "low") return "";
  const who = parent ? "San djeteta" : "San";
  const how = band === "high" ? "bio težak" : "bio isprekidan";
  return `${who} je u zadnja dva tjedna ${how}. To može povisiti rezultat pažnje.`;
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

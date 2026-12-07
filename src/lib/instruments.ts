export type ScaleOption = {
  key: string;
  label: string;
  points: number;
};

export type Item = {
  id: string;
  domain: string;
  text: string;
  reverse?: boolean;
  ask?: string;
};

export type Questionnaire = {
  slug: string;
  code: string;
  name: string;
  gloss: string;
  minutes: number;
  scale: ScaleOption[];
  items: Item[];
};

export const questionnaires: Questionnaire[] = [
  {
    slug: "paznja",
    code: "PAZ",
    name: "Pažnja i impulzivnost",
    gloss: "Koliko često u zadnjih šest mjeseci",
    minutes: 6,
    scale: [
      { key: "0", label: "Nikada", points: 0 },
      { key: "1", label: "Rijetko", points: 1 },
      { key: "2", label: "Ponekad", points: 2 },
      { key: "3", label: "Često", points: 3 },
      { key: "4", label: "Vrlo često", points: 4 },
    ],
    items: [
      { id: "p1", domain: "Pažnja", text: "Teško mi je zadržati pažnju na zadatku koji me ne zanima." },
      { id: "p2", domain: "Pažnja", text: "U razgovoru izgubim nit i moram pitati što je netko upravo rekao." },
      { id: "p3", domain: "Pažnja", text: "Odlazim od započetog posla prije nego što ga završim." },
      { id: "p4", domain: "Pažnja", text: "U radu mi ostanu pogreške jer mi sitnice promaknu." },
      { id: "p5", domain: "Pažnja", text: "Teško mi je rasporediti obaveze kroz dan." },
      { id: "p6", domain: "Pažnja", text: "Odgađem posao koji traži dulju usredotočenost." },
      { id: "p7", domain: "Nemir", text: "Teško mi je sjediti mirno na sastanku ili predavanju." },
      { id: "p8", domain: "Nemir", text: "Osjećam nutarnji nemir i kad izvana izgledam mirno." },
      { id: "p9", domain: "Nemir", text: "Često mijenjam položaj ili ustajem iako to nije potrebno." },
      { id: "p10", domain: "Nemir", text: "Govorim brže nego što sugovornik može pratiti." },
      { id: "p11", domain: "Nemir", text: "Teško mi je opustiti se u slobodno vrijeme." },
      { id: "p12", domain: "Nemir", text: "U isto vrijeme započinjem više stvari." },
      { id: "p13", domain: "Impulzivnost", text: "Odgovaram prije nego što čujem cijelo pitanje." },
      { id: "p14", domain: "Impulzivnost", text: "Prekidam druge ili dovršavam njihove rečenice." },
      { id: "p15", domain: "Impulzivnost", text: "Odluke donesem naglo, a kasnije ih požalim." },
      { id: "p16", domain: "Impulzivnost", text: "Teško podnosim čekanje u redu." },
      { id: "p17", domain: "Impulzivnost", text: "Kažem nešto bez namjere, a tek onda vidim da je bilo oštro." },
      { id: "p18", domain: "Impulzivnost", text: "Teško stanem kad me neka aktivnost jako privuče." },
    ],
  },
  {
    slug: "obrasci",
    code: "OBR",
    name: "Trenutni obrasci",
    gloss: "Koliko rečenica opisuje sada",
    minutes: 8,
    scale: [
      { key: "3", label: "Potpuno se slažem", points: 3 },
      { key: "2", label: "Donekle se slažem", points: 2 },
      { key: "1", label: "Donekle se ne slažem", points: 1 },
      { key: "0", label: "Potpuno se ne slažem", points: 0 },
    ],
    items: [
      { id: "o1", domain: "Društvo", text: "Društveni događaj me iscrpi i kad mi je društvo ugodno." },
      { id: "o2", domain: "Društvo", text: "U novom društvu brzo shvatim kako se ponašati.", reverse: true },
      { id: "o3", domain: "Društvo", text: "Naporan mi je kratak razgovor ni o čemu jer ne znam što se očekuje." },
      { id: "o4", domain: "Društvo", text: "Radije provodim vrijeme sam nego u skupini." },
      { id: "o5", domain: "Društvo", text: "Teško prepoznam što druga osoba osjeća iz izraza lica." },
      { id: "o6", domain: "Komunikacija", text: "Šalu ili ironiju često shvatim doslovno." },
      { id: "o7", domain: "Komunikacija", text: "Teško mi je započeti razgovor." },
      { id: "o8", domain: "Komunikacija", text: "Prirodno mi je gledati u oči.", reverse: true },
      { id: "o9", domain: "Komunikacija", text: "U razgovoru ne znam kada je red da ja govorim." },
      { id: "o10", domain: "Komunikacija", text: "Nakon razgovora dugo analiziram je li nešto rečeno pogrešno." },
      { id: "o11", domain: "Rutine", text: "Promjena plana mi ne predstavlja osobit problem.", reverse: true },
      { id: "o12", domain: "Rutine", text: "Imam čvrste rutine i teško ih mijenjam." },
      { id: "o13", domain: "Rutine", text: "Interes me zaokupi toliko da zaboravim na vrijeme ili obrok." },
      { id: "o14", domain: "Rutine", text: "Volim raditi stvari uvijek istim redom." },
      { id: "o15", domain: "Rutine", text: "Neočekivani prekid pokvari mi ostatak dana." },
      { id: "o16", domain: "Osjetila", text: "Zvuk, svjetlo ili tkanina brzo me preopterete." },
      { id: "o17", domain: "Osjetila", text: "Primijetim detalje koje ljudi oko mene ne vide." },
      { id: "o18", domain: "Osjetila", text: "Miris ili dodir zna biti nepodnošljiv i kad je drugima blag." },
      { id: "o19", domain: "Osjetila", text: "Teško isključim pozadinsku buku." },
      { id: "o20", domain: "Osjetila", text: "Jak zvuk, svjetlo ili miris izbace me iz onoga što radim, i treba mi pauza." },
    ],
  },
  {
    slug: "tijek",
    code: "TIJ",
    name: "Obrasci kroz život",
    gloss: "Kad je obrazac vrijedio: ranije, sada ili oboje",
    minutes: 7,
    scale: [
      { key: "never", label: "Nikada", points: 0 },
      { key: "now", label: "Samo sada", points: 1 },
      { key: "past", label: "Samo ranije", points: 1 },
      { key: "always", label: "I ranije i sada", points: 2 },
    ],
    items: [
      { id: "t1", domain: "Društvo", text: "U društvu mi je drukčije nego vršnjacima." },
      { id: "t2", domain: "Društvo", text: "Druženje s drugima teže mi je od boravka u miru." },
      { id: "t3", domain: "Društvo", text: "Prijateljstva su mi rijetka ili kratka." },
      { id: "t4", domain: "Društvo", text: "Nije mi jasno zašto se netko na mene ljuti." },
      { id: "t5", domain: "Jezik", text: "Drugi moj govor doživljavaju kao prebrz ili pretih." },
      { id: "t6", domain: "Jezik", text: "Poslovice i preneseno značenje trebaju mi objašnjenje." },
      { id: "t7", domain: "Jezik", text: "Teško mi je započeti razgovor s nepoznatom osobom." },
      { id: "t8", domain: "Jezik", text: "Često me mole da dođem na stvar." },
      { id: "t9", domain: "Osjetila", text: "Obična odjeća me grebe ili steže." },
      { id: "t10", domain: "Osjetila", text: "Buka učionice ili ureda brzo me iscrpljuje." },
      { id: "t11", domain: "Osjetila", text: "Jako svjetlo me boli ili živcira." },
      { id: "t12", domain: "Osjetila", text: "Uzorci i detalji lako mi upadnu u oči prije drugih." },
      { id: "t13", domain: "Rutine", text: "Isti raspored dana me smiruje." },
      { id: "t14", domain: "Rutine", text: "Premještanje mojih stvari bez najave me uznemiri." },
      { id: "t15", domain: "Rutine", text: "Uski interesi znaju me zaokupiti satima." },
      { id: "t16", domain: "Rutine", text: "Neočekivan posjet ili poziv pokvari mi dan." },
    ],
  },
];

const twoWeekScale: ScaleOption[] = [
  { key: "0", label: "Nije bilo tako", points: 0 },
  { key: "1", label: "Bilo je nekoliko dana", points: 1 },
  { key: "2", label: "Bilo je većinu dana", points: 2 },
  { key: "3", label: "Bilo je gotovo stalno", points: 3 },
];

export const moodQuestionnaires: Questionnaire[] = [
  {
    slug: "raspolozenje",
    code: "RAS",
    name: "Raspoloženje",
    gloss: "Težina raspoloženja u zadnja dva tjedna",
    minutes: 4,
    scale: twoWeekScale,
    items: [
      { id: "d1", domain: "Volja", text: "Dan prolazi bez volje, i kad nema velikog razloga." },
      { id: "d2", domain: "Volja", text: "Ono što me inače zanima više me ne zanima." },
      { id: "d3", domain: "Volja", text: "Gledam se oštrije nego drugu osobu u istoj situaciji." },
      { id: "d4", domain: "Volja", text: "Sve djeluje preteško, i kad je obaveza mala." },
      { id: "d5", domain: "Tijelo", text: "Umor dođe prije nego što dan zatraži išta." },
      { id: "d6", domain: "Tijelo", text: "San je prekratak, isprekidan ili predug, a jutro ne odmori." },
      { id: "d7", domain: "Tijelo", text: "Jedenje se pomakne: ili jedva, ili više nego što mi treba." },
      { id: "d8", domain: "Tijelo", text: "Korak, govor ili odluka idu sporije nego što mi je inače." },
    ],
  },
  {
    slug: "tjeskoba",
    code: "TJE",
    name: "Tjeskoba",
    gloss: "Jačina tjeskobe u zadnja dva tjedna",
    minutes: 4,
    scale: twoWeekScale,
    items: [
      { id: "z1", domain: "Briga", text: "Briga krene i teško je zaustaviti, i kad je stvar mala." },
      { id: "z2", domain: "Briga", text: "Ista briga se vrti i kad radim nešto drugo." },
      { id: "z3", domain: "Briga", text: "Čekam da nešto krene po zlu, iako nemam jasan razlog." },
      { id: "z4", domain: "Briga", text: "Odgovori prema ljudima postanu oštriji jer je napetost već tu." },
      { id: "z5", domain: "Tijelo", text: "Čeljust, ramena ili trbuh ostanu napeti i kad sjedim." },
      { id: "z6", domain: "Tijelo", text: "Teško se smirim i kad je dan gotov." },
      { id: "z7", domain: "Tijelo", text: "Lako me trgne zvuk, poruka ili tuđi korak." },
      { id: "z8", domain: "Tijelo", text: "Dah postane plitak ili srce brže, a opasnosti nema." },
    ],
  },
];

export const moodOrder = moodQuestionnaires.map((item) => item.slug);

export function isMoodSlug(slug: string | undefined) {
  return moodOrder.includes(slug ?? "");
}

const monthScale: ScaleOption[] = [
  { key: "0", label: "Nije bilo tako", points: 0 },
  { key: "1", label: "Bilo je nekoliko dana", points: 1 },
  { key: "2", label: "Bilo je većinu dana", points: 2 },
  { key: "3", label: "Bilo je gotovo stalno", points: 3 },
];

const styleScale: ScaleOption[] = [
  { key: "0", label: "Nije o meni", points: 0 },
  { key: "1", label: "Dijelom", points: 1 },
  { key: "2", label: "Uglavnom", points: 2 },
  { key: "3", label: "Da, to sam ja", points: 3 },
];

export const sleepQuestionnaire: Questionnaire = {
  slug: "san",
  code: "SAN",
  name: "San",
  gloss: "Zadnja dva tjedna. Loš san može povisiti rezultat pažnje.",
  minutes: 2,
  scale: twoWeekScale,
  items: [
    { id: "s1", domain: "Noć", text: "Noć je kratka ili se prekine i kad tijelo želi spavati." },
    { id: "s2", domain: "Noć", text: "Dugo mi treba da zaspim, i kad je dan već gotov." },
    { id: "s3", domain: "Jutro", text: "Jutro krene kao da odmora nije bilo." },
    { id: "s4", domain: "Jutro", text: "Kroz dan umor ostane jer noć nije bila odmor." },
  ],
};

export const traumaQuestionnaire: Questionnaire = {
  slug: "trauma",
  code: "TRM",
  name: "Trauma",
  gloss: "Zadnji mjesec, osoba o sebi od šesnaeste godine.",
  minutes: 3,
  scale: monthScale,
  items: [
    { id: "x1", domain: "Tijelo", text: "Nešto što me jako pogodilo i dalje mi uđe u tijelo, i kad je dan miran." },
    { id: "x2", domain: "Tijelo", text: "Noć se prekine slikom ili trzajem, bez novog razloga." },
    { id: "x3", domain: "Tijelo", text: "Na oprezu sam i kad znam da opasnosti nema." },
    { id: "x4", domain: "Sadašnjost", text: "Izbjegavam mjesto, miris ili razgovor koji to prizovu." },
    { id: "x5", domain: "Sadašnjost", text: "Teško ostanem u ovom trenutku kad me nešto podsjeti." },
    { id: "x6", domain: "Sadašnjost", text: "Osjećaj da se to događa opet dođe iako sam na sigurnom." },
  ],
};

export const styleQuestionnaire: Questionnaire = {
  slug: "stil",
  code: "OSN",
  name: "Osobnost",
  gloss: "Pet crta. Opis načina, nije poremećaj.",
  minutes: 6,
  scale: styleScale,
  items: [
    {
      id: "f1",
      domain: "Otvorenost",
      ask: "Volite li isprobati nov način, ili ostanete pri starom dok radi.",
      text: "Kad se pojavi nov način rada, prvo ga isprobam.",
    },
    {
      id: "f2",
      domain: "Otvorenost",
      ask: "Držite li se poznatog alata, rute ili recepta i kad postoji drugi.",
      text: "Novi alat, rutu ili recept uzmem tek kad stari više ne radi.",
      reverse: true,
    },
    {
      id: "f3",
      domain: "Otvorenost",
      ask: "Zanimaju li vas pitanja i ideje i kad od njih nema odmah koristi.",
      text: "Zanimaju me pitanja i ideje koje nemaju odmah praktičnu svrhu.",
    },
    {
      id: "f4",
      domain: "Otvorenost",
      ask: "Umore li vas razgovori o idejama, umjetnosti ili zamišljenim situacijama.",
      text: "Razgovor o idejama, umjetnosti ili zamišljenoj situaciji brzo me umori.",
      reverse: true,
    },
    {
      id: "f5",
      domain: "Savjesnost",
      ask: "Zatvarate li započeto prije nego što otvorite novo.",
      text: "Započeti zadatak dovedem do kraja prije novog.",
    },
    {
      id: "f6",
      domain: "Savjesnost",
      ask: "Sređujete li rokove unaprijed ili tek kad stignu.",
      text: "Rokove i stvari sredim kad dođu na red, bez liste unaprijed.",
      reverse: true,
    },
    {
      id: "f7",
      domain: "Savjesnost",
      ask: "Imaju li stvari i dogovori svoje mjesto, da ih ne držite samo u glavi.",
      text: "Stvari, rokovi i dogovori imaju svoje mjesto i vrate se tamo.",
    },
    {
      id: "f8",
      domain: "Savjesnost",
      ask: "Krećete li u posao prije plana, pa red ostavite za kasnije.",
      text: "Počnem raditi prije nego što sredim plan.",
      reverse: true,
    },
    {
      id: "f9",
      domain: "Druželjubivost",
      ask: "Vraća li vas društvo nakon napornog dana ili vas isprazni.",
      text: "Društvo me nakon napornog dana vrati, ne isprazni.",
    },
    {
      id: "f10",
      domain: "Druželjubivost",
      ask: "Trebate li nakon druženja dulju tišinu, i kad je veče bilo lijepo.",
      text: "Nakon druženja trebam dulju tišinu da se vratim sebi.",
      reverse: true,
    },
    {
      id: "f11",
      domain: "Druželjubivost",
      ask: "Lakše li vam je razgovarati nego sjediti u tišini s ljudima.",
      text: "Lakše mi je razgovarati s ljudima nego sjediti s njima u tišini.",
    },
    {
      id: "f12",
      domain: "Druželjubivost",
      ask: "Ide li vam isti posao lakše sami nego među ljudima.",
      text: "Isti posao lakše zatvorim sam nego među ljudima.",
      reverse: true,
    },
    {
      id: "f13",
      domain: "Susretljivost",
      ask: "U neslaganju prvo smirujete ton ili odmah kažete oštro.",
      text: "U neslaganju prvo spustim ton, pa onda kažem što mislim.",
    },
    {
      id: "f14",
      domain: "Susretljivost",
      ask: "Kažete li točno što mislite i kad bi blaži ton prošao bez sukoba.",
      text: "Kažem točno što mislim, i kad bi blaži ton prošao bez sukoba.",
      reverse: true,
    },
    {
      id: "f15",
      domain: "Susretljivost",
      ask: "Uspori li vas tuđa teška situacija i kad vas se izravno ne tiče.",
      text: "Tuđa teška situacija me uspori, i kad me se izravno ne tiče.",
    },
    {
      id: "f16",
      domain: "Susretljivost",
      ask: "U sporu ostanete li samo pri stvari i ostavite osjećaj sa strane.",
      text: "U sporu ostanem pri stvari i ne ulazim u to kako se tko osjeća.",
      reverse: true,
    },
    {
      id: "f17",
      domain: "Smirenost",
      ask: "Vraćate li se u mir prije nego što je problem riješen.",
      text: "Kad dan krene loše, smirim se prije nego što sve riješim.",
    },
    {
      id: "f18",
      domain: "Smirenost",
      ask: "Ostane li sitnica u vama satima nakon što je prošla.",
      text: "Sitnica me drži u napetosti i satima nakon što je prošla.",
      reverse: true,
    },
    {
      id: "f19",
      domain: "Smirenost",
      ask: "Možete li nakon kritike napraviti sljedeći korak.",
      text: "Kritiku primim, a sljedeći korak ipak napravim.",
    },
    {
      id: "f20",
      domain: "Smirenost",
      ask: "Ostane li briga i kad ste stvar već riješili ili odgovorili.",
      text: "Briga ostane i nakon odgovora ili rješenja.",
      reverse: true,
    },
  ],
};

export const sideQuestionnaires = [sleepQuestionnaire, traumaQuestionnaire, styleQuestionnaire];

export function isStyleSlug(slug: string | undefined) {
  return slug === "stil";
}

export const reactionModule = {
  slug: "reakcija",
  code: "GNG",
  name: "Test reakcije",
  gloss: "Brzina dodira i zaustavljanje",
  minutes: 3,
  trials: 40,
};

export const moduleOrder = [
  ...questionnaires.map((item) => item.slug),
  reactionModule.slug,
];

export function getQuestionnaire(slug: string | undefined): Questionnaire | undefined {
  return (
    questionnaires.find((item) => item.slug === slug) ??
    moodQuestionnaires.find((item) => item.slug === slug) ??
    sideQuestionnaires.find((item) => item.slug === slug)
  );
}

export function moduleMeasure(slug: string, parent = false) {
  if (slug === "paznja") {
    return parent
      ? "Mjeri koliko često u zadnjih šest mjeseci vidite probleme s pažnjom, nemirom i naglim odgovorom."
      : "Mjeri koliko često se u zadnjih šest mjeseci javljaju problemi s pažnjom, nemirom i naglim odgovorom.";
  }
  if (slug === "obrasci") {
    return parent
      ? "Mjeri koliko rečenice o društvu, razgovoru, rutinama i osjetilima opisuju dijete sada. Viši zbroj znači jače slaganje."
      : "Mjeri koliko vas rečenice o društvu, razgovoru, rutinama i osjetilima opisuju sada. Viši zbroj znači jače slaganje.";
  }
  if (slug === "tijek") {
    return parent
      ? "Mjeri kad ste obrazac viđali, ne koliko često. Viši zbroj znači da više rečenica vrijedi i prije i sada."
      : "Mjeri kad je obrazac vrijedio, ne koliko često. Viši zbroj znači da više rečenica vrijedi i ranije i sada.";
  }
  if (slug === "raspolozenje") {
    return "Mjeri koliko je raspoloženje bilo teško u zadnja dva tjedna. Viši zbroj znači teže raspoloženje. Nije dijagnoza depresije.";
  }
  if (slug === "tjeskoba") {
    return "Mjeri koliko je tjeskoba bila jaka u zadnja dva tjedna. Viši zbroj znači jaču tjeskobu. Nije dijagnoza anksioznog poremećaja.";
  }
  if (slug === "san") {
    return parent
      ? "Gleda san djeteta u zadnja dva tjedna. Loš san može povisiti rezultat pažnje. Nije dijagnoza poremećaja spavanja."
      : "Gleda san u zadnja dva tjedna. Loš san može povisiti rezultat pažnje. Nije dijagnoza poremećaja spavanja.";
  }
  if (slug === "trauma") {
    return "Gleda zadnji mjesec, bez opisa događaja. Viši rezultat znači da je podsjetnik na teško iskustvo prisutniji. Nije dijagnoza traume.";
  }
  if (slug === "stil") {
    return "Opisuje pet crta osobnosti: otvorenost, savjesnost, druželjubivost, susretljivost i smirenost. Nema dobrog ni lošeg rezultata i ovo nije poremećaj.";
  }
  return "Mjeri brzinu dodira i može li se odgovor zaustaviti. Nije zbroj kao u upitniku.";
}

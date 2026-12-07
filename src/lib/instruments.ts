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
      { id: "p17", domain: "Impulzivnost", text: "Kažem nešto bez namjere." },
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
      { id: "o3", domain: "Društvo", text: "Mali razgovor mi je naporan jer ne znam što se očekuje." },
      { id: "o4", domain: "Društvo", text: "Radije provodim vrijeme sam nego u skupini." },
      { id: "o5", domain: "Društvo", text: "Teško prepoznam što druga osoba osjeća iz izraza lica." },
      { id: "o6", domain: "Komunikacija", text: "Šalu ili ironiju često shvatim doslovno." },
      { id: "o7", domain: "Komunikacija", text: "Teško mi je započeti razgovor." },
      { id: "o8", domain: "Komunikacija", text: "Izravan pogled u oči mi je prirodan.", reverse: true },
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
      { id: "o20", domain: "Osjetila", text: "Jak podražaj me izbaci iz aktivnosti na dulje vrijeme." },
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
      { id: "t5", domain: "Jezik", text: "Govor mi tumače kao prenagljen ili pretih." },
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

export const reactionModule = {
  slug: "reakcija",
  code: "GNG",
  name: "Go/No-Go",
  gloss: "Brzina dodira i zaustavljanje",
  minutes: 3,
  trials: 40,
};

export const moduleOrder = [
  ...questionnaires.map((item) => item.slug),
  reactionModule.slug,
];

export function getQuestionnaire(slug: string | undefined): Questionnaire | undefined {
  return questionnaires.find((item) => item.slug === slug);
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
  return "Mjeri brzinu dodira i može li se odgovor zaustaviti. Nije zbroj kao u upitniku.";
}

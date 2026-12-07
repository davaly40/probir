import { parentExample } from "./parentVoice";
import { ageFrom, isParentReport } from "./profile";
import type { Profile } from "./session";

export const examples: Record<string, string> = {
  p1: "Izvještaj ostane otvoren, a vi ste već na drugom prozoru.",
  p2: "Netko vam nešto kaže, a čujete samo kraj rečenice i morate pitati ponovo.",
  p3: "Počnete poruku, pa odete skuhati kavu, pa se vratite na nešto treće.",
  p4: "Pošaljete poruku s krivim brojem ili preskočite redak u tablici.",
  p5: "Znate što treba obaviti, ali ne znate što ide prvo.",
  p6: "Račun ili obrazac čeka danima jer traži da uz njega sjedite dulje.",
  p7: "Na sastanku se njihate, tapkate nogom ili jedva čekate ustati.",
  p8: "Izvana sjedite mirno, a u sebi vas nešto gura da se pomaknete.",
  p9: "Stalno prekrižite noge, okrenete stolicu ili odete do prozora bez razloga.",
  p10: "Rečenica izađe brže nego što sugovornik stigne čuti.",
  p11: "I na kauču tražite nešto raditi. Mir vam brzo postane tijesan.",
  p12: "Istovremeno kuhate, odgovarate na poruku i tražite ključeve.",
  p13: "Upadnete s odgovorom dok druga osoba još govori pitanje.",
  p14: "Dovršite tuđu rečenicu ili uskočite u priču prije reda.",
  p15: "Kupite, prijavite se ili nešto obećate, pa istog dana vidite da nije bilo pametno.",
  p16: "Red u trgovini ili na šalteru vas natjera da odustanete ili se ljuti.",
  p17: "Izgovorite opasku i tek onda vidite da je bila oštra ili suvišna.",
  p18: "Igra, serija ili posao drže vas satima i teško je ugasiti.",
  o1: "Nakon druženja koje vam je bilo lijepo ipak treba tišina i ništa.",
  o2: "Uđete u nepoznatu prostoriju i brzo vidite je li red na šalu, na posao ili na šutnju.",
  o3: "Na pauzi ne znate treba li pitati za vikend, za posao ili šutjeti.",
  o4: "Poziv na okupljanje radije zamijenite večeri kod kuće.",
  o5: "Netko je ljut ili tužan, a vi to vidite tek kad vam kaže riječima.",
  o6: "Netko u šali kaže da ste baš brzi, a vi to primite doslovno, kao pohvalu ili zamjerku.",
  o7: "Znate što biste rekli, ali ne znate kako započeti razgovor.",
  o8: "Gledanje sugovornika u oči ide samo od sebe, bez posebnog napora.",
  o9: "Upadnete dok drugi još govori, ili čekate predugo i trenutak prođe.",
  o10: "Nakon kave satima vraćate je li ona rečenica bila kriva.",
  o11: "Pomak termina ili druga ruta do posla prođu bez veće smetnje.",
  o12: "Doručak, put i večer idu istim redom. Pomak vas izbaci iz dana.",
  o13: "Zaronite u temu i podignete glavu tek kad je prošlo vrijeme ručka.",
  o14: "Šalicu, ključeve i posao slažete uvijek istim slijedom.",
  o15: "Netko vas prekine usred posla i ostatak dana više ne sjedne na mjesto.",
  o16: "Neon, etiketa na majici ili zujanje hladnjaka brzo postanu previše.",
  o17: "Vidite šav, mrlju ili ponavljanje u buci koje drugi preskoče.",
  o18: "Blagi parfem ili dodir rukava zna vas boljeti ili istjerati iz prostorije.",
  o19: "Razgovor u pozadini ostane jednako glasan kao glas nasuprot vama.",
  o20: "Sirena, bljesak ili jak miris izbace vas iz onoga što ste radili i treba pauza.",
  t1: "U razredu ili na igralištu drugi imaju pravila koja vama nitko nije rekao.",
  t2: "Nakon škole ili druženja lakše je biti u svojoj sobi nego ostati s drugima.",
  t3: "Malo je ljudi koje biste nazvali prijateljem, ili ta prijateljstva kratko traju.",
  t4: "Netko se naljuti, a vi ne vidite koji je korak to izazvao.",
  t5: "Kažu vam da ste preglasni, prebrzi ili da vas se jedva čuje.",
  t6: "Izreka poput \"drži jezik za zubima\" treba objašnjenje, ne šalu.",
  t7: "Novi susjed, učitelj ili blagajnik: teško je prvo progovoriti.",
  t8: "Često vas vrate na bit rečenicom što točno hoćete reći.",
  t9: "Etiketa, šav ili uski rukav grizu cijeli dan.",
  t10: "Školsko zvono, kantina ili ured s više stolova brzo isprazne snagu.",
  t11: "Fluorescentna rasvjeta ili sunce u oči bole i ljute.",
  t12: "Na ploči, na fasadi ili u buci prvi vidite ponavljanje ili sitnu grešku.",
  t13: "Isti sat buđenja, isti put i ista večer smiruju više od iznenađenja.",
  t14: "Ako netko premjesti stvari na stolu bez pitanja, dan krene krivo.",
  t15: "Jedna tema, igra ili zanimanje drže satima bez pauze.",
  t16: "Nenajavljen gost ili telefonski poziv pokvari ono što ste planirali.",
  d1: "Vikend je slobodan, a ustajanje i izlazak ipak ostanu teški.",
  d2: "Serija, hobi ili društvo koje inače vuče više ne vuče.",
  d3: "Sitna greška postane dokaz da ste vi problem, ne greška.",
  d4: "Odgovor na poruku čeka jer već sama poruka djeluje prevelika.",
  d5: "Nakon noći u krevetu dan krene kao da odmora nije bilo.",
  d6: "Budite se u tri, ili spavate do podneva, a glava je i dalje teška.",
  d7: "Obrok preskočite, ili jedete i kad glad nije tu.",
  d8: "Rečenica koju inače izgovorite odmah sada traži dulje.",
  z1: "Račun, poruka ili sutrašnji dan drže misli i kad je stvar riješena.",
  z2: "Sjedite za zadatkom, a ista briga se vrati svakih nekoliko minuta.",
  z3: "Ništa se nije dogodilo, a ipak provjeravate je li netko ljut ili je nešto propalo.",
  z4: "Netko vas nešto pita, a odgovor izađe oštriji nego što ste namjeravali.",
  z5: "Ramena su gore i čeljust stisnuta, iako sjedite i nitko ništa ne traži.",
  z6: "Večer je mirna, a tijelo i dalje drži stražu.",
  z7: "Zvono, poruka ili korak u hodniku dignu vas iz stolice.",
  z8: "U mirnoj sobi dah postane kratak ili srce ubrza, bez vijesti koja bi to objasnila.",
  s1: "Legnete na vrijeme, a budite se u tri i više ne zaspete.",
  s2: "Svjetlo je ugašeno, a misli i dalje drže oči otvorene.",
  s3: "Ustanete nakon noći u krevetu, a glava je teška kao navečer.",
  s4: "Do podneva umor ostane jer noć nije bila odmor.",
  x1: "Mirna kuhinja, a tijelo se i dalje digne kao da nešto dolazi.",
  x2: "Zaspali ste, a trzaj ili slika probude vas bez buke u stanu.",
  x3: "Sjedite među ljudima koje znate, a pogled i dalje traži izlaz.",
  x4: "Ulicu, miris ili razgovor zaobiđete iako je dan običan.",
  x5: "Netko spomene sličnu stvar, a vi više niste u sobi u kojoj sjedite.",
  x6: "Znate da je gotovo, a tijelo i dalje reagira kao da traje.",
  f1: "Na poslu netko pokaže drugi program. Otvorite ga i probate, a ne ostanete u starom samo zato što ga već znate.",
  f2: "Isti recept, ista ruta do posla i isti alat ostanu godinama, iako postoji drugi koji bi mogao proći.",
  f3: "Čitate ili pitete kako nešto funkcionira i kad to nije za ispit, račun ni rok.",
  f4: "Nakon nekoliko minuta razgovora o filmu, ideji ili 'što bi bilo kad bi' radije se vratite na konkretan zadatak.",
  f5: "Poruku, račun ili zadaću zatvorite prije nego što otvorite sljedeće.",
  f6: "Ne držite kalendar. Sjetite se kad vas netko podsjeti ili kad rok stigne.",
  f7: "Ključevi su na istom mjestu, a dogovor zapišete da ga ne držite u glavi.",
  f8: "Krenete slagati, pisati ili popravljati, a popis i red ostavite za kasnije, ako uopće.",
  f9: "Nakon napornog dana izlazak ili razgovor vas digne. Ne tražite odmah tišinu.",
  f10: "Nakon večere s ljudima, iako je veče bilo lijepo, sat ili dva želite biti sami.",
  f11: "U čekaonici ili na pauzi prije započnete razgovor nego da šutite pokraj ljudi.",
  f12: "Isti izvještaj ili isti zadatak brže zatvorite sami nego na sastanku.",
  f13: "Kod kuće ili na sastanku ne krenete oštrom rečenicom. Prvo spustite glas, pa kažete što ne štima.",
  f14: "Primjedba izađe točno onakva kakva jest. Kasnije vidite da je mogla biti mekša i proći bez svađe.",
  f15: "Kolega ili dijete ima loš dan. Usporite svoj ritam da mu date prostora, iako vas se stvar ne tiče izravno.",
  f16: "Želite zatvoriti dogovor. Kako se druga osoba osjeća ostavite sa strane dok stvar nije gotova.",
  f17: "Loša vijest vas dotakne, a prije nego što je problem riješen dah je opet ravan i sljedeći zadatak krene.",
  f18: "Kratka oštra poruka ostane u vama do večeri, iako je razgovor već gotov.",
  f19: "Netko kaže da je rad loš. Zaboli, ali nastavite na sljedećem dijelu.",
  f20: "Odgovor je poslan, a vi i dalje vraćate jeste li nešto zaboravili.",
};

const schoolExamples: Record<string, string> = {
  p1: "Zadaća ili prezentacija ostanu otvoreni, a vi ste već na drugom prozoru.",
  p4: "Pošaljete poruku s krivim brojem ili preskočite redak u zadaći.",
  p6: "Zadaća ili obrazac čeka danima jer traži da uz njega sjedite dulje.",
  p7: "Na satu se njihate, tapkate nogom ili jedva čekate ustati.",
  p18: "Igra, serija ili učenje drže vas satima i teško je ugasiti.",
  o2: "Uđete u nepoznatu prostoriju i brzo vidite je li red na šalu, na učenje ili na šutnju.",
  o3: "Na odmoru ne znate treba li pitati za vikend, za školu ili šutjeti.",
  o11: "Pomak sata ili druga ruta do škole prođu bez veće smetnje.",
  o14: "Knjige, pernicu i torbu slažete uvijek istim slijedom.",
  o15: "Netko vas prekine usred učenja i ostatak dana više ne sjedne na mjesto.",
  t7: "Novi suučenik ili učitelj: teško je prvo progovoriti.",
};

const dailyExamples: Record<string, string> = {
  p1: "Poruka ili račun ostanu otvoreni, a vi ste već na nečem drugom.",
  p6: "Obrazac ili dogovor čeka danima jer traži da uz njega sjedite dulje.",
  p7: "Dok sjedite dulje, njihate se, tapkate nogom ili jedva čekate ustati.",
  p18: "Igra, serija ili posao po kući drže vas satima i teško je ugasiti.",
  o2: "Uđete u nepoznatu prostoriju i brzo vidite je li red na šalu, na razgovor ili na šutnju.",
  o3: "U društvu ne znate treba li pitati za vikend, za obaveze ili šutjeti.",
  o11: "Pomak dogovora ili druga ruta kroz grad prođu bez veće smetnje.",
  o14: "Šalicu, ključeve i stvari slažete uvijek istim slijedom.",
  o15: "Netko vas prekine usred onoga što radite i ostatak dana više ne sjedne na mjesto.",
};

export function exampleFor(id: string, profile: Profile) {
  if (isParentReport(profile)) return parentExample(id, profile.stage === "skola");
  if (profile.stage === "skola") return schoolExamples[id] ?? examples[id] ?? "";
  if (profile.stage === "svakodnevica") return dailyExamples[id] ?? examples[id] ?? "";
  return examples[id] ?? "";
}

export function guideFor(slug: string, profile: Profile) {
  const age = ageFrom(profile);
  const base = guides[slug];
  if (!base) return { lead: "", scale: "" };
  if (isParentReport(profile)) {
    if (slug === "paznja") {
      const place = profile.stage === "skola" ? "u vrtiću ili školi i kod kuće" : "kod kuće i u danu";
      return {
        lead: `Ovaj dio ispunjavate vi, o djetetu, za otprilike zadnjih šest mjeseci, ${place}. Ne odgovarate o sebi. Pita koliko su česti problemi s pažnjom, nemirom tijela i naglim odgovorima koje vidite.`,
        scale: "Nikada znači da se to gotovo ne događa. Vrlo često znači da se to događa većinu dana. Ako niste sigurni, uzmite ono što je bliže onome što vidite.",
      };
    }
    if (slug === "obrasci") {
      return {
        lead: "Ovaj dio pita kako djetetu sada idu društvo, razgovor, rutine i osjetila. Slažete se s rečenicom o djetetu, ne o sebi. Neke rečenice opisuju što djetetu ide lako.",
        scale: "Potpuno se slažem znači da rečenica dobro opisuje dijete. Potpuno se ne slažem znači da nije o djetetu.",
      };
    }
    if (slug === "tijek") {
      return {
        lead: "Svaka rečenica opisuje obrazac kod djeteta. Vi kažete kad ste ga viđali: nikada, uglavnom sada, dok je bilo mlađe, ili i prije i sada. Ne pita se koliko puta u tjednu.",
        scale: "Uglavnom sada znači da ranije to niste viđali. Dok je bilo mlađe znači da je bilo prije, a danas manje. I prije i sada broji se više jer obrazac traje kroz oba razdoblja. Uglavnom sada i dok je bilo mlađe broje se jednako.",
      };
    }
    if (slug === "san") {
      return {
        lead: "Ovaj dio ispunjavate vi, o djetetu, za zadnja dva tjedna. Pita kako je išao san. Loš san može povisiti rezultat pažnje. Nije dijagnoza poremećaja spavanja.",
        scale: "Nije bilo tako znači da to niste viđali. Skoro stalno znači da je tako bilo većinu noći ili jutara.",
      };
    }
  }
  if (slug === "paznja") {
    const place =
      profile.stage === "skola"
        ? age < 18
          ? "u školi i kod kuće"
          : "na studiju ili u školi i u ostalom danu"
        : profile.stage === "posao"
          ? "na poslu i u ostalom danu"
          : "u svakodnevici";
    return {
      lead: `Ovaj dio gleda otprilike zadnjih šest mjeseci, ${place}. Pita koliko su česti problemi s pažnjom, nutarnjim nemirom i naglim odgovorima.`,
      scale: base.scale,
    };
  }
  if (slug === "obrasci") {
    const samples =
      profile.stage === "skola"
        ? "Primjeri ispod pitanja uzeti su iz škole i dana."
        : profile.stage === "posao"
          ? "Primjeri ispod pitanja uzeti su s posla i iz dana."
          : "Primjeri ispod pitanja uzeti su iz običnog dana, bez pretpostavke da ste na poslu ili u školi.";
    return { lead: `${base.lead} ${samples}`, scale: base.scale };
  }
  if (slug === "tijek" && age < 18) {
    return {
      lead: "Svaka rečenica opisuje obrazac. Vi kažete kad je vrijedio: nikada, samo sada, samo ranije ili i ranije i sada. Ranije znači dok ste bili mlađi nego sada. Ako sjećanje nije oštro, uzmite razdoblje koje je bilo prisutnije.",
      scale:
        "Samo sada znači da ranije to nije bilo tako. Samo ranije znači da je bilo prije, a danas više nije. I ranije i sada broji se više jer obrazac traje kroz oba razdoblja. Samo sada i samo ranije broje se jednako.",
    };
  }
  return base;
}

export const guides: Record<string, { lead: string; scale: string }> = {
  paznja: {
    lead: "Ovaj dio gleda odraslu dob, otprilike zadnjih šest mjeseci. Pita koliko su česti problemi s pažnjom, nutarnjim nemirom i naglim odgovorima.",
    scale: "Nikada znači da se to gotovo ne događa. Vrlo često znači da se to događa većinu dana. Ako niste sigurni, uzmite ono što je bliže.",
  },
  obrasci: {
    lead: "Ovaj dio pita kako vam sada idu društvo, razgovor, rutine i osjetila. Odgovarajte na rečenicu kako je napisana. Neke opisuju što vam ide lako, a ne što vam je teško.",
    scale: "Potpuno se slažem znači da vas rečenica dobro opisuje. Potpuno se ne slažem znači da nije o vama.",
  },
  tijek: {
    lead: "Svaka rečenica opisuje obrazac. Vi kažete kad je vrijedio: nikada, samo sada, samo ranije ili i ranije i sada. Ranije znači djetinjstvo i mladost. Ako sjećanje nije oštro, uzmite razdoblje koje je bilo prisutnije.",
    scale: "Samo sada znači da ranije to nije bilo tako. Samo ranije znači da je bilo prije, a danas više nije. I ranije i sada broji se više jer obrazac traje kroz oba razdoblja. Samo sada i samo ranije broje se jednako.",
  },
  raspolozenje: {
    lead: "Ovaj dio gleda zadnja dva tjedna i samo vas. Pita koliko je raspoloženje bilo teško. Ne pita je li riječ o depresiji i ne ulazi u procjenu pažnje.",
    scale: "Nije bilo tako znači da rečenica nije opisivala te dane. Skoro stalno znači da je tako bilo većinu budnih sati. Ako niste sigurni, uzmite bliže.",
  },
  tjeskoba: {
    lead: "Ovaj dio gleda zadnja dva tjedna i samo vas. Pita koliko je tjeskoba bila jaka. Ne pita je li riječ o anksioznom poremećaju i ne ulazi u procjenu pažnje.",
    scale: "Nije bilo tako znači da rečenica nije opisivala te dane. Skoro stalno znači da je tako bilo većinu budnih sati. Ako niste sigurni, uzmite bliže.",
  },
  san: {
    lead: "Ovaj dio gleda zadnja dva tjedna. Pita kako je išao san, jer loš san može povisiti rezultat pažnje. Nije dijagnoza poremećaja spavanja.",
    scale: "Nije bilo tako znači da rečenica nije opisivala te dane. Skoro stalno znači da je tako bilo većinu noći ili jutara. Ako niste sigurni, uzmite bliže.",
  },
  trauma: {
    lead: "Ovaj dio gleda zadnji mjesec i samo vas, od šesnaeste godine. Ne pita što se dogodilo i ne traži opis događaja. Ako vas rečenica ne opisuje, odaberite da nije bilo tako. Nije dijagnoza traume.",
    scale: "Nije bilo tako znači da rečenica nije opisivala taj mjesec. Skoro stalno znači da je tako bilo većinu dana. Ako niste sigurni, uzmite bliže.",
  },
  stil: {
    lead: "Ovo je kratak opis pet crta osobnosti: otvorenost prema novom, savjesnost, druželjubivost, susretljivost i smirenost. Svaka rečenica pita jednu običnu naviku. Ispod nje piše što točno pita i jedan primjer iz dana. Nema dobrog ni lošeg rezultata. Odgovarate o sebi, od desete godine. Nije dijagnoza.",
    scale: "Nije o meni znači da rečenica ne opisuje kako inače radite. Da, to sam ja znači da je to vaš uobičajeni način. Dijelom znači da vrijedi samo ponekad. Ako ste između dva odgovora, uzmite bliži.",
  },
};

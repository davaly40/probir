import { isMoodSlug } from "./instruments";
import { ageFrom, selfReportAge, traumaAge } from "./profile";
import type { Profile } from "./session";

export function closedCopy(slug: string, profile: Profile) {
  const age = ageFrom(profile);
  if (slug === "trauma" && age < traumaAge) {
    return "Traumu osoba ispunjava o sebi od šesnaeste godine. Za mlađu dob ovaj opis ne odgovara, ni kad odgovara roditelj ni kad odgovara dijete. Ne traži se opis događaja.";
  }
  if ((isMoodSlug(slug) || slug === "stil") && age < selfReportAge) {
    return "Upitnike o djetetu mlađem od deset godina ispunjava roditelj ili skrbnik, i to dijelove o pažnji, obrascima i snu. Raspoloženje, tjeskobu i osobnost osoba ispunjava o sebi, od desete godine.";
  }
  return "";
}

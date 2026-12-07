import { questionnaires } from "./instruments";
import { bandLabel, scoreQuestionnaire } from "./scoring";
import type { Session } from "./session";

export type OverviewLine = {
  name: string;
  status: string;
  done: boolean;
};

export function overviewLines(session: Session): OverviewLine[] {
  const lines: OverviewLine[] = questionnaires.map((questionnaire) => {
    const score = scoreQuestionnaire(questionnaire, session.answers[questionnaire.slug]);
    if (score.complete) {
      return { name: questionnaire.name, status: bandLabel(score.band), done: true };
    }
    if (score.answered === 0) {
      return { name: questionnaire.name, status: "Nije započeto", done: false };
    }
    return {
      name: questionnaire.name,
      status: `Djelomično, ${score.answered} od ${score.total}`,
      done: false,
    };
  });
  lines.push({
    name: "Test reakcije",
    status: session.reaction ? "Napravljen" : "Nije napravljen",
    done: Boolean(session.reaction),
  });
  return lines;
}

function joinList(items: string[]) {
  if (items.length <= 1) return items[0] ?? "";
  const last = items[items.length - 1];
  return `${items.slice(0, -1).join(", ")} i ${last}`;
}

export function visitSentences(session: Session) {
  const done = overviewLines(session)
    .filter((line) => line.done)
    .map((line) => line.name);
  const first =
    done.length === 0
      ? "Nijedan dio još nije dovršen."
      : `Dovršeno je ovo: ${joinList(done)}.`;
  return [
    first,
    "Brojka je zbroj na ovom alatu. Viši zbroj znači da se opisani obrazac javlja češće. To nije postotak dijagnoze.",
    "Sažetak nema vrijednost kliničkog nalaza. Dijagnozu postavlja stručnjak.",
    "Pitanja su pisana za Probir. Nisu službeni obrasci, a pokrivaju područja o kojima se razgovara na pregledu.",
  ];
}

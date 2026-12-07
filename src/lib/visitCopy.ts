import { moodQuestionnaires, questionnaires, sleepQuestionnaire, styleQuestionnaire, traumaQuestionnaire } from "./instruments";
import { parameterLabel, readingKind } from "./parameters";
import { ageFrom, isParentReport, selfReportAge, traumaAge } from "./profile";
import { styleReading } from "./style";
import { scoreQuestionnaire } from "./scoring";
import type { Session } from "./session";

export type OverviewLine = {
  name: string;
  status: string;
  done: boolean;
  inCount?: boolean;
};

export function overviewLines(session: Session): OverviewLine[] {
  const parent = isParentReport(session.profile);
  const lines: OverviewLine[] = questionnaires.map((questionnaire) => {
    const score = scoreQuestionnaire(questionnaire, session.answers[questionnaire.slug]);
    if (score.complete) {
      return {
        name: questionnaire.name,
        status: parameterLabel(readingKind(questionnaire.slug), score.band, parent),
        done: true,
      };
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
    status: session.reaction ? "Napravljen" : parent ? "Nije za ovu dob" : "Nije napravljen",
    done: Boolean(session.reaction),
    inCount: !(parent && !session.reaction),
  });
  for (const questionnaire of moodQuestionnaires) {
    if (parent) {
      lines.push({
        name: questionnaire.name,
        status: "Nije za ovu dob",
        done: false,
        inCount: false,
      });
      continue;
    }
    const score = scoreQuestionnaire(questionnaire, session.answers[questionnaire.slug]);
    if (score.complete) {
      lines.push({
        name: questionnaire.name,
        status: parameterLabel(readingKind(questionnaire.slug), score.band, false),
        done: true,
        inCount: false,
      });
    } else if (score.answered === 0) {
      lines.push({
        name: questionnaire.name,
        status: "Nije započeto",
        done: false,
        inCount: false,
      });
    } else {
      lines.push({
        name: questionnaire.name,
        status: `Djelomično, ${score.answered} od ${score.total}`,
        done: false,
        inCount: false,
      });
    }
  }
  const age = session.profile ? ageFrom(session.profile) : null;
  for (const questionnaire of [sleepQuestionnaire, traumaQuestionnaire, styleQuestionnaire]) {
    const tooYoung =
      questionnaire.slug === "trauma"
        ? age !== null && age < traumaAge
        : questionnaire.slug === "stil"
          ? age !== null && age < selfReportAge
          : false;
    if (tooYoung) {
      lines.push({ name: questionnaire.name, status: "Nije za ovu dob", done: false, inCount: false });
      continue;
    }
    const score = scoreQuestionnaire(questionnaire, session.answers[questionnaire.slug]);
    if (score.complete) {
      lines.push({
        name: questionnaire.name,
        status:
          questionnaire.slug === "stil"
            ? (styleReading(questionnaire, session.answers.stil)?.lines.map((line) => line.word).join(", ") ?? "Opisano")
            : parameterLabel(readingKind(questionnaire.slug), score.band, parent),
        done: true,
        inCount: false,
      });
    } else if (score.answered === 0) {
      lines.push({ name: questionnaire.name, status: "Nije započeto", done: false, inCount: false });
    } else {
      lines.push({
        name: questionnaire.name,
        status: `Djelomično, ${score.answered} od ${score.total}`,
        done: false,
        inCount: false,
      });
    }
  }
  return lines;
}

export function countedLines(lines: OverviewLine[]) {
  return lines.filter((line) => line.inCount !== false);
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
    "Svaki dio mjeri drugo: učestalost, slaganje s rečenicom, razdoblje, težinu raspoloženja ili zaustavljanje. To nije postotak dijagnoze.",
    "Sažetak nema vrijednost kliničkog nalaza. Dijagnozu postavlja stručnjak.",
    "Pitanja prate područja iz kliničkog opisa ADHD-a, spektra autizma, depresivne epizode, tjeskobe i modela pet crta. Rečenice su hrvatske. Nisu preslika zaštićenog obrasca i nisu dijagnoza.",
  ];
}

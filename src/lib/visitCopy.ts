import { closedCopy } from "./access";
import { moodQuestionnaires, questionnaires, sleepQuestionnaire, styleQuestionnaire, traumaQuestionnaire } from "./instruments";
import { moduleReading, parameterLabel, readingKind, sleepBesideAttention } from "./parameters";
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

const expressedQuestionnaires = [...questionnaires, ...moodQuestionnaires, traumaQuestionnaire];

function sentenceCase(label: string) {
  return `${label.charAt(0).toLocaleLowerCase("hr")}${label.slice(1)}`;
}

export function stoodOutLines(session: Session) {
  const parent = isParentReport(session.profile);
  const lines: string[] = [];
  for (const questionnaire of expressedQuestionnaires) {
    if (session.profile && closedCopy(questionnaire.slug, session.profile)) continue;
    const score = scoreQuestionnaire(questionnaire, session.answers[questionnaire.slug]);
    if (!score.complete || score.band !== "high") continue;
    const reading = moduleReading(questionnaire, score, parent);
    let line = `${questionnaire.name}, ${sentenceCase(reading.label)}. ${reading.summary}`;
    if (questionnaire.slug === "paznja") {
      const sleep = scoreQuestionnaire(sleepQuestionnaire, session.answers.san);
      if (sleep.complete) {
        const note = sleepBesideAttention(sleep.band, parent);
        if (note) line = `${line} ${note}`;
      }
    }
    lines.push(line);
  }
  if (lines.length === 0) lines.push("Nijedno područje nije izraženo.");
  const styleClosed = session.profile ? closedCopy(styleQuestionnaire.slug, session.profile) : "";
  const style = styleClosed ? null : styleReading(styleQuestionnaire, session.answers.stil);
  if (style) lines.push(`Osobnost: ${style.lines.map((line) => line.word).join(", ")}.`);
  const reaction = session.reaction;
  if (reaction && reaction.commissions > 0) {
    lines.push(`Test reakcije: ${reaction.commissions} od ${reaction.nogoTrials} dodira kad je trebalo stati.`);
  }
  return lines;
}

export function visitSentences(session: Session) {
  return [...stoodOutLines(session), "Sažetak nema vrijednost kliničkog nalaza. Dijagnozu postavlja stručnjak."];
}

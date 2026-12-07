import { jsPDF } from "jspdf";
import { moduleMeasure, moodQuestionnaires, questionnaires, reactionModule, sleepQuestionnaire, styleQuestionnaire, traumaQuestionnaire } from "./instruments";
import type { Questionnaire } from "./instruments";
import { moduleReading, sleepBesideAttention } from "./parameters";
import { ageFrom, isParentReport, profileSummary, selfReportAge, traumaAge } from "./profile";
import { styleReading } from "./style";
import { reactionNotes } from "./reactionCopy";
import { scoreQuestionnaire } from "./scoring";
import type { Session } from "./session";
import { countedLines, overviewLines, visitSentences } from "./visitCopy";

const ink: [number, number, number] = [28, 28, 30];
const muted: [number, number, number] = [90, 96, 104];
const accent: [number, number, number] = [0, 122, 255];
const line: [number, number, number] = [210, 216, 222];

async function logoJpeg() {
  const blob = await fetch("/logo.png").then((response) => response.blob());
  const bitmap = await createImageBitmap(blob);
  const height = 160;
  const width = Math.round(height * (bitmap.width / bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) return "";
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, width, height);
  context.drawImage(bitmap, 0, 0, width, height);
  return canvas.toDataURL("image/jpeg", 0.86);
}

async function fontBase64(url: string) {
  const buffer = await fetch(url).then((response) => response.arrayBuffer());
  const bytes = new Uint8Array(buffer as ArrayBuffer);
  let binary = "";
  const size = 0x8000;
  for (let index = 0; index < bytes.length; index += size) {
    binary += String.fromCharCode(...bytes.subarray(index, index + size));
  }
  return btoa(binary);
}

export async function downloadReport(session: Session) {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const regular = await fontBase64("/fonts/Inter-Regular.ttf");
  const semi = await fontBase64("/fonts/Inter-SemiBold.ttf");
  doc.addFileToVFS("Inter-Regular.ttf", regular);
  doc.addFileToVFS("Inter-SemiBold.ttf", semi);
  doc.addFont("Inter-Regular.ttf", "Inter", "normal");
  doc.addFont("Inter-SemiBold.ttf", "Inter", "bold");

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 16;
  const width = pageWidth - margin * 2;
  let y = 28;
  const logo = await logoJpeg();
  const logoH = 12;
  const logoW = logoH * (1219 / 323);

  const stamped = new Intl.DateTimeFormat("hr-HR", {
    dateStyle: "long",
    timeZone: "Europe/Zagreb",
  }).format(new Date());

  function header(withLogo: boolean) {
    if (withLogo) {
      doc.addImage(logo, "JPEG", margin, 14, logoW, logoH);
      y = 14 + logoH + 8;
      return;
    }
    doc.setFont("Inter", "bold");
    doc.setFontSize(10);
    doc.setTextColor(...ink);
    doc.text("Probir", margin, 12);
    doc.setFont("Inter", "normal");
    doc.setTextColor(...muted);
    doc.text("Sažetak samoprocjene", pageWidth - margin, 12, { align: "right" });
    doc.setDrawColor(...line);
    doc.setLineWidth(0.2);
    doc.line(margin, 15, margin + width, 15);
    y = 22;
  }

  function newPage() {
    doc.addPage();
    header(false);
  }

  function need(height: number) {
    if (y + height > pageHeight - 16) newPage();
  }

  function paragraph(text: string, size: number, color: [number, number, number], style: "normal" | "bold" = "normal") {
    doc.setFont("Inter", style);
    doc.setFontSize(size);
    doc.setTextColor(...color);
    const lines = doc.splitTextToSize(text, width) as string[];
    const lineHeight = size * 0.45;
    need(lines.length * lineHeight + 2);
    doc.text(lines, margin, y);
    y += lines.length * lineHeight + 2;
  }

  header(true);
  paragraph("Sažetak samoprocjene", 18, ink, "bold");
  paragraph(stamped, 10, muted);
  y += 1;
  paragraph(
    "Svaki dio mjeri drugo: učestalost, slaganje, razdoblje, težinu raspoloženja ili zaustavljanje. Brojke daju razgovoru sa stručnjakom konkretan početak.",
    10.5,
    ink,
  );
  paragraph(profileSummary(session.profile), 10.5, ink);
  y += 2;

  const lines = overviewLines(session);
  const counted = countedLines(lines);
  const doneCount = counted.filter((entry) => entry.done).length;
  const parent = isParentReport(session.profile);
  paragraph("Što je gotovo", 13, ink, "bold");
  paragraph(`${doneCount} od ${counted.length} dijelova`, 11, ink, "bold");
  for (const entry of counted) {
    paragraph(`${entry.name}: ${entry.status}.`, 10.5, ink);
  }
  const separate = lines.filter((entry) => entry.inCount === false);
  if (separate.length > 0) {
    paragraph("Zasebno, ne ulazi u broj iznad.", 11, ink, "bold");
    for (const entry of separate) {
      paragraph(`${entry.name}: ${entry.status}.`, 10.5, ink);
    }
  }
  y += 2;
  paragraph("Za razgovor sa stručnjakom", 13, ink, "bold");
  for (const sentence of visitSentences(session)) {
    paragraph(sentence, 10.5, ink);
  }
  y += 2;

  function writeModule(questionnaire: Questionnaire, forParent: boolean) {
    const score = scoreQuestionnaire(questionnaire, session.answers[questionnaire.slug]);
    need(28);
    doc.setDrawColor(...line);
    doc.setLineWidth(0.2);
    doc.line(margin, y, margin + width, y);
    y += 6;
    paragraph(questionnaire.name, 13, ink, "bold");
    paragraph(moduleMeasure(questionnaire.slug, forParent), 10.5, muted);
    if (score.answered === 0) {
      paragraph("Modul nije započet.", 10.5, muted);
    } else if (!score.complete) {
      paragraph(`Djelomičan unos, ${score.answered} od ${score.total}. Zbroj se čita tek kad je modul dovršen.`, 10.5, muted);
    } else {
      const reading = moduleReading(questionnaire, score, forParent);
      paragraph(`Zbroj ${score.points} od ${score.max}. ${reading.label}.`, 12, accent, "bold");
      paragraph(reading.summary, 10.5, ink);
      for (const parameter of reading.parameters) {
        need(18);
        doc.setFont("Inter", "bold");
        doc.setFontSize(11);
        const labelWidth = doc.getTextWidth(parameter.label);
        const nameWidth = doc.getTextWidth(parameter.name);
        doc.setTextColor(...ink);
        doc.text(parameter.name, margin, y);
        doc.setTextColor(...accent);
        if (nameWidth + labelWidth > width - 6) {
          y += 5;
          doc.text(parameter.label, margin, y);
        } else {
          doc.text(parameter.label, margin + width, y, { align: "right" });
        }
        y += 5;
        doc.setFont("Inter", "normal");
        doc.setFontSize(10);
        doc.setTextColor(...muted);
        doc.text(`${parameter.points} od ${parameter.max}`, margin, y);
        y += 5;
        if (parameter.ratio >= 0.6) paragraph(parameter.sentence, 10.5, ink);
      }
    }
    y += 2;
  }

  writeModule(questionnaires[0], parent);
  const sleepScore = scoreQuestionnaire(sleepQuestionnaire, session.answers.san);
  if (sleepScore.complete) {
    const note = sleepBesideAttention(sleepScore.band, parent);
    if (note) paragraph(note, 10.5, ink);
  }
  writeModule(sleepQuestionnaire, parent);
  for (const questionnaire of questionnaires.slice(1)) writeModule(questionnaire, parent);

  if (parent) {
    need(24);
    paragraph("Raspoloženje i tjeskoba", 13, ink, "bold");
    paragraph(
      "Nisu predviđeni za ovu dob. Osoba ih ispunjava o sebi od desete godine. Isti opisi ne pristaju malom djetetu.",
      10.5,
      muted,
    );
  } else {
    for (const questionnaire of moodQuestionnaires) writeModule(questionnaire, false);
  }

  const age = session.profile ? ageFrom(session.profile) : selfReportAge;
  if (age < traumaAge) {
    need(24);
    paragraph("Trauma", 13, ink, "bold");
    paragraph(
      "Nije predviđena za ovu dob. Osoba je ispunjava o sebi od šesnaeste godine, bez priče o događaju.",
      10.5,
      muted,
    );
  } else {
    writeModule(traumaQuestionnaire, false);
  }

  need(24);
  paragraph(styleQuestionnaire.name, 13, ink, "bold");
  paragraph(moduleMeasure(styleQuestionnaire.slug), 10.5, muted);
  if (age < selfReportAge) {
    paragraph("Nije predviđen za ovu dob. Osoba ga ispunjava o sebi od desete godine. Nijedan kraj nije bolji.", 10.5, muted);
  } else {
    const reading = styleReading(styleQuestionnaire, session.answers.stil);
    if (!reading) {
      paragraph("Modul nije dovršen.", 10.5, muted);
    } else {
      paragraph(reading.intro, 10.5, ink);
      for (const trait of reading.lines) {
        need(16);
        doc.setFont("Inter", "bold");
        doc.setFontSize(11);
        doc.setTextColor(...ink);
        doc.text(trait.name, margin, y);
        doc.setTextColor(...accent);
        doc.text(trait.word, margin + width, y, { align: "right" });
        y += 5;
        paragraph(trait.about, 10.5, ink);
        paragraph(trait.day, 10.5, ink);
      }
    }
  }

  need(36);
  doc.setDrawColor(...line);
  doc.line(margin, y, margin + width, y);
  y += 6;
  paragraph(reactionModule.name, 13, ink, "bold");
  paragraph(moduleMeasure(reactionModule.slug), 10.5, muted);
  if (!session.reaction) {
    paragraph("Test reakcije nije napravljen.", 10.5, muted);
  } else {
    const reaction = session.reaction;
    const rows = [
      ["Pogoci, dodiri na kvadrat", `${reaction.hits} od ${reaction.goTrials}`],
      ["Propušteni dodiri", String(reaction.omissions)],
      ["Dodiri kad je trebalo stati", `${reaction.commissions} od ${reaction.nogoTrials}`],
      ["Točno propušteni znakovi", `${reaction.correctRejects} od ${reaction.nogoTrials}`],
      ["Srednje vrijeme pogodaka", reaction.meanRtMs === null ? "nema pogodaka" : `${reaction.meanRtMs} ms`],
    ];
    for (const [label, value] of rows) {
      need(7);
      doc.setFont("Inter", "normal");
      doc.setFontSize(10.5);
      doc.setTextColor(...ink);
      doc.text(label ?? "", margin, y);
      doc.setFont("Inter", "bold");
      doc.text(value ?? "", margin + width, y, { align: "right" });
      y += 6;
    }
    y += 1;
    for (const note of reactionNotes(reaction)) {
      paragraph(note.title, 11, accent, "bold");
      paragraph(note.lay, 10.5, ink);
    }
    paragraph("Brojke opisuju ovaj prolaz. Nisu dijagnoza.", 10.5, muted);
  }

  y += 4;
  need(42);
  paragraph("Kako čitati sažetak", 13, ink, "bold");
  paragraph("Svaki dio ima svoje riječi. Broj uz riječ kaže koliko je od mogućeg zbroja tog područja.", 10.5, ink);
  paragraph("Pažnja. Slabo izraženo, umjereno izraženo ili izraženo. Govori koliko se često javlja.", 10.5, ink);
  paragraph("Trenutni obrasci. Slabo opisuje, dijelom opisuje ili jako opisuje. Govori koliko rečenica pristaje.", 10.5, ink);
  paragraph("Obrasci kroz život. Uglavnom nije vrijedilo, u jednom razdoblju, ili i ranije i sada.", 10.5, ink);
  paragraph("Raspoloženje i tjeskoba. Blago, osjetno ili teško. Govori o zadnja dva tjedna. Nije dijagnoza.", 10.5, ink);
  paragraph("San. Lako, isprekidano ili teško. Teži san zna podići zbroj pažnje.", 10.5, ink);
  paragraph("Trauma. Malo prisutno, prisutno ili jako prisutno. Zadnji mjesec, od šesnaeste godine. Nije dijagnoza.", 10.5, ink);
  paragraph("Osobnost. Pet crta, svaka sa svojom riječi i rečenicom o običnom danu. Nijedan kraj nije bolji.", 10.5, ink);
  paragraph("Test reakcije. Do 1 od 10 preskočenih znakova s dodirom je rijetko, 2 ili 3 ponekad, 4 ili više često. Propušteni kvadrati: do 2 od 30 uglavnom ste stigli, od 3 do 6 dio prođe, od 7 propuštanje je često. Vrijeme: ispod 300 ms brzo, od 300 do 500 ms srednje za ovaj zadatak, iznad 500 ms sporije. Znak traje 800 ms.", 10.5, ink);
  paragraph("Ovi pojasevi su način na koji Probir prevodi broj u rečenicu. Nisu norme iz priručnika niti granica za dijagnozu.", 10.5, muted);
  y += 2;
  paragraph("Napomena", 13, ink, "bold");
  paragraph(
    "Pitanja su pisana za Probir, običnim jezikom i s primjerom. Pokrivaju područja o kojima se razgovara na pregledu. Dijagnozu postavlja stručnjak.",
    10.5,
    muted,
  );

  const pages = doc.getNumberOfPages();
  for (let page = 1; page <= pages; page += 1) {
    doc.setPage(page);
    doc.setFont("Inter", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(...muted);
    doc.text("Besplatno. Sažetak za razgovor sa stručnjakom.", margin, pageHeight - 8);
    doc.text(`${page} / ${pages}`, pageWidth - margin, pageHeight - 8, { align: "right" });
  }

  const day = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Zagreb" }).format(new Date());
  doc.save(`Probir-sazetak-${day}.pdf`);
}

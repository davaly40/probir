import { jsPDF } from "jspdf";
import { moduleMeasure, moodQuestionnaires, questionnaires, reactionModule } from "./instruments";
import { isParentReport, profileSummary } from "./profile";
import { reactionNotes } from "./reactionCopy";
import { affectBandLabel, affectProReading, affectReading, bandLabel, courseReading, layReading, proReading, scoreQuestionnaire } from "./scoring";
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

  for (const questionnaire of questionnaires) {
    const score = scoreQuestionnaire(questionnaire, session.answers[questionnaire.slug]);
    need(28);
    doc.setDrawColor(...line);
    doc.setLineWidth(0.2);
    doc.line(margin, y, margin + width, y);
    y += 6;
    paragraph(questionnaire.name, 13, ink, "bold");
    paragraph(moduleMeasure(questionnaire.slug, parent), 10.5, muted);
    if (score.answered === 0) {
      paragraph("Modul nije započet.", 10.5, muted);
    } else if (!score.complete) {
      paragraph(`Djelomičan unos, ${score.answered} od ${score.total}. Zbroj se čita tek kad je modul dovršen.`, 10.5, muted);
    } else {
      paragraph(`${score.points} od ${score.max} bodova. ${bandLabel(score.band)}.`, 11, ink, "bold");
      paragraph(`Obično. ${layReading(score.points, score.max, score.band, parent)}`, 10.5, ink);
      paragraph(`Stručno. ${proReading(score.points, score.max, parent)}`, 10, muted);
      if (questionnaire.slug === "tijek") {
        paragraph(courseReading(session.answers.tijek, parent), 10.5, ink);
      }
      y += 1;
      for (const domain of score.domains) {
        need(8);
        doc.setFont("Inter", "normal");
        doc.setFontSize(10);
        doc.setTextColor(...ink);
        doc.text(domain.domain, margin, y + 3);
        doc.setTextColor(...muted);
        doc.text(`${domain.points}/${domain.max}`, margin + width, y + 3, { align: "right" });
        const barX = margin + 36;
        const barW = width - 52;
        const ratio = domain.max === 0 ? 0 : domain.points / domain.max;
        doc.setFillColor(...line);
        doc.roundedRect(barX, y + 0.8, barW, 2.2, 1, 1, "F");
        doc.setFillColor(...accent);
        if (ratio > 0) doc.roundedRect(barX, y + 0.8, Math.max(2, barW * ratio), 2.2, 1, 1, "F");
        y += 7;
      }
    }
    y += 2;
  }

  if (parent) {
    need(24);
    paragraph("Raspoloženje i tjeskoba", 13, ink, "bold");
    paragraph(
      "Nisu predviđeni za ovu dob. Osoba ih ispunjava o sebi od desete godine. Isti opisi ne pristaju malom djetetu.",
      10.5,
      muted,
    );
  } else {
    for (const questionnaire of moodQuestionnaires) {
      const score = scoreQuestionnaire(questionnaire, session.answers[questionnaire.slug]);
      need(28);
      doc.setDrawColor(...line);
      doc.setLineWidth(0.2);
      doc.line(margin, y, margin + width, y);
      y += 6;
      paragraph(questionnaire.name, 13, ink, "bold");
      paragraph(moduleMeasure(questionnaire.slug), 10.5, muted);
      if (score.answered === 0) {
        paragraph("Modul nije započet.", 10.5, muted);
      } else if (!score.complete) {
        paragraph(`Djelomičan unos, ${score.answered} od ${score.total}. Zbroj se čita tek kad je modul dovršen.`, 10.5, muted);
      } else {
        paragraph(`${score.points} od ${score.max} bodova. ${affectBandLabel(score.band)}.`, 11, ink, "bold");
        paragraph(`Obično. ${affectReading(questionnaire.slug, score.points, score.max, score.band)}`, 10.5, ink);
        paragraph(`Stručno. ${affectProReading(score.points, score.max)}`, 10, muted);
      }
      y += 2;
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
      paragraph(note.title, 11, ink, "bold");
      paragraph(`Obično. ${note.lay}`, 10.5, ink);
      paragraph(`Stručno. ${note.pro}`, 10, muted);
    }
    paragraph("Brojke opisuju ovaj prolaz. Nisu dijagnoza.", 10.5, muted);
  }

  y += 4;
  need(42);
  paragraph("Kako čitati sažetak", 13, ink, "bold");
  paragraph("Udio je zbroj podijeljen s najvećim mogućim zbrojem tog dijela.", 10.5, ink);
  paragraph("Slabo izraženo. Udio ispod 0,35. Situacije se javljaju rijetko.", 10.5, ink);
  paragraph("Umjereno izraženo. Udio od 0,35 do ispod 0,60. Situacije se javljaju povremeno.", 10.5, ink);
  paragraph("Izraženo. Udio 0,60 i više. Situacije se javljaju često.", 10.5, ink);
  paragraph("Ti pojasevi vrijede za pažnju i sadašnje obrasce. Raspoloženje i tjeskoba u zadnja dva tjedna čitaju se kao blago, osjetno ili teško, istim udjelom, i nisu dijagnoza.", 10.5, ink);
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

import { jsPDF } from "jspdf";
import { questionnaires, reactionModule } from "./instruments";
import { profileSummary } from "./profile";
import { bandLabel, bandReading, scoreQuestionnaire } from "./scoring";
import type { Band } from "./scoring";
import type { Session } from "./session";

const ink: [number, number, number] = [28, 28, 30];
const muted: [number, number, number] = [90, 96, 104];
const accent: [number, number, number] = [0, 122, 255];
const line: [number, number, number] = [210, 216, 222];
const good: [number, number, number] = [27, 127, 58];
const note: [number, number, number] = [160, 78, 12];

function bandColor(band: Band): [number, number, number] {
  if (band === "low") return good;
  if (band === "high") return note;
  return ink;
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
  let y = 24;

  const stamped = new Intl.DateTimeFormat("hr-HR", {
    dateStyle: "long",
    timeZone: "Europe/Zagreb",
  }).format(new Date());

  function header() {
    doc.setFillColor(...accent);
    doc.rect(0, 0, pageWidth, 14, "F");
    doc.setFont("Inter", "bold");
    doc.setFontSize(12);
    doc.setTextColor(255, 255, 255);
    doc.text("Probir", margin, 9);
    doc.setFont("Inter", "normal");
    doc.setFontSize(9);
    doc.text("Sažetak samoprocjene", pageWidth - margin, 9, { align: "right" });
  }

  function newPage() {
    doc.addPage();
    header();
    y = 24;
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

  header();
  paragraph("Sažetak samoprocjene", 18, ink, "bold");
  paragraph(stamped, 10, muted);
  y += 1;
  paragraph(
    "Viši zbroj znači da se opisani obrazac javlja češće. Brojke daju razgovoru sa stručnjakom konkretan početak.",
    10.5,
    ink,
  );
  paragraph(profileSummary(session.profile), 10.5, ink);
  y += 2;

  for (const questionnaire of questionnaires) {
    const score = scoreQuestionnaire(questionnaire, session.answers[questionnaire.slug]);
    need(28);
    doc.setDrawColor(...line);
    doc.setLineWidth(0.2);
    doc.line(margin, y, margin + width, y);
    y += 6;
    paragraph(questionnaire.name, 13, ink, "bold");
    if (score.answered === 0) {
      paragraph("Modul nije započet.", 10.5, muted);
    } else if (!score.complete) {
      paragraph(`Djelomičan unos, ${score.answered} od ${score.total}. Zbroj se čita tek kad je modul dovršen.`, 10.5, muted);
    } else {
      paragraph(`${score.points} od ${score.max} bodova. ${bandLabel(score.band)}.`, 11, bandColor(score.band), "bold");
      paragraph(bandReading(score.band), 10.5, ink);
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

  need(36);
  doc.setDrawColor(...line);
  doc.line(margin, y, margin + width, y);
  y += 6;
  paragraph(reactionModule.name, 13, ink, "bold");
  if (!session.reaction) {
    paragraph("Test reakcije nije napravljen.", 10.5, muted);
  } else {
    const reaction = session.reaction;
    const rows = [
      ["Pogoci, dodiri na kvadrat", `${reaction.hits} od ${reaction.goTrials}`],
      ["Propušteni kvadrati", String(reaction.omissions)],
      ["Dodiri na krug, odgovor se nije zaustavio", `${reaction.commissions} od ${reaction.nogoTrials}`],
      ["Točno preskočeni krugovi", String(reaction.correctRejects)],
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
    paragraph(
      "Pogodak je dodir dok je kvadrat na zaslonu. Dodir na krug znači da se pokret nije zaustavio. Vrijeme je sredina uspjelih dodira.",
      10.5,
      ink,
    );
  }

  y += 4;
  need(42);
  paragraph("Kako čitati sažetak", 13, ink, "bold");
  paragraph("Slabo izraženo. Obrazac se javlja rijetko.", 10.5, ink);
  paragraph("Umjereno izraženo. Obrazac se javlja povremeno i vrijedi ga spomenuti u razgovoru.", 10.5, ink);
  paragraph("Izraženo. Obrazac se javlja često. Sažetak je dobar povod za razgovor sa stručnjakom.", 10.5, ink);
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

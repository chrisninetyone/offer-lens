import Papa from "papaparse";
import jsPDF from "jspdf";

export function exportCsv<T extends object>(rows: T[], fileName = "offers.csv") {
  const csv = Papa.unparse(rows);
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  a.click();
  URL.revokeObjectURL(url);
}

export function exportPdf(rows: any[], fileName = "offers.pdf") {
  const doc = new jsPDF();
  doc.text("Offers", 10, 10);
  const lines = rows.slice(0, 30).map((r) => JSON.stringify(r).slice(0, 80));
  lines.forEach((line, i) => doc.text(line, 10, 20 + i * 6));
  doc.save(fileName);
}

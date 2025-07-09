import { toJpeg } from "html-to-image";
import jsPDF from "jspdf";

export async function generatePDF(element: HTMLElement, filename: string): Promise<Blob> {
  const dataUrl = await toJpeg(element, {
    cacheBust: true,
    backgroundColor: "white",
    quality: 0.7,
    pixelRatio: 2,
  });
  const pdfWidth = 210;
  const pdfHeight = 330;
  const pdf = new jsPDF({
    unit: "mm",
    format: [pdfWidth, pdfHeight],
    orientation: "portrait",
  });
  pdf.addImage(dataUrl, "JPEG", 0, 0, pdfWidth, pdfHeight);
  return pdf.output("blob");
}
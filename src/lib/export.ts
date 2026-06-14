import { toPng } from "html-to-image";
import { jsPDF } from "jspdf";
import { ExportSize } from "./types";

export async function exportToPng(
  element: HTMLElement,
  size: ExportSize
): Promise<void> {
  const dataUrl = await toPng(element, {
    width: size.width,
    height: size.height,
    pixelRatio: 2,
    backgroundColor: getComputedStyle(element).backgroundColor || "#ffffff",
  });
  const link = document.createElement("a");
  link.download = `funline-timeline-${Date.now()}.png`;
  link.href = dataUrl;
  link.click();
}

export async function exportToPdf(
  element: HTMLElement,
  size: ExportSize
): Promise<void> {
  const dataUrl = await toPng(element, {
    width: size.width,
    height: size.height,
    pixelRatio: 2,
    backgroundColor: getComputedStyle(element).backgroundColor || "#ffffff",
  });

  const isLandscape = size.width > size.height;
  const pdf = new jsPDF({
    orientation: isLandscape ? "landscape" : "portrait",
    unit: "px",
    format: [size.width, size.height],
  });

  pdf.addImage(dataUrl, "PNG", 0, 0, size.width, size.height);
  pdf.save(`funline-timeline-${Date.now()}.pdf`);
}

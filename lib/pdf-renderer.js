import { getPocketmodLayout } from "./pocketmod-layout.js";

function stripHtml(html) {
    const tmp = document.createElement("div");
    tmp.innerHTML = html;
    return (tmp.textContent || tmp.innerText || "").trim();
}

function drawDashedRect(doc, x, y, width, height) {
    doc.setLineDashPattern([2, 2], 0);
    doc.rect(x, y, width, height);
    doc.setLineDashPattern([], 0);
}

function writeRotatedTextBlock(doc, text, box, rotationDeg) {
    const fontSize = 10;
    const margin = 6;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(fontSize);

    const centerX = box.x + box.width / 2;
    const centerY = box.y + box.height / 2;

    doc.saveGraphicsState();
    doc.text(text, centerX, centerY, {
        angle: rotationDeg,
        align: "center",
        baseline: "middle",
        maxWidth: Math.max(box.width, box.height) - margin * 2,
    });
    doc.restoreGraphicsState();
}

export function createPocketmodPdf(renderedHtmlPages) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
    });

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const layout = getPocketmodLayout(pageWidth, pageHeight);

    doc.setDrawColor(120);
    doc.setTextColor(20);

    layout.forEach((placement) => {
        drawDashedRect(doc, placement.x, placement.y, placement.width, placement.height);

        const html = renderedHtmlPages[placement.pageNumber - 1] ?? "";
        const text = stripHtml(html) || `Seite ${placement.pageNumber}`;

        writeRotatedTextBlock(doc, text, placement, placement.rotationDeg);
    });

}
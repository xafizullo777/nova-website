import { jsPDF } from "jspdf";

export interface CertificatePdfInput {
  recipientName: string;
  title: string;
  category: string;
  issuedDate: string;
  verificationCode: string;
}

export function downloadNovaCertificatePdf(cert: CertificatePdfInput) {
  // Landscape A4 (297 x 210 mm)
  const doc = new jsPDF({
    orientation: "landscape",
    unit: "mm",
    format: "a4",
  });

  const w = 297;
  const h = 210;

  // Crisp off-white academic parchment background
  doc.setFillColor(248, 249, 252);
  doc.rect(0, 0, w, h, "F");

  // Deep Navy top banner accent
  doc.setFillColor(16, 27, 50);
  doc.rect(0, 0, w, 34, "F");

  // Outer Navy frame
  doc.setDrawColor(16, 27, 50);
  doc.setLineWidth(1.4);
  doc.rect(10, 10, w - 20, h - 20);

  // Inner Warm Gold academic border
  doc.setDrawColor(214, 173, 85);
  doc.setLineWidth(0.7);
  doc.rect(14, 14, w - 28, h - 28);

  // Header brand text inside Navy bar
  doc.setTextColor(214, 173, 85);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.text("NOVA  •  SCIENCE & OLYMPIAD SOCIETY", w / 2, 20, {
    align: "center",
  });

  doc.setTextColor(225, 232, 245);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.text("LEARN.   INVESTIGATE.   COMPETE.   CREATE.", w / 2, 27.5, {
    align: "center",
  });

  // Certificate Title
  doc.setTextColor(49, 86, 163);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.text(cert.category.toUpperCase() + "  CERTIFICATE", w / 2, 52, {
    align: "center",
  });

  doc.setTextColor(16, 27, 50);
  doc.setFont("times", "bold");
  doc.setFontSize(32);
  doc.text("Certificate of Achievement", w / 2, 66, { align: "center" });

  // Gold divider
  doc.setDrawColor(214, 173, 85);
  doc.setLineWidth(0.9);
  doc.line(w / 2 - 42, 72, w / 2 + 42, 72);

  // Presented to
  doc.setTextColor(90, 102, 122);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.text("THIS CERTIFICATE IS PROUDLY PRESENTED TO", w / 2, 85, {
    align: "center",
  });

  // Recipient Name
  doc.setTextColor(16, 27, 50);
  doc.setFont("times", "bold");
  doc.setFontSize(30);
  doc.text(cert.recipientName || "NOVA Student", w / 2, 102, {
    align: "center",
  });

  // Subtle underline under name
  doc.setDrawColor(49, 86, 163);
  doc.setLineWidth(0.4);
  doc.line(w / 2 - 68, 107, w / 2 + 68, 107);

  // Achievement description
  doc.setTextColor(60, 72, 92);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11.5);
  doc.text("For outstanding academic dedication and achievement in:", w / 2, 118, {
    align: "center",
  });

  doc.setTextColor(49, 86, 163);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  const titleLines = doc.splitTextToSize(cert.title, 210);
  doc.text(titleLines, w / 2, 129, { align: "center" });

  // Gold Seal Emblem (center bottom)
  doc.setFillColor(214, 173, 85);
  doc.circle(w / 2, 162, 12, "F");
  doc.setDrawColor(16, 27, 50);
  doc.setLineWidth(0.6);
  doc.circle(w / 2, 162, 10, "S");
  doc.setTextColor(16, 27, 50);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.text("NOVA", w / 2, 161, { align: "center" });
  doc.setFontSize(6.5);
  doc.text("VERIFIED", w / 2, 165.5, { align: "center" });

  // Left signature block: Date
  doc.setDrawColor(16, 27, 50);
  doc.setLineWidth(0.4);
  doc.line(36, 167, 102, 167);
  doc.setTextColor(16, 27, 50);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text(cert.issuedDate, 69, 163, { align: "center" });
  doc.setTextColor(95, 108, 128);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.text("DATE OF ISSUE", 69, 173, { align: "center" });

  // Right signature block: Executive Council
  doc.line(w - 102, 167, w - 36, 167);
  doc.setTextColor(16, 27, 50);
  doc.setFont("times", "italic");
  doc.setFontSize(12);
  doc.text("NOVA Executive Council", w - 69, 163, { align: "center" });
  doc.setTextColor(95, 108, 128);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.text("OFFICIAL AUTHORIZATION", w - 69, 173, { align: "center" });

  // Verification footer
  doc.setTextColor(100, 112, 130);
  doc.setFont("courier", "bold");
  doc.setFontSize(8.5);
  doc.text(
    `Verification Code: ${cert.verificationCode}   |   Verify online: nova-website-roan.vercel.app/verify`,
    w / 2,
    189,
    { align: "center" }
  );

  const safeName = cert.verificationCode.replace(/[^a-zA-Z0-9-_]/g, "");
  doc.save(`NOVA-Certificate-${safeName}.pdf`);
}

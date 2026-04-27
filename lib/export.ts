"use client";

/**
 * Client-side export helpers. All heavy libraries (html2canvas, jsPDF) are
 * loaded dynamically on demand so they don't bloat the initial bundle.
 */

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function dataUrlToBlob(dataUrl: string): Blob {
  const [meta, b64] = dataUrl.split(",");
  const mime = meta.match(/data:(.+);base64/)?.[1] ?? "image/png";
  const bin = atob(b64);
  const arr = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
  return new Blob([arr], { type: mime });
}

async function capture(el: HTMLElement): Promise<string> {
  const { default: html2canvas } = await import("html2canvas");
  const canvas = await html2canvas(el, {
    backgroundColor: "#ffffff",
    scale: Math.min(2, window.devicePixelRatio || 1),
    useCORS: true,
    logging: false,
    windowWidth: el.scrollWidth,
    windowHeight: el.scrollHeight,
  });
  return canvas.toDataURL("image/png");
}

export async function exportElementAsPng(el: HTMLElement, filename = "qinsurance.png") {
  const dataUrl = await capture(el);
  downloadBlob(dataUrlToBlob(dataUrl), filename);
}

/**
 * Capture the /print/report route by loading it into a detached offscreen
 * iframe, waiting for fonts + layout, html2canvas-ing it, then tearing the
 * iframe down.
 */
async function captureRoute(url: string, width = 960): Promise<string> {
  const iframe = document.createElement("iframe");
  iframe.style.position = "fixed";
  iframe.style.left = "-20000px";
  iframe.style.top = "0";
  iframe.style.width = `${width}px`;
  iframe.style.height = "100px"; // grown after load
  iframe.style.border = "0";
  iframe.setAttribute("aria-hidden", "true");
  document.body.appendChild(iframe);

  try {
    await new Promise<void>((resolve, reject) => {
      iframe.onload = () => resolve();
      iframe.onerror = () => reject(new Error("iframe load failed"));
      iframe.src = url;
    });

    // Wait a beat for fonts/Lottie/gradients to settle
    await new Promise((r) => setTimeout(r, 800));

    const doc = iframe.contentDocument;
    const root = doc?.getElementById("qi-print-root") ?? doc?.body;
    if (!doc || !root) throw new Error("print root not found");

    // Grow iframe to full content height so html2canvas captures everything
    iframe.style.height = `${root.scrollHeight + 40}px`;
    await new Promise((r) => setTimeout(r, 250));

    const { default: html2canvas } = await import("html2canvas");
    const canvas = await html2canvas(root as HTMLElement, {
      backgroundColor: "#ffffff",
      scale: 2,
      useCORS: true,
      logging: false,
      windowWidth: width,
      windowHeight: root.scrollHeight + 40,
    });
    return canvas.toDataURL("image/png");
  } finally {
    iframe.remove();
  }
}

export async function exportFullInfographicPng(url = "/print/report", filename = "qinsurance-report.png") {
  const dataUrl = await captureRoute(url);
  downloadBlob(dataUrlToBlob(dataUrl), filename);
}

export async function exportReportPdf(url = "/print/report", filename = "qinsurance-report.pdf") {
  const dataUrl = await captureRoute(url);
  const { jsPDF } = await import("jspdf");
  // Create A4 PDF (portrait). Fit the captured image to page width and
  // paginate vertically across as many pages as needed.
  const pdf = new jsPDF({ orientation: "portrait", unit: "pt", format: "a4", compress: true });
  const pageW = pdf.internal.pageSize.getWidth();
  const pageH = pdf.internal.pageSize.getHeight();

  const img = new Image();
  img.src = dataUrl;
  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve();
    img.onerror = () => reject(new Error("image load failed"));
  });

  const scaled = pageW / img.width;
  const totalH = img.height * scaled;

  if (totalH <= pageH) {
    pdf.addImage(dataUrl, "PNG", 0, 0, pageW, totalH, undefined, "FAST");
  } else {
    // Slice into page-sized chunks
    const sliceHeightPx = Math.floor(pageH / scaled);
    const slices = Math.ceil(img.height / sliceHeightPx);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d")!;
    canvas.width = img.width;
    canvas.height = sliceHeightPx;

    for (let i = 0; i < slices; i++) {
      const srcY = i * sliceHeightPx;
      const thisHeight = Math.min(sliceHeightPx, img.height - srcY);
      canvas.height = thisHeight;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, srcY, img.width, thisHeight, 0, 0, img.width, thisHeight);
      const sliceDataUrl = canvas.toDataURL("image/png");
      if (i > 0) pdf.addPage();
      pdf.addImage(sliceDataUrl, "PNG", 0, 0, pageW, thisHeight * scaled, undefined, "FAST");
    }
  }

  pdf.save(filename);
}

export function copyToClipboard(text: string): Promise<void> {
  if (navigator.clipboard?.writeText) return navigator.clipboard.writeText(text);
  return new Promise((resolve, reject) => {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      resolve();
    } catch (e) { reject(e); }
  });
}

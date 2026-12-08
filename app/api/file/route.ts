/**
 * Downloads a document published on the live site (pmci.edu.pk/assets/pdfs/…: PDFs and the DOCX prospectus) as a
 * file: browsers ignore the `download` attribute on links to another site, so the "Download" buttons come through here.
 * Only that one folder is served; anything else is refused.
 */
const ALLOWED = "https://pmci.edu.pk/assets/pdfs/";
const TYPES: Record<string, string> = {
  pdf: "application/pdf",
  doc: "application/msword",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
};

export async function GET(req: Request) {
  const u = new URL(req.url).searchParams.get("u") ?? "";
  const ext = u.split(".").pop()?.toLowerCase() ?? "";
  if (!u.startsWith(ALLOWED) || u.includes("..") || !TYPES[ext]) return new Response("Not found", { status: 404 });
  const res = await fetch(u, { next: { revalidate: 86400 } });
  if (!res.ok || !res.body) return new Response("Not found", { status: 404 });
  const name = decodeURIComponent(u.slice(ALLOWED.length)).replace(/[^\w .()-]/g, "") || `document.${ext}`;
  return new Response(res.body, {
    headers: {
      "Content-Type": TYPES[ext],
      "Content-Disposition": `attachment; filename="${name}"`,
      "Cache-Control": "public, max-age=86400",
    },
  });
}

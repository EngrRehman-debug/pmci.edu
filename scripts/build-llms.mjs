// Writes public/llms.txt (https://llmstxt.org) from content/site.json.
// Run after scripts/build-content.mjs:  node scripts/build-llms.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const { site, collections: c } = JSON.parse(readFileSync(join(root, "content/site.json"), "utf8"));
const u = (p) => `${site.url}${p}`;
const page = (path) => c.contentPages.find((p) => p.path === path);
const link = (path, title, desc) => `- [${title}](${u(path)})${desc ? `: ${desc}` : ""}`;

const lines = [
  `# ${site.name} (${site.shortName})`,
  "",
  `> ${site.description}`,
  "",
  site.about,
  "",
  `- Address: ${site.contact.address}`,
  ...site.contact.phones.map((p) => `- ${p.label}: ${p.value}`),
  ...site.contact.emails.map((e) => `- ${e.label} email: ${e.value}`),
  ...site.contact.hours.map((h) => `- Hours: ${h}`),
  `- Parent organisation: ${site.parentOrg}`,
  `- Affiliation: ${site.affiliation}`,
  `- Accreditations: ${site.accreditations.map((a) => `${a.name} (${a.detail})`).join("; ")}`,
  `- Key figures: ${site.stats.map((s) => `${s.value} ${s.label}`).join("; ")}`,
  "",
  "## Programs",
  ...c.programs.map((p) => link(p.href, p.title, `${p.duration}. ${p.eligibility}. ${p.seats}. ${p.recognizedBy}.`)),
  "",
  "## Admissions",
  ...c.contentPages.filter((p) => p.path === "admissions" || p.path.startsWith("admissions/")).map((p) => link(`/${p.path}`, p.title, p.description)),
  "",
  "## Academics",
  ...c.contentPages.filter((p) => (p.path === "academics" || (p.path.startsWith("academics/") && p.path.split("/").length <= 2) || p.path.startsWith("programs/") && p.path.split("/").length === 2)).map((p) => link(`/${p.path}`, p.title)),
  link("/academics/faculty", "Faculty"),
  "",
  "## Hospital & campus",
  ...c.contentPages.filter((p) => ["hospital", "campus-life", "academics/library", "research-quality", "research", "qec", "policies"].includes(p.path)).map((p) => link(`/${p.path}`, p.title, p.description)),
  "",
  "## Optional",
  link("/about", "About PMCI"),
  link("/news", "News"),
  link("/careers", "Careers"),
  link("/downloads", "Downloads (official PDFs)"),
  link("/faqs", "Frequently Asked Questions"),
  link("/contact", "Contact"),
  link("/sitemap.xml", "Sitemap"),
  "",
];
writeFileSync(join(root, "public/llms.txt"), lines.join("\n"));
console.log(`public/llms.txt: ${lines.length} lines`);

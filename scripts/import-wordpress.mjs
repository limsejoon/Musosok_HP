// 일회성 스크립트: wp-backup/의 워드프레스 백업을 src/content/portfolio/로 변환합니다.
// 사용법: node scripts/import-wordpress.mjs
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const J = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, "wp-backup/json", f), "utf8"));
const portfolio = J("portfolio.json");
const media = new Map(J("media_all.json").map((m) => [m.id, m]));
const cats = new Map(J("tax_portfolio_category.json").map((c) => [c.id, c.slug]));
const OUT = path.join(ROOT, "src/content/portfolio");

const ENT = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
const decode = (s) =>
  s
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&(\w+);/g, (m, n) => ENT[n] ?? m);

function toMarkdown(html) {
  let s = html
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/\[\/?(vc_|lab_)[^\]]*\]/g, "\n")
    .replace(/<a [^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g, (_, h, t) => `[${t.replace(/<[^>]+>/g, "")}](${h})`)
    .replace(/<br\s*\/?>/g, "  \n")
    .replace(/<\/(p|div|h\d|li)>/g, "\n\n")
    .replace(/<li[^>]*>/g, "- ")
    .replace(/<(strong|b)>([\s\S]*?)<\/\1>/g, "**$2**")
    .replace(/<[^>]+>/g, "");
  s = decode(s);
  return s
    .split("\n")
    .map((l) => l.replace(/[ \t]+$/g, (m) => (m === "  " ? m : "")).replace(/^\s+/, ""))
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

const yaml = (v) => JSON.stringify(v); // JSON 문자열은 유효한 YAML

fs.rmSync(OUT, { recursive: true, force: true });
let n = 0;
for (const p of portfolio) {
  const slug = decodeURIComponent(p.slug);
  const dir = path.join(OUT, slug);
  fs.mkdirSync(dir, { recursive: true });

  let cover = null;
  const m = media.get(p.featured_media);
  if (m) {
    const rel = decodeURIComponent(m.source_url.split("/wp-content/uploads/")[1]);
    const src = path.join(ROOT, "wp-backup/uploads", rel);
    if (fs.existsSync(src)) {
      cover = "cover" + path.extname(src).toLowerCase();
      fs.copyFileSync(src, path.join(dir, cover));
    }
  }

  const fm = [
    "---",
    `title: ${yaml(decode(p.title.rendered))}`,
    `date: ${p.date.slice(0, 10)}`,
    `categories: [${p.portfolio_category.map((id) => cats.get(id)).filter(Boolean).join(", ")}]`,
    cover ? `cover: ./${cover}` : null,
    "gallery: []",
    "---",
  ].filter((l) => l !== null);

  fs.writeFileSync(path.join(dir, "index.md"), fm.join("\n") + "\n\n" + toMarkdown(p.content.rendered) + "\n");
  n++;
  if (!cover) console.log("no cover:", slug);
}
console.log("converted", n);

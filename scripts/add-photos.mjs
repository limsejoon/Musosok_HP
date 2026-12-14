// 사진 폴더를 포트폴리오 프로젝트 갤러리에 넣습니다. (macOS 전용: sips 사용)
// 사용법: node scripts/add-photos.mjs <프로젝트-주소이름> <사진폴더> [--replace]
//   - 사진은 긴 변 1600px JPG로 줄여서 01.jpg, 02.jpg ... 로 저장
//   - index.md의 gallery 목록을 자동으로 채움 (--replace: 기존 갤러리를 지우고 새로)
//   - 대표 사진(cover)이 없으면 첫 사진을 대표 사진으로 지정
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const [slug, srcDir, flag] = process.argv.slice(2);
if (!slug || !srcDir) {
  console.error("사용법: node scripts/add-photos.mjs <프로젝트-주소이름> <사진폴더> [--replace]");
  process.exit(1);
}
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const dir = path.join(ROOT, "src/content/portfolio", slug);
const mdPath = path.join(dir, "index.md");
if (!fs.existsSync(mdPath)) throw new Error(`프로젝트가 없습니다: ${slug}`);

const PHOTO = /\.(jpe?g|png|heic|webp|tiff?)$/i;
const SKIP = /thum/i; // 워드프레스 썸네일용 파일은 대표 사진과 중복이라 제외
const natural = new Intl.Collator("ko", { numeric: true, sensitivity: "base" });
const files = fs
  .readdirSync(srcDir)
  .filter((f) => PHOTO.test(f) && !SKIP.test(f) && !f.startsWith("."))
  .sort(natural.compare);

let md = fs.readFileSync(mdPath, "utf8");
const existing = (md.match(/^gallery: \[(.*)\]$/m)?.[1] || "").split(",").map((s) => s.trim()).filter(Boolean);
if (flag === "--replace") {
  for (const g of existing) fs.rmSync(path.join(dir, g.replace("./", "")), { force: true });
  existing.length = 0;
}

let n = existing.length;
const added = [];
for (const f of files) {
  n++;
  const name = String(n).padStart(2, "0") + ".jpg";
  execFileSync("sips", ["-s", "format", "jpeg", "-s", "formatOptions", "78", "-Z", "1600",
    path.join(srcDir, f), "--out", path.join(dir, name)], { stdio: "ignore" });
  added.push(`./${name}`);
}

const gallery = [...existing, ...added];
md = md.replace(/^gallery: \[.*\]$/m, `gallery: [${gallery.join(", ")}]`);
if (!/^cover:/m.test(md) && gallery.length) md = md.replace(/^gallery:/m, `cover: ${gallery[0]}\ngallery:`);
fs.writeFileSync(mdPath, md);
console.log(`${slug}: 사진 ${added.length}장 추가 (총 ${gallery.length}장)`);

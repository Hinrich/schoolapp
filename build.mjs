// Buduje stronę: node build.mjs
// - wczytuje każdy plik content/*.mjs (eksport domyślny = test) albo content/*.json
// - sprawdza poprawność (tools/lib.mjs → validate)
// - zapisuje docs/index.html, docs/tests/<id>.json, docs/tests/index.json
// - zapisuje docs/testy-offline.html: jeden plik ze wszystkimi testami, działa bez internetu i serwera
import { readdir, readFile, writeFile, mkdir, rm } from "node:fs/promises";
import { validate } from "./tools/lib.mjs";

const root = new URL(".", import.meta.url);
const p = f => new URL(f, root);

const files = (await readdir(p("content/"))).filter(f => /\.(mjs|json)$/.test(f)).sort();
const tests = [];
for (const f of files) {
  const t = f.endsWith(".json")
    ? JSON.parse(await readFile(p("content/" + f), "utf8"))
    : (await import(new URL("content/" + f, root).href + "?t=" + Date.now())).default;
  validate(t);
  tests.push(t);
}
tests.sort((a, b) => (a.order ?? 999) - (b.order ?? 999) || a.title.localeCompare(b.title, "pl"));

const index = tests.map(t => ({ id: t.id, title: t.title, ...(t.subject ? { subject: t.subject } : {}), subtitle: t.subtitle || "", lang: t.lang, questions: t.sections.reduce((s, x) => s + x.n, 0) }));

await rm(p("docs/"), { recursive: true, force: true });
await mkdir(p("docs/tests/"), { recursive: true });
// wersja strony = czas zbudowania (lokalny), np. "2026-12-06 12:40:05"
const d = new Date(), z = x => String(x).padStart(2, "0");
const VER = `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())} ${z(d.getHours())}:${z(d.getMinutes())}:${z(d.getSeconds())}`;
const src = await readFile(p("app/index.html"), "utf8");
if (!src.includes('const VER="__VER__";')) throw new Error("Brak stałej VER w app/index.html");
const app = src.replace('const VER="__VER__";', `const VER="${VER}";`);
await writeFile(p("docs/index.html"), app);
await writeFile(p("docs/tests/index.json"), JSON.stringify(index, null, 1));
await writeFile(p("docs/version.json"), JSON.stringify({ v: VER }));
for (const t of tests) await writeFile(p(`docs/tests/${t.id}.json`), JSON.stringify(t));

const data = JSON.stringify({ index, tests: Object.fromEntries(tests.map(t => [t.id, t])) }).replace(/</g, "\\u003c");
const marker = '<script id="embedded" type="application/json"></script>';
if (!app.includes(marker)) throw new Error("Brak znacznika embedded w app/index.html");
await writeFile(p("docs/testy-offline.html"), app.replace(marker, `<script id="embedded" type="application/json">${data}</script>`));

for (const t of tests) {
  const n = t.sections.reduce((s, x) => s + x.items.length, 0);
  console.log(`✓ ${t.id}: ${t.sections.length} działów, ${n} pytań w bazie, ${index.find(i => i.id === t.id).questions} w pełnym teście`);
}
console.log(`Gotowe: docs/ (wersja ${VER})`);

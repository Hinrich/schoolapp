// Sprawdza wszystkie testy z docs/tests tym samym kodem oceniania, którego używa strona:
// - poprawna odpowiedź (a[0] i każda z a) musi być uznana,
// - każda przewidziana błędna odpowiedź (m) musi być odrzucona i mieć wyjaśnienie.
// Uruchom po `node build.mjs`:  node tools/check.mjs
import { readFile, readdir } from "node:fs/promises";

const app = await readFile(new URL("../app/index.html", import.meta.url), "utf8");
const grab = re => { const m = app.match(re); if (!m) throw new Error("Nie znalazłem w app/index.html: " + re); return m[0]; };
const src = [grab(/const norm=.*\n/), grab(/const loose=.*\n/), grab(/function grade\(q,raw\)\{[\s\S]*?\n return\{ok:false,why:q\.rule\|\|""\};\}/)].join("\n");
const grade = new Function(src + "\nreturn grade;")();

let bad = 0, total = 0;
const dir = new URL("../docs/tests/", import.meta.url);
for (const f of (await readdir(dir)).filter(f => f.endsWith(".json") && f !== "index.json")) {
  const t = JSON.parse(await readFile(new URL(f, dir), "utf8"));
  for (const s of t.sections) for (const q of s.items) {
    total++;
    for (const a of q.a) if (!grade(q, a).ok) { bad++; console.log(`✗ ${t.id}/${q.id}: poprawna „${a}” nie jest uznana`); }
    for (const [x, why] of q.m || []) {
      const g = grade(q, x);
      if (g.ok) { bad++; console.log(`✗ ${t.id}/${q.id}: błąd „${x}” jest uznany za poprawny`); }
      else if (!g.why) { bad++; console.log(`✗ ${t.id}/${q.id}: brak wyjaśnienia dla „${x}”`); }
    }
    if (q.ch) {
      if (!q.ch.includes(q.a[0])) { bad++; console.log(`✗ ${t.id}/${q.id}: poprawnej odpowiedzi „${q.a[0]}” nie ma wśród przycisków`); }
      if (new Set(q.ch).size !== q.ch.length) { bad++; console.log(`✗ ${t.id}/${q.id}: powtórzony przycisk`); }
      for (const x of q.ch) if (x !== q.a[0]) {
        const g = grade(q, x);
        if (g.ok) { bad++; console.log(`✗ ${t.id}/${q.id}: zły przycisk „${x}” jest uznany za poprawny`); }
        else if (!(q.m || []).some(([y]) => y === x)) { bad++; console.log(`✗ ${t.id}/${q.id}: przycisk „${x}” nie ma własnego wyjaśnienia w m`); }
      }
    }
    if (q.cs && q.a[0] !== q.a[0].toLowerCase() && grade(q, q.a[0].toLowerCase()).ok) { bad++; console.log(`✗ ${t.id}/${q.id}: pytanie z wielkimi literami przyjmuje odpowiedź małymi literami`); }
    if (!q.good && !q.rule) { bad++; console.log(`✗ ${t.id}/${q.id}: brak good/rule`); }
  }
}
console.log(bad ? `Problemy: ${bad} (sprawdzono ${total} pytań)` : `OK – sprawdzono ${total} pytań`);
process.exit(bad ? 1 : 0);

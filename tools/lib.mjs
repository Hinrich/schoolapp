// Pomocnicze funkcje do tworzenia treści testów (uruchamiane przy budowaniu, nie w przeglądarce).
// Każda funkcja zwraca listę pytań w formacie opisanym w FORMAT.md.

export const cap = s => s ? s[0].toUpperCase() + s.slice(1) : s;
export const glue = s => s.replace(/'\s+/g, "'").replace(/\s+/g, " ").trim();
export const isVowel = (s, re = /^[aeéèêiîoôuœhy]/i) => re.test(s);

/** Iloczyn kartezjański: product({a:[1,2], b:['x','y']}) → [{a:1,b:'x'}, ...] */
export function product(dims) {
  return Object.entries(dims).reduce(
    (acc, [k, vals]) => acc.flatMap(o => vals.map(v => ({ ...o, [k]: v }))),
    [{}]
  );
}

/** Usuwa duplikaty błędnych odpowiedzi i te równe poprawnej. */
export function cleanMistakes(item) {
  const ok = new Set(item.a.map(x => x.toLowerCase()));
  const seen = new Set();
  item.m = (item.m || []).filter(([t]) => {
    const k = t.toLowerCase();
    if (!t || ok.has(k) || seen.has(k)) return false;
    seen.add(k);
    return true;
  });
  return item;
}

/**
 * Słówka: polski → język obcy.
 * words: [{pl, a, alt?, art?, w?, good?}]
 *   a   – poprawna odpowiedź (np. "le poisson")
 *   art – rodzajnik (klucz z opts.articles), w – samo słowo bez rodzajnika
 * opts: {id, articles?: {klucz: {form(w)→string, why(w)→string, good→string}}, hint, prefix}
 */
export function vocab(words, opts = {}) {
  const A = opts.articles;
  return words.map(x => {
    const m = [];
    if (A && x.art) {
      m.push([x.w, `Dobrze, ale dopisz rodzajnik: ${x.a}.`]);
      for (const [k, def] of Object.entries(A)) if (k !== x.art) m.push([def.form(x.w), `${def.why(x.w)} Mówimy: ${x.a}.`]);
    }
    for (const y of words) if (y !== x) {
      m.push([y.a, `${y.a} znaczy „${y.pl}”.`]);
      if (y.w) m.push([y.w, `„${y.w}” znaczy „${y.pl}”.`]);
    }
    return cleanMistakes({
      id: `${opts.prefix || "v"}:${x.w || x.a}`,
      q: `„${x.pl}”`,
      hint: opts.hint || "Napisz w języku obcym.",
      a: [x.a, ...(x.alt || [])],
      m,
      good: x.good || (A && x.art ? `„${x.pl}” to ${x.a}. ${A[x.art].good}` : `„${x.pl}” to ${x.a}.`),
      rule: `„${x.pl}” to ${x.a}.`,
      sk: `${opts.prefix || "v"}:${x.w || x.a}`,
      sl: `${x.pl} → ${x.a}`,
    });
  });
}

/**
 * Odmiana czasowników.
 * verbs: {nazwa: {pl, forms:[6 form], obj, traps?: {indeksOsoby: [[błąd, dlaczego], ...]}}}
 * persons: [[zaimek, indeks], ...]  labels: opis indeksów, np. ["je","tu","il / elle / on",...]
 * opts.subject(p, form) → tekst przed luką (np. "J'" albo "Nous ")
 */
export function conj(verbs, persons, labels, opts = {}) {
  const subject = opts.subject || ((p) => cap(p) + " ");
  const out = [];
  for (const [vb, V] of Object.entries(verbs)) for (const [p, k] of persons) {
    const c = V.forms[k], subj = subject(p, c);
    const m = [...((V.traps && V.traps[k]) || [])];
    V.forms.forEach(f => {
      if (f === c) return;
      const who = labels.filter((_, i) => V.forms[i] === f).join(", ");
      m.push([f, `„${f}” to forma dla: ${who}. Dla „${p}” mówimy: ${subj}${c}.`]);
    });
    out.push(cleanMistakes({
      id: `c:${vb}:${p}`,
      q: `${subj}___ ${V.obj}.`,
      hint: `Wpisz formę czasownika ${vb} (${V.pl}) dla „${p}”.`,
      a: [c],
      m,
      strip: `^(${p} |j')`,
      good: `Dla „${p}” mówimy: ${subj}${c}.`,
      rule: `Dla „${p}” mówimy: ${subj}${c}.`,
      sk: `c:${vb}:${k}`,
      sl: `${vb}: ${labels[k]} → ${c}`,
    }));
  }
  return out;
}

/** Gotowe zdania / zwroty do przetłumaczenia: [{pl, a, alt?, m:[[błąd, dlaczego]], good}] */
export function phrases(list, opts = {}) {
  return list.map((x, i) => cleanMistakes({
    id: `${opts.prefix || "f"}:${i}`,
    q: `„${x.pl}”`,
    hint: opts.hint || "Napisz to zdanie w języku obcym.",
    a: [x.a, ...(x.alt || [])],
    m: x.m || [],
    good: x.good || `Po francusku: ${x.a}`,
    rule: `Poprawnie: ${x.a}`,
    sk: `${opts.prefix || "f"}:${x.pl}`,
    sl: `${x.pl} → ${x.a}`,
  }));
}

/** Sprawdza, czy treść testu jest poprawna. Rzuca błąd z opisem. */
export function validate(test) {
  const err = m => { throw new Error(`[${test.id}] ${m}`); };
  for (const k of ["id", "title", "lang", "sections"]) if (!test[k]) err(`brak pola ${k}`);
  if (!/^[a-z0-9-]+$/.test(test.id)) err("id może mieć tylko małe litery, cyfry i myślniki");
  const ids = new Set();
  for (const s of test.sections) {
    if (Array.isArray(s.cards) && s.cards.some(c => !c.f || !c.b)) err(`dział ${s.id}: każda karta w cards musi mieć f i b`);
    if (!s.id || !s.name || !s.n || !Array.isArray(s.items)) err(`dział ${s.id || "?"}: wymagane id, name, n, items`);
    if (!s.items.length) err(`dział ${s.id}: brak pytań`);
    for (const it of s.items) {
      if (!it.id || !it.q || !Array.isArray(it.a) || !it.a.length) err(`dział ${s.id}: pytanie bez id/q/a: ${JSON.stringify(it).slice(0, 120)}`);
      if (ids.has(it.id)) err(`powtórzone id pytania: ${it.id}`);
      ids.add(it.id);
      if (it.ch && (!Array.isArray(it.ch) || it.ch.length < 2 || !it.ch.includes(it.a[0]))) err(`pytanie ${it.id}: ch musi mieć co najmniej 2 odpowiedzi, w tym a[0]`);
      if (it.strip) try { new RegExp(it.strip); } catch { err(`zły strip w ${it.id}`); }
      for (const c of it.c || []) try { new RegExp(c.re); } catch { err(`zły regex w ${it.id}`); }
    }
  }
  return test;
}

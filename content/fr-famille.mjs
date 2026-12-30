// Francuski – Parcours 3: Ma famille (podręcznik str. 30–39, ćwiczenia str. 20–27)
import { vocab, conj, phrases, cap, glue, isVowel, cleanMistakes } from "../tools/lib.mjs";

const noNe = "Brakuje „ne”. Przeczenie ma dwie części: ne (n') przed czasownikiem i pas po nim.";
const noPas = "Brakuje „pas”. Przeczenie ma dwie części: ne (n') przed czasownikiem i pas po nim.";

// ---------- rodzajniki ----------
const ARTICLES = {
  "le":  { form: w => "le " + w,  why: () => "„le” stawiamy przed słowami rodzaju męskiego, które zaczynają się od spółgłoski.", good: "Rodzajnik le, bo to słowo rodzaju męskiego." },
  "la":  { form: w => "la " + w,  why: () => "„la” stawiamy przed słowami rodzaju żeńskiego, które zaczynają się od spółgłoski.", good: "Rodzajnik la, bo to słowo rodzaju żeńskiego." },
  "l'":  { form: w => "l'" + w,   why: w => `„l'” piszemy tylko przed samogłoską lub h, a „${w}” zaczyna się od spółgłoski.`, good: "Rodzajnik l', bo słowo zaczyna się od samogłoski." },
  "les": { form: w => "les " + w, why: () => "„les” jest dla liczby mnogiej (kilku rzeczy).", good: "Rodzajnik les, bo to liczba mnoga." },
};
const UN = {
  "un":    { form: w => "un " + w,    why: () => "„un” jest dla rodzaju męskiego.", good: "Rodzajnik un, bo to słowo rodzaju męskiego." },
  "une":   { form: w => "une " + w,   why: () => "„une” jest dla rodzaju żeńskiego.", good: "Rodzajnik une, bo to słowo rodzaju żeńskiego." },
  "des":   { form: w => "des " + w,   why: () => "„des” jest dla liczby mnogiej (kilku rzeczy).", good: "Rodzajnik des, bo to liczba mnoga." },
  "de la": { form: w => "de la " + w, why: () => "„de la” stawiamy przed czymś, czego nie liczymy (trochę czegoś), np. de la colle.", good: "De la, bo kleju nie liczymy (trochę kleju)." },
};
const W = (w, art, pl, extra = {}) => ({ w, art, pl, a: (extra.A || ARTICLES)[art].form(w), ...extra });
// słowa z łącznikiem: przewidziany błąd bez łącznika
const hyphen = items => items.map(it => {
  if (it.a[0].includes("-")) it.m.unshift([it.a[0].replace(/-/g, " "), `Piszemy z łącznikiem (-): ${it.a[0]}.`]);
  return cleanMistakes(it);
});

// ---------- twarz ----------
const FACE = [
  W("visage","le","twarz"), W("nez","le","nos"),
  W("bouche","la","usta", { good: "„Usta” to la bouche. Uwaga: po polsku usta to liczba mnoga, a po francusku jedna: la bouche." }),
  W("moustache","la","wąsy", { good: "„Wąsy” to la moustache. Uwaga: po polsku wąsy to liczba mnoga, a po francusku jedna: la moustache." }),
  W("barbe","la","broda"), W("cheveux","les","włosy"), W("dents","les","zęby"), W("yeux","les","oczy"), W("oreilles","les","uszy"),
  W("œil","l'","oko", { alt: ["un œil"], good: "„Oko” to l'œil (un œil). Dwoje oczu to zupełnie inne słowo: les yeux." }),
];

// ---------- akcesoria i przybory ----------
const ACC = [
  W("chapeau","un","kapelusz",{A:UN}), W("lunettes","des","okulary",{A:UN}), W("boucles d'oreilles","des","kolczyki",{A:UN}),
  W("bâtons","des","patyczki",{A:UN}), W("feuilles en carton","des","kartki z kartonu",{A:UN}), W("feutres","des","flamastry",{A:UN}),
  W("ciseaux","des","nożyczki",{A:UN}), W("colle","de la","klej",{A:UN}),
];

// ---------- włosy i oczy ----------
// [przymiotnik, po polsku, forma bez -s (albo null), forma żeńska]
const HAIR = [["courts","krótkie","court","courtes"],["longs","długie","long","longues"],["blonds","blond","blond","blondes"],["châtains","kasztanowe","châtain","châtaines"],["roux","rude",null,"rousses"],["noirs","czarne","noir","noires"]];
const EYES = [["bleus","niebieskie","bleu","bleues"],["verts","zielone","vert","vertes"],["noirs","czarne","noir","noires"],["marron","brązowe",null,null],["gris","szare",null,"grises"]];
const ALLADJ = [...HAIR, ...EYES.filter(e => e[0] !== "noirs"), ["chauve","łysy"]];
const KIND = { h: { noun: "cheveux", pl: "włosy" }, e: { noun: "yeux", pl: "oczy" } };
const special = adj => adj === "roux" ? "„Roux” kończy się na x, więc nie dodajemy -s: les cheveux roux."
  : adj === "gris" ? "„Gris” kończy się na s, więc nic nie dodajemy: les yeux gris."
  : adj === "marron" ? "„Marron” nigdy się nie zmienia: les yeux marron (bez -s)." : null;
const colorItems = [...HAIR.map(x => [x, "h"]), ...EYES.map(x => [x, "e"])].map(([[adj, pl, sing, fem], k]) => {
  const K = KIND[k], plural = `${cap(K.pl)} (les ${K.noun}) to liczba mnoga, więc przymiotnik ma -s: les ${K.noun} ${adj}.`;
  const m = [];
  if (sing) m.push([sing, plural]);
  if (fem) m.push([fem, `${cap(K.noun)} są rodzaju męskiego, więc bez -e: les ${K.noun} ${adj}.`]);
  if (adj === "roux") m.push(["rouxs", special(adj)]);
  if (adj === "marron") m.push(["marrons", special(adj)], ["marrone", special(adj)]);
  if (adj === "gris") m.push(["griss", special(adj)]);
  for (const o of ALLADJ) if (o[0] !== adj) m.push([o[0], `„${o[0]}” znaczy „${o[1]}”.`]);
  const good = special(adj) || `„${cap(pl)}” ${K.pl} to les ${K.noun} ${adj} – z -s, bo ${K.pl} to liczba mnoga.`;
  return cleanMistakes({
    id: `ch:${k}:${adj}`, q: `„${pl}” (${K.pl})`, hint: "Napisz po francusku przymiotnik (jedno słowo).",
    a: [adj, `les ${K.noun} ${adj}`], m, good, rule: `„${cap(pl)}” ${K.pl}: les ${K.noun} ${adj}.`,
    sk: `ch:${k}:${adj}`, sl: `${pl} (${K.pl}) → ${adj}`,
  });
});
colorItems.push(cleanMistakes({
  id: "ch:chauve", q: "„łysy”", hint: "Napisz po francusku przymiotnik (jedno słowo).", a: ["chauve", "il est chauve"],
  m: ALLADJ.filter(o => o[0] !== "chauve").map(o => [o[0], `„${o[0]}” znaczy „${o[1]}”.`]),
  good: "„Łysy” to chauve: il est chauve (on jest łysy).", rule: "„Łysy” to chauve: il est chauve.", sk: "ch:chauve", sl: "łysy → chauve",
}));

// ---------- jak wygląda? opis ----------
// [po polsku, po polsku przeczenie, J'ai…, Je n'ai pas…, osoba]
const AV = [["Mam","Nie mam","J'ai","Je n'ai pas","je"],["Masz","Nie masz","Tu as","Tu n'as pas","tu"],["On ma","On nie ma","Il a","Il n'a pas","il"],["Ona ma","Ona nie ma","Elle a","Elle n'a pas","elle"]];
const BE = { je: "Je suis", tu: "Tu es", il: "Il est", elle: "Elle est" };
const AVNOCUT = { je: "Je ne ai pas", tu: "Tu ne as pas", il: "Il ne a pas", elle: "Elle ne a pas" };
const descItems = [];
// zdania z les cheveux / les yeux
for (const [P, , S, , p] of AV) for (const [[adj, pl, sing], k] of [...HAIR.map(x => [x, "h"]), ...EYES.map(x => [x, "e"])]) {
  const K = KIND[k], good = `${S} les ${K.noun} ${adj}.`;
  descItems.push(cleanMistakes({
    id: `d1:${p}:${k}:${adj}`, q: `„${P} ${pl} ${K.pl}.”`, hint: "Napisz to zdanie po francusku.", a: [good],
    m: [[`${S} des ${K.noun} ${adj}`, `W opisie wyglądu (jak w książce) przed ${K.noun} stoi les: ${good}`],
        [`${S} ${K.noun} ${adj}`, `Przed ${K.noun} brakuje les: ${good}`],
        [`${S} les ${adj} ${K.noun}`, `Kolor i długość stoją po słowie: les ${K.noun} ${adj}.`],
        ...(sing ? [[`${S} les ${K.noun} ${sing}`, `${cap(K.pl)} to liczba mnoga, więc ${adj} (z -s).`]] : []),
        ...(special(adj) ? [[`${S} les ${K.noun} ${adj === "roux" ? "rouxs" : adj === "gris" ? "griss" : "marrons"}`, special(adj)]] : []),
        [`${BE[p]} les ${K.noun} ${adj}`, `Wygląd opisujemy czasownikiem avoir (mieć): ${S.toLowerCase()}.`]],
    c: [{ re: " (est|es|suis) ", why: `Wygląd opisujemy czasownikiem avoir (mieć): j'ai, tu as, il a, elle a. Poprawnie: ${good}` },
        { re: ` les ${K.noun} `, not: true, why: `${cap(K.pl)} to les ${K.noun}. Poprawnie: ${good}` },
        { re: ` ${adj} `, not: true, why: `„${cap(pl)}” to ${adj}. Poprawnie: ${good}` },
        { re: `^ ${S.toLowerCase()} `, not: true, why: `Sprawdź początek zdania: „${P}” to ${S}.` }],
    good: `${S} = ${P.toLowerCase()}. Przed ${K.noun} stoi les, a przymiotnik po słowie: les ${K.noun} ${adj}.`,
    rule: `Poprawnie: ${good}`, sk: `d1:${k}`, sl: `${P} … ${K.pl} → ${S} les ${K.noun} …`, wt: 0.3,
  }));
}
// akcesoria: tak i nie
const ACCD = [["okulary","okularów","des","lunettes"],["kapelusz","kapelusza","un","chapeau"],["kolczyki","kolczyków","des","boucles d'oreilles"],["wąsy","wąsów","une","moustache"],["brodę","brody","une","barbe"]];
for (const [P, Pn, S, Sn, p] of AV) for (const [pl, plGen, art, n] of ACCD) {
  const yes = `${S} ${art} ${n}.`, no = `${Sn} de ${n}.`, other = art === "des" ? "un" : art === "un" ? "une" : "un";
  descItems.push(cleanMistakes({
    id: `d2:${p}:${n}`, q: `„${P} ${pl}.”`, hint: "Napisz to zdanie po francusku.", a: [yes],
    m: [[`${S} ${other} ${n}`, `${UN[art].why()} Poprawnie: ${yes}`], [`${S} ${n}`, `Przed ${n} brakuje rodzajnika: ${yes}`],
        [`${BE[p]} ${art} ${n}`, `„Mieć” to avoir: ${S.toLowerCase()}. Poprawnie: ${yes}`]],
    c: [{ re: " (est|es|suis) ", why: `„Mieć” to avoir: j'ai, tu as, il a, elle a. Poprawnie: ${yes}` }],
    good: `${S} = ${P.toLowerCase()}, a ${n} ma rodzajnik ${art}: ${yes}`, rule: `Poprawnie: ${yes}`,
    sk: `d2:${art}`, sl: `${P} ${art === "des" ? "okulary/kolczyki" : art === "un" ? "kapelusz" : "wąsy/brodę"} → ${S} ${art} …`, wt: 0.4,
  }));
  const keep = `Po ne… pas zamiast ${art} jest de: ${no}`;
  descItems.push(cleanMistakes({
    id: `d3:${p}:${n}`, q: `„${Pn} ${plGen}.”`, hint: "Napisz to zdanie po francusku (z ne… pas).", a: [no],
    m: [[`${Sn} ${art} ${n}`, keep], [`${Sn} des ${n}`, keep], [`${Sn} les ${n}`, keep],
        [`${S} pas de ${n}`, `${noNe} ${no}`], [`${AVNOCUT[p]} de ${n}`, `Przed samogłoską ne skraca się do n': ${no}`]],
    c: [{ re: " (n'|ne )", not: true, why: `${noNe} ${no}` }, { re: " pas ", not: true, why: `${noPas} ${no}` },
        { re: " pas (un|une|des|le|la|les) ", why: keep }],
    good: `Przeczenie: n'… pas. Po pas zamiast ${art} jest de: ${no}`, rule: `Poprawnie: ${no}`,
    sk: "d3", sl: "nie ma … → n'a pas de …", wt: 0.4,
  }));
}
// łysy
for (const [pl, fr, p] of [["On jest łysy.","Il est chauve.","il"],["Jestem łysy.","Je suis chauve.","je"]]) descItems.push(cleanMistakes({
  id: `d4:${p}`, q: `„${pl}”`, hint: "Napisz to zdanie po francusku.", a: [fr],
  m: [[p === "il" ? "Il a chauve" : "J'ai chauve", `Łysy się „jest”, a nie „ma”: ${fr}`], [p === "il" ? "Il a les cheveux chauve" : "J'ai les cheveux chauve", `Łysy się „jest”: ${fr}`]],
  good: `Łysy się „jest”: ${fr}`, rule: `Poprawnie: ${fr}`, sk: "d4", sl: "łysy → est chauve",
}));
// luki
const GAPS = [
  ["J'ai ___ yeux bleus.", ["les"], [["des","Przy oczach i włosach (jak w książce) stoi les: j'ai les yeux bleus."],["le","Yeux to liczba mnoga: les yeux."],["un","Yeux to liczba mnoga: les yeux."]], "Przed yeux i cheveux stoi les: j'ai les yeux bleus.", "g:les"],
  ["Elle a ___ cheveux longs.", ["les"], [["des","Przy oczach i włosach (jak w książce) stoi les: elle a les cheveux longs."],["la","Cheveux to liczba mnoga: les cheveux."]], "Przed cheveux stoi les: elle a les cheveux longs.", "g:les"],
  ["Il ___ les cheveux roux.", ["a"], [["est","Włosy się „ma”: il a. „Est” (jest) mówimy przy chauve: il est chauve."],["as","„As” jest dla tu: tu as. Dla il: il a."],["ai","„Ai” jest dla je: j'ai. Dla il: il a."],["à","Czasownik „ma” piszemy bez akcentu: il a. „À” z akcentem znaczy „do, w”."]], "Il a = on ma: il a les cheveux roux.", "g:a"],
  ["Tu ___ les yeux verts.", ["as"], [["a","„A” jest dla il / elle. Dla tu: tu as."],["es","„Tu es” znaczy „jesteś”. Masz = tu as."],["ai","„Ai” jest dla je. Dla tu: tu as."]], "Tu as = ty masz: tu as les yeux verts.", "g:as"],
  ["Il ___ chauve.", ["est"], [["a","Łysy się „jest”, a nie „ma”: il est chauve."],["es","„Es” jest dla tu. Dla il: il est."]], "Łysy się „jest”: il est chauve.", "g:est"],
  ["Elle n'a pas ___ lunettes.", ["de"], [["des","Po ne… pas zamiast des jest de: elle n'a pas de lunettes."],["les","Po ne… pas przy rzeczach jest de: elle n'a pas de lunettes."],["d'","„D'” piszemy tylko przed samogłoską. Lunettes zaczyna się od spółgłoski: pas de lunettes."]], "Po ne… pas zamiast un, une, des jest de.", "g:de"],
  ["Il n'a pas ___ chapeau.", ["de"], [["un","Po ne… pas zamiast un jest de: il n'a pas de chapeau."],["le","Po ne… pas przy rzeczach jest de: il n'a pas de chapeau."]], "Po ne… pas zamiast un, une, des jest de.", "g:de"],
  ["Je n'ai pas ___ boucles d'oreilles.", ["de"], [["des","Po ne… pas zamiast des jest de: je n'ai pas de boucles d'oreilles."]], "Po ne… pas zamiast un, une, des jest de.", "g:de"],
  ["Non, elle n'a pas ___ cheveux roux.", ["les"], [["de","Przy włosach i oczach w przeczeniu zostaje les: elle n'a pas les cheveux roux. „De” jest przy rzeczach: pas de chapeau."],["des","Przy włosach zostaje les: elle n'a pas les cheveux roux."]], "Przy włosach i oczach les zostaje także w przeczeniu.", "g:pasles"],
  ["Elle a ___ chapeau.", ["un"], [["une","Chapeau jest rodzaju męskiego: un chapeau."],["des","Kapelusz jest jeden: un chapeau."]], "Chapeau jest rodzaju męskiego: un chapeau.", "g:un"],
  ["Il a ___ moustache.", ["une"], [["un","Moustache jest rodzaju żeńskiego: une moustache."],["des","Po francusku wąsy to jedna moustache: une moustache."]], "Moustache jest rodzaju żeńskiego: une moustache.", "g:une"],
  ["J'ai ___ lunettes.", ["des"], [["un","Lunettes to liczba mnoga: des lunettes."],["une","Lunettes to liczba mnoga: des lunettes."]], "Lunettes to liczba mnoga: des lunettes.", "g:des"],
];
GAPS.forEach(([q, a, m, good, sk], i) => descItems.push(cleanMistakes({
  id: `d0:${i}`, q, hint: "Wpisz brakujące słowo.", a, m, good, rule: good, sk, sl: `${q.replace("___", "…")} → ${a[0]}`, wt: 2,
})));

// ---------- rodzina ----------
const FAM = [
  W("père","le","tata (ojciec)"), W("mère","la","mama (matka)"), W("parents","les","rodzice"),
  W("frère","le","brat"), W("sœur","la","siostra"), W("enfants","les","dzieci"),
  W("grand-père","le","dziadek"), W("grand-mère","la","babcia"),
  W("grands-parents","les","dziadkowie", { good: "„Dziadkowie” to les grands-parents. W liczbie mnogiej oba słowa mają -s." }),
  W("petit frère","le","młodszy brat", { good: "Petit = mały, młodszy. Stoi przed słowem: le petit frère." }),
  W("grand frère","le","starszy brat", { good: "Grand = duży, starszy. Stoi przed słowem: le grand frère." }),
  W("petite sœur","la","młodsza siostra", { good: "Sœur jest rodzaju żeńskiego, więc petite (z -e): la petite sœur." }),
  W("grande sœur","la","starsza siostra", { good: "Sœur jest rodzaju żeńskiego, więc grande (z -e): la grande sœur." }),
  W("femme","la","kobieta"), W("fille","la","dziewczynka"),
];
const famItems = hyphen(vocab(FAM, { prefix: "vm", articles: ARTICLES, hint: "Napisz po francusku, razem z rodzajnikiem (le, la, les)." }));
const famExtra = {
  "vm:grands-parents": [["les grand-parents", "W liczbie mnogiej oba słowa mają -s: les grands-parents."], ["les grands parents", "Piszemy z łącznikiem (-): les grands-parents."]],
  "vm:petite sœur": [["la petit sœur", "Sœur jest rodzaju żeńskiego, więc petite: la petite sœur."], ["la sœur petite", "Petite stoi przed słowem: la petite sœur."]],
  "vm:grande sœur": [["la grand sœur", "Sœur jest rodzaju żeńskiego, więc grande: la grande sœur."], ["la sœur grande", "Grande stoi przed słowem: la grande sœur."]],
  "vm:petit frère": [["le petite frère", "Frère jest rodzaju męskiego, więc petit (bez -e): le petit frère."], ["le frère petit", "Petit stoi przed słowem: le petit frère."]],
  "vm:grand frère": [["le grande frère", "Frère jest rodzaju męskiego, więc grand (bez -e): le grand frère."], ["le frère grand", "Grand stoi przed słowem: le grand frère."]],
};
famItems.forEach(it => { if (famExtra[it.id]) { it.m.unshift(...famExtra[it.id]); cleanMistakes(it); } });
// zagadki rodzinne (Jeu d'évasion)
const RID = [
  ["La grand-mère est la ___ de ma mère.", ["mère"], [["père","Père to tata. Babcia jest mamą mojej mamy: la mère de ma mère."],["sœur","Sœur to siostra. Babcia jest mamą mojej mamy."]], "Babcia (la grand-mère) to mama (la mère) mojej mamy."],
  ["La mère de ma mère, c'est ma ___.", ["grand-mère"], [["grand mère","Piszemy z łącznikiem (-): grand-mère."],["mère","Mama mojej mamy to babcia: ma grand-mère."],["grand-père","Grand-père to dziadek. Mama mojej mamy to babcia: grand-mère."]], "Mama mojej mamy to moja babcia: ma grand-mère."],
  ["Le père de mon père, c'est mon ___.", ["grand-père"], [["grand père","Piszemy z łącznikiem (-): grand-père."],["père","Tata mojego taty to dziadek: mon grand-père."],["grand-mère","Grand-mère to babcia. Tata mojego taty to dziadek: grand-père."]], "Tata mojego taty to mój dziadek: mon grand-père."],
  ["Mon frère a une sœur. Ma sœur a deux frères. Nous sommes combien d'enfants ?", ["3", "trois"], [["2","Policz jeszcze raz: ja, mój brat i moja siostra."],["deux","Policz jeszcze raz: ja, mój brat i moja siostra."],["4","Siostra ma dwóch braci: to ja i mój brat. Razem z nią jest nas troje."],["quatre","Siostra ma dwóch braci: to ja i mój brat. Razem z nią jest nas troje."]], "Dwóch braci siostry to ja i mój brat. Z siostrą jest nas troje: trois."],
];
RID.forEach(([q, a, m, good], i) => famItems.push(cleanMistakes({
  id: `vm:r${i}`, q, hint: i === 3 ? "Wpisz liczbę (cyfrą albo po francusku)." : "Wpisz brakujące słowo (bez rodzajnika).",
  a, m, good, rule: good, sk: `vm:r${i}`, sl: `zagadka: ${a[a.length - 1]}`, wt: 0.5,
})));

// ---------- mon, ma, ton, ta, son, sa ----------
const POSS = { je: ["mon","ma"], tu: ["ton","ta"], il: ["son","sa"], elle: ["son","sa"] };
const POSS_PL = { je: "mój / moja", tu: "twój / twoja", il: "jego / jej", elle: "jego / jej" };
const PN = [["père","m"],["mère","f"],["frère","m"],["sœur","f"],["grand-père","m"],["grand-mère","f"],["petit frère","m"],["petite sœur","f"],["chat","m"],["chien","m"],["lapin","m"],["souris","f"],["tortue","f"]];
const ANIMALS = new Set(["chat","chien","lapin","souris","tortue"]);
const SUBJ = { je: ["J'habite avec","Je joue avec"], tu: ["Tu habites avec","Tu joues avec"], il: ["Il habite avec","Il joue avec"], elle: ["Elle habite avec","Elle joue avec"] };
const possItems = [];
for (const p of ["je","tu","il","elle"]) for (const [n, g] of PN) {
  const c = POSS[p][g === "m" ? 0 : 1], gen = g === "m" ? "męskiego (le)" : "żeńskiego (la)", start = SUBJ[p][ANIMALS.has(n) ? 1 : 0];
  const why = `„${n}” jest rodzaju ${gen}, więc ${c} ${n}.`;
  const m = [];
  for (const [q, pair] of Object.entries(POSS)) for (const x of pair) {
    if (x === c) continue;
    if (POSS[q].join() === POSS[p].join()) m.push([x, (p === "il" || p === "elle")
      ? `Uwaga! Son / sa wybieramy według rzeczownika, a nie według tego, czy to on, czy ona. ${why}` : why]);
    else m.push([x, `„${x}” znaczy „${POSS_PL[q === "elle" ? "il" : q]}…”. Dla „${p}” mówimy ${POSS[p].join(" / ")}: ${c} ${n}.`]);
  }
  m.push([g === "m" ? "le" : "la", `Tu potrzebne jest słowo „${POSS_PL[p]}”: ${c} ${n}.`], [g === "m" ? "un" : "une", `Tu potrzebne jest słowo „${POSS_PL[p]}”: ${c} ${n}.`]);
  possItems.push(cleanMistakes({
    id: `po:${p}:${n}`, q: `${start} ___ ${n}.`, hint: "Wpisz mon, ma, ton, ta, son albo sa.", a: [c], m,
    good: `${p === "je" ? "Je → mon / ma" : p === "tu" ? "Tu → ton / ta" : "Il, elle → son / sa"}. ${why}`, rule: why,
    sk: `po:${p}:${g}`, sl: `${p} + rodzaj ${g === "m" ? "męski" : "żeński"} → ${c}`,
  }));
}

// ---------- odmiana: habiter, avoir ----------
const PERS = [["je",0],["tu",1],["il",2],["elle",2],["on",2],["nous",3],["vous",4],["ils",5],["elles",5]];
const PLAB = ["je","tu","il / elle / on","nous","vous","ils / elles"];
const VERBS = {
  habiter: { pl: "mieszkać", forms: ["habite","habites","habite","habitons","habitez","habitent"], obj: "avec un chat",
    traps: { 3: [["habitont","Nous habitons – końcówka -ons."]], 5: [["habitents","Ils habitent – końcówka -ent, bez s na końcu."]] } },
  avoir: { pl: "mieć", forms: ["ai","as","a","avons","avez","ont"], obj: "un chien",
    traps: { 0: [["suis","„Je suis” znaczy „jestem”. Mam = j'ai."],["est","„Est” znaczy „jest”. Mam = j'ai."]],
             1: [["es","„Tu es” znaczy „jesteś”. Masz = tu as."]],
             2: [["est","„Est” znaczy „jest”. Ma = a: il a."],["à","Czasownik „ma” piszemy bez akcentu: a. „À” z akcentem znaczy „do, w”."]],
             3: [["sommes","„Nous sommes” znaczy „jesteśmy”. Mamy = nous avons."],["ons","„Ons” to tylko końcówka. Mamy = nous avons."]], 4: [["êtes","„Vous êtes” znaczy „jesteście”. Macie = vous avez."]], 5: [["sont","„Sont” znaczy „są”. Mają = ont: ils ont."],["onts","Ils ont – bez s na końcu."],["a","„A” jest dla il / elle (jeden). Dla ils / elles: ont."]] } },
};
const subject = (p, form) => p === "je" && isVowel(form) ? "J'" : cap(p) + " ";
const conjItems = conj(VERBS, PERS, PLAB, { subject });

// ---------- il est… / elle est… ----------
const ADJ = [["grand","grande","wysoki","wysoka"],["petit","petite","niski","niska"],["beau","belle","ładny","ładna"],["laid","laide","brzydki","brzydka"],["jeune","jeune","młody","młoda"],["vieux","vieille","stary","stara"]];
const OPP = { grand: "petit", petit: "grand", beau: "laid", laid: "beau", jeune: "vieux", vieux: "jeune" };
const AJ = Object.fromEntries(ADJ.map(x => [x[0], x]));
const FTRAP = { grande: [["grand","Dla elle dodajemy -e: grande."]], petite: [["petit","Dla elle dodajemy -e: petite."],["petitte","Petite ma jedno t: petite."]],
  belle: [["beau","Beau dla elle zmienia się całkiem: belle."],["beaue","Beau dla elle zmienia się całkiem: belle."],["bele","Belle ma dwa l: belle."]],
  laide: [["laid","Dla elle dodajemy -e: laide."]], jeune: [["jeunee","Jeune już kończy się na -e, więc się nie zmienia: jeune."],["jeunne","Jeune ma jedno n: jeune."]],
  vieille: [["vieux","Vieux dla elle zmienia się całkiem: vieille."],["vielle","Vieille ma dwa i: v-i-e-i-l-l-e."],["vieile","Vieille ma dwa l: vieille."],["vieuxe","Vieux dla elle zmienia się całkiem: vieille."]] };
const MTRAP = { grand: [["grande","Dla il bez -e: grand."]], petit: [["petite","Dla il bez -e: petit."]], beau: [["belle","Belle jest dla elle. Dla il: beau."],["bo","Beau piszemy: b-e-a-u."]],
  laid: [["laide","Dla il bez -e: laid."]], jeune: [["jeun","Jeune zawsze kończy się na -e: il est jeune."]], vieux: [["vieille","Vieille jest dla elle. Dla il: vieux."],["vieu","Vieux kończy się na x."]] };
const adjWhy = (w, g) => { const x = ADJ.find(a => a[0] === w || a[1] === w); return `„${w}” znaczy „${g === "f" ? x[3] : x[2]}”.`; };
const adjItems = [];
const adjM = (c, g) => cleanMistakes({ m: [...((g === "f" ? FTRAP : MTRAP)[c] || []),
  ...ADJ.flatMap(x => [g === "f" ? x[1] : x[0]]).filter(w => w !== c).map(w => [w, adjWhy(w, g)])], a: [c] }).m;
for (const [mm, ff, plm, plf] of ADJ) {
  adjItems.push(cleanMistakes({ id: `a1:${mm}`, q: `Il est ${mm}. Elle est ___.`, hint: "Wpisz ten przymiotnik w formie dla „elle” (ona).", a: [ff], m: adjM(ff, "f"),
    good: mm === "jeune" ? "Jeune już kończy się na -e, więc się nie zmienia: elle est jeune." : `Il est ${mm} → elle est ${ff}.`, rule: `Il est ${mm} → elle est ${ff}.`, sk: `adj:${ff}:f`, sl: `elle est ${ff} (${plf})` }));
  adjItems.push(cleanMistakes({ id: `a2:${mm}`, q: `Elle est ${ff}. Il est ___.`, hint: "Wpisz ten przymiotnik w formie dla „il” (on).", a: [mm], m: adjM(mm, "m"),
    good: `Elle est ${ff} → il est ${mm}.`, rule: `Elle est ${ff} → il est ${mm}.`, sk: `adj:${mm}:m`, sl: `il est ${mm} (${plm})` }));
  const o = AJ[OPP[mm]];
  adjItems.push(cleanMistakes({ id: `a3:${mm}`, q: `Il n'est pas ${mm}, il est ___ !`, hint: "Wpisz przeciwieństwo (forma dla „il”).", a: [o[0]], m: [[mm, "Wpisz przeciwieństwo, a nie to samo słowo."], ...adjM(o[0], "m")],
    good: `Przeciwieństwo ${mm} (${plm}) to ${o[0]} (${o[2]}).`, rule: `Przeciwieństwo ${mm} to ${o[0]}.`, sk: `adj:${o[0]}:m`, sl: `il est ${o[0]} (${o[2]})` }));
  adjItems.push(cleanMistakes({ id: `a4:${mm}`, q: `Elle n'est pas ${ff}, elle est ___ !`, hint: "Wpisz przeciwieństwo (forma dla „elle”).", a: [o[1]], m: [[ff, "Wpisz przeciwieństwo, a nie to samo słowo."], ...adjM(o[1], "f")],
    good: `Przeciwieństwo ${ff} (${plf}) to ${o[1]} (${o[3]}).`, rule: `Przeciwieństwo ${ff} to ${o[1]}.`, sk: `adj:${o[1]}:f`, sl: `elle est ${o[1]} (${o[3]})` }));
  for (const [g, pl, fr, P] of [["m", plm, mm, "Il"], ["f", plf, ff, "Elle"]]) {
    const good = `${P} est ${fr}.`, other = g === "m" ? ff : mm;
    adjItems.push(cleanMistakes({ id: `a5:${g}:${mm}`, q: `„${g === "m" ? "On" : "Ona"} jest ${pl}.”`, hint: "Napisz to zdanie po francusku.", a: [good],
      m: [...(other !== fr ? [[`${P} est ${other}`, g === "f" ? `Dla elle forma żeńska: ${good}` : `Dla il forma męska: ${good}`]] : []), [`${P} a ${fr}`, `„Jest” to est: ${good}`]],
      c: [{ re: " est ", not: true, why: `„Jest” to est: ${good}` }], good: `${P} est ${fr} – ${g === "m" ? "on" : "ona"} jest ${pl}.`, rule: `Poprawnie: ${good}`,
      sk: `adj:${fr}:${g}`, sl: `${g === "m" ? "il" : "elle"} est ${fr} (${pl})`, wt: 0.5 }));
  }
}

// ---------- zwierzęta ----------
const AN = (w, art, pl, def, extra = {}) => W(w, art, pl, { A: UN, alt: [def], ...extra });
const ANIM = [
  AN("chien","un","pies","le chien"), AN("chat","un","kot","le chat"), AN("lapin","un","królik","le lapin"),
  AN("poisson","un","ryba","le poisson", { good: "„Ryba” to un poisson. Uwaga: po polsku ryba jest rodzaju żeńskiego, a po francusku męskiego." }),
  AN("serpent","un","wąż","le serpent"), AN("oiseau","un","ptak","l'oiseau"),
  AN("grenouille","une","żaba","la grenouille"),
  AN("tortue","une","żółw","la tortue", { good: "„Żółw” to une tortue. Uwaga: po polsku żółw jest rodzaju męskiego, a po francusku żeńskiego." }),
  AN("souris","une","mysz","la souris"),
  AN("animal","un","zwierzę","l'animal"),
  AN("animaux","des","zwierzęta","les animaux", { good: "„Zwierzęta” to des animaux. Liczba mnoga: un animal → des animaux." }),
];
const animItems = vocab(ANIM, { prefix: "va", articles: { un: UN.un, une: UN.une, des: UN.des }, hint: "Napisz po francusku, razem z rodzajnikiem (un, une albo des)." });
animItems.forEach(it => {
  const x = ANIM.find(y => `va:${y.w}` === it.id);
  if (x.art === "un" && !/^l'/.test(x.alt[0])) it.m.unshift([`la ${x.w}`, `„${x.w}” jest rodzaju męskiego: ${x.a} (${x.alt[0]}).`]);
  if (x.art === "une") it.m.unshift([`le ${x.w}`, `„${x.w}” jest rodzaju żeńskiego: ${x.a} (${x.alt[0]}).`]);
  if (x.w === "animaux") it.m.unshift(["des animals", "Liczba mnoga od animal to animaux: des animaux."]);
  cleanMistakes(it);
});

// ---------- co robią zwierzęta ----------
const VPL = { marche: "chodzi", court: "biega", saute: "skacze", vole: "lata", rampe: "pełza", nage: "pływa" };
const VJE = { marche: ["marche","chodzę"], court: ["cours","biegam"], saute: ["saute","skaczę"], vole: ["vole","latam"], rampe: ["rampe","pełzam"], nage: ["nage","pływam"] };
const DO = { serpent: ["rampe"], lapin: ["saute","court"], souris: ["court"], poisson: ["nage"], oiseau: ["vole"], chat: ["court","marche","saute"], grenouille: ["saute","nage"], chien: ["court","marche","nage"], tortue: ["marche","nage"] };
const ANAME = Object.fromEntries(ANIM.map(x => [x.w, x]));
const mouvItems = [];
for (const [an, does] of Object.entries(DO)) {
  const x = ANAME[an], def = x.alt[0], pl = x.pl;
  mouvItems.push(cleanMistakes({
    id: `mv:${an}`, q: `${cap(def)} ___.`, hint: "Co robi to zwierzę? Wpisz jeden czasownik (marche, court, saute, vole, rampe albo nage).",
    a: does, strip: "^(il |elle )",
    m: Object.keys(VPL).filter(v => !does.includes(v)).map(v => [v, `„${v}” znaczy „${VPL[v]}”. ${cap(pl)} tego nie robi – ${pl} ${does.map(d => VPL[d]).join(", ")}.`]),
    good: `${cap(pl)} ${does.map(d => `${VPL[d]} (${d})`).join(", ")}.`, rule: `${cap(def)} ${does.join(", ")}.`,
    sk: `mv:${an}`, sl: `${def} → ${does.join(", ")}`,
  }));
}
for (const [v, pl] of Object.entries(VPL)) {
  for (const [P, S] of [["On","Il"],["Ona","Elle"]]) mouvItems.push(cleanMistakes({
    id: `mv1:${S}:${v}`, q: `„${P} ${pl}.”`, hint: "Napisz to zdanie po francusku.", a: [`${S} ${v}.`],
    m: Object.keys(VPL).filter(o => o !== v).map(o => [`${S} ${o}`, `„${o}” znaczy „${VPL[o]}”. „${cap(pl)}” to ${v}.`]),
    good: `„${cap(pl)}” to ${v}: ${S} ${v}.`, rule: `Poprawnie: ${S} ${v}.`, sk: `mv1:${v}`, sl: `${pl} → ${v}`, wt: 0.5,
  }));
  const [je, pl1] = VJE[v], no = `Je ne ${je} pas.`;
  mouvItems.push(cleanMistakes({
    id: `mv2:${v}`, q: `„Nie ${pl1}.”`, hint: "Napisz to zdanie po francusku (z ne… pas).", a: [no],
    m: [...(je !== v ? [[`Je ne ${v} pas`, `Dla je: je cours (z -s). Il court (z -t).`]] : []), [`Je ${je} pas`, `${noNe} ${no}`], [`Je ne pas ${je}`, `„Ne” i „pas” otaczają czasownik: je ne ${je} pas.`], [`Je ne ${je}`, `${noPas} ${no}`]],
    c: [{ re: " ne ", not: true, why: `${noNe} ${no}` }, { re: " pas ", not: true, why: `${noPas} ${no}` }],
    good: `Ne i pas otaczają czasownik: ${no}`, rule: `Poprawnie: ${no}`, sk: `mv2:${v === "court" ? "cours" : "ne"}`, sl: v === "court" ? "je ne cours pas" : "je ne … pas", wt: 0.6,
  }));
  const ans = `Non, il ne ${v} pas.`;
  mouvItems.push(cleanMistakes({
    id: `mv3:${v}`, q: `Il ${v} ?`, hint: `Odpowiedz, że nie (${VPL[v].replace(/^/, "nie ")}).`, a: [ans, `Il ne ${v} pas.`],
    m: [[`Non, il ${v} pas`, `${noNe} ${ans}`], [`Non, il ne pas ${v}`, `„Ne” i „pas” otaczają czasownik: il ne ${v} pas.`], [`Non, il ne ${v}`, `${noPas} ${ans}`]],
    c: [{ re: " ne ", not: true, why: `${noNe} ${ans}` }, { re: " pas ", not: true, why: `${noPas} ${ans}` }],
    good: `Przeczenie: ne… pas wokół czasownika: ${ans}`, rule: `Poprawnie: ${ans}`, sk: "mv3", sl: "Il … ? → Non, il ne … pas.", wt: 0.4,
  }));
}
// zagadki
const ZAG = [
  ["Je ne marche pas. Je ne saute pas. Je ne vole pas. Je ne cours pas. Je ne rampe pas. Je suis le ___.", "poisson"],
  ["Je ne vole pas. Je ne saute pas. Je ne nage pas. Je ne cours pas. Je ne rampe pas. Je suis la ___.", "tortue"],
  ["Je ne marche pas. Je ne saute pas. Je ne vole pas. Je ne cours pas. Je rampe. Je suis le ___.", "serpent"],
  ["Je ne rampe pas. Je ne nage pas. Je vole. Je suis l'___.", "oiseau"],
  ["Je ne vole pas. Je ne rampe pas. Je saute et je nage. Je suis la ___.", "grenouille"],
];
ZAG.forEach(([q, a], i) => {
  const x = ANAME[a];
  mouvItems.push(cleanMistakes({
    id: `mvz:${a}`, q, hint: "Jakie to zwierzę? Wpisz jego nazwę po francusku.", a: [a], strip: "^(le |la |l')",
    m: Object.keys(DO).filter(o => o !== a).map(o => [o, `${cap(ANAME[o].pl)} ${DO[o].map(d => VPL[d]).join(", ")}. Przeczytaj jeszcze raz, czego to zwierzę nie robi.`]),
    good: `To ${x.pl}: ${x.alt[0]} (${DO[a].map(d => VPL[d]).join(", ")}).`, rule: `To ${x.pl}: ${x.alt[0]}.`, sk: `mvz:${a}`, sl: `zagadka → ${a}`, wt: 0.8,
  }));
});

// ---------- opieka nad zwierzętami ----------
const SOINS = [
  { pl: "On wyprowadza na spacer swojego psa.", a: "Il promène son chien.", good: "Promener = wyprowadzać na spacer. Chien jest rodzaju męskiego: son chien.",
    m: [["Il promène sa chien.", "Chien jest rodzaju męskiego: son chien."], ["Il caresse son chien.", "„Caresse” znaczy „głaszcze”. Wyprowadza na spacer = promène."]] },
  { pl: "Ona głaszcze swojego królika.", a: "Elle caresse son lapin.", good: "Caresser = głaskać. Lapin jest rodzaju męskiego, więc son lapin – nawet gdy mówimy o niej.",
    m: [["Elle caresse sa lapin.", "Son / sa zależy od rzeczownika: lapin jest rodzaju męskiego, więc son lapin."], ["Elle promène son lapin.", "„Promène” znaczy „wyprowadza na spacer”. Głaszcze = caresse."]] },
  { pl: "On buduje labirynt dla swojej myszy.", a: "Il construit un labyrinthe pour sa souris.", good: "Construire = budować. Souris jest rodzaju żeńskiego: sa souris.",
    m: [["Il construit un labyrinthe pour son souris.", "Souris jest rodzaju żeńskiego: sa souris."], ["Il construit une labyrinthe pour sa souris.", "Labyrinthe jest rodzaju męskiego: un labyrinthe."]] },
  { pl: "Ona mówi do swojego ptaka.", a: "Elle parle à son oiseau.", good: "Parler à = mówić do. Oiseau jest rodzaju męskiego: son oiseau.",
    m: [["Elle parle à sa oiseau.", "Oiseau jest rodzaju męskiego: son oiseau."], ["Elle parle son oiseau.", "Mówić do kogoś = parler à: elle parle à son oiseau."]] },
  { pl: "On bawi się ze swoim kotem.", a: "Il joue avec son chat.", good: "Jouer avec = bawić się z. Chat jest rodzaju męskiego: son chat.",
    m: [["Il joue avec sa chat.", "Chat jest rodzaju męskiego: son chat."], ["Il joue son chat.", "Bawić się z kimś = jouer avec: il joue avec son chat."]] },
  { pl: "Oni nie mają zwierząt.", a: "Ils n'ont pas d'animaux.", good: "Ils ont = oni mają. Po ne… pas jest de, a przed samogłoską d': pas d'animaux.",
    m: [["Ils n'ont pas des animaux.", "Po ne… pas zamiast des jest de, przed samogłoską d': pas d'animaux."], ["Ils n'ont pas de animaux.", "Przed samogłoską de skraca się do d': pas d'animaux."], ["Ils ont pas d'animaux.", `${noNe} Ils n'ont pas d'animaux.`], ["Ils ne ont pas d'animaux.", "Przed samogłoską ne skraca się do n': ils n'ont pas."]] },
];

// ---------- pięć zmysłów ----------
const SITU = [
  ["Tu caresses le chat. Il est doux ou il pique ?", "Il est doux.", ["doux"], [["Il pique.", "„Il pique” znaczy „kłuje” (jak jeż). Kot jest miękki: il est doux."]], "Doux = miękki. Kot jest miękki: il est doux."],
  ["Tu sens la poubelle. Ça sent bon ou ça sent mauvais ?", "Ça sent mauvais.", [], [["Ça sent bon.", "„Ça sent bon” znaczy „ładnie pachnie”. Kosz na śmieci śmierdzi: ça sent mauvais."]], "Kosz na śmieci (la poubelle) brzydko pachnie: ça sent mauvais."],
  ["Tu vois un monstre. Il est beau ou il est laid ?", "Il est laid.", [], [["Il est beau.", "„Il est beau” znaczy „jest ładny”. Potwór jest brzydki: il est laid."]], "Potwór (un monstre) jest brzydki: il est laid."],
  ["Tu goûtes une glace. C'est bon ou c'est mauvais ?", "C'est bon.", [], [["C'est mauvais.", "„C'est mauvais” znaczy „to niedobre”. Lody są dobre: c'est bon."]], "Lody (une glace) są dobre: c'est bon."],
  ["Il ne voit pas bien. Il est malentendant ou malvoyant ?", "Il est malvoyant.", ["malvoyant"], [["Il est malentendant.", "Malentendant = niedosłyszący (entendre = słyszeć). Kto nie widzi dobrze, jest malvoyant (voir = widzieć)."], ["malentendant", "Malentendant = niedosłyszący. Kto nie widzi dobrze, jest malvoyant."]], "Voir = widzieć, więc malvoyant = niedowidzący."],
  ["Il n'entend pas bien. Il est malentendant ou malvoyant ?", "Il est malentendant.", ["malentendant"], [["Il est malvoyant.", "Malvoyant = niedowidzący (voir = widzieć). Kto nie słyszy dobrze, jest malentendant (entendre = słyszeć)."], ["malvoyant", "Malvoyant = niedowidzący. Kto nie słyszy dobrze, jest malentendant."]], "Entendre = słyszeć, więc malentendant = niedosłyszący."],
];
const SENS = [
  { pl: "miękki (np. kot)", a: "doux", alt: ["il est doux"], m: [["il pique", "„Il pique” znaczy „kłuje”."]] },
  { pl: "kłuje (np. jeż)", a: "il pique", alt: ["pique"], m: [["doux", "„Doux” znaczy „miękki”."]] },
  { pl: "ładnie pachnie", a: "ça sent bon", m: [["ça sent mauvais", "„Ça sent mauvais” znaczy „brzydko pachnie”."], ["c'est bon", "„C'est bon” znaczy „to dobre (smaczne)”. Pachnie = ça sent."]] },
  { pl: "brzydko pachnie", a: "ça sent mauvais", m: [["ça sent bon", "„Ça sent bon” znaczy „ładnie pachnie”."], ["c'est mauvais", "„C'est mauvais” znaczy „to niedobre”. Pachnie = ça sent."]] },
  { pl: "to jest ładne (np. muzyka)", a: "c'est joli", m: [["c'est nul", "„C'est nul” znaczy „to beznadziejne”."], ["c'est bon", "„C'est bon” znaczy „to dobre (smaczne)”."]] },
  { pl: "to jest beznadziejne", a: "c'est nul", m: [["c'est joli", "„C'est joli” znaczy „to ładne”."], ["c'est mauvais", "„C'est mauvais” znaczy „to niedobre” (o smaku)."]] },
  { pl: "to jest dobre (smaczne)", a: "c'est bon", m: [["c'est mauvais", "„C'est mauvais” znaczy „to niedobre”."], ["ça sent bon", "„Ça sent bon” znaczy „ładnie pachnie”."]] },
  { pl: "to jest niedobre", a: "c'est mauvais", m: [["c'est bon", "„C'est bon” znaczy „to dobre”."], ["ça sent mauvais", "„Ça sent mauvais” znaczy „brzydko pachnie”."]] },
  { pl: "niedowidzący", a: "malvoyant", m: [["malentendant", "Malentendant = niedosłyszący (entendre = słyszeć). Niedowidzący = malvoyant (voir = widzieć)."]] },
  { pl: "niedosłyszący", a: "malentendant", m: [["malvoyant", "Malvoyant = niedowidzący (voir = widzieć). Niedosłyszący = malentendant (entendre = słyszeć)."]] },
  { pl: "głaszczesz", a: "tu caresses", m: [["tu sens", "„Tu sens” znaczy „wąchasz”."]] },
  { pl: "wąchasz", a: "tu sens", m: [["tu goûtes", "„Tu goûtes” znaczy „próbujesz (smakujesz)”."]] },
  { pl: "słuchasz", a: "tu écoutes", m: [["tu vois", "„Tu vois” znaczy „widzisz”."]] },
  { pl: "widzisz", a: "tu vois", m: [["tu écoutes", "„Tu écoutes” znaczy „słuchasz”."]] },
  { pl: "próbujesz (smakujesz)", a: "tu goûtes", m: [["tu sens", "„Tu sens” znaczy „wąchasz”."]] },
  { pl: "On nie widzi dobrze.", a: "Il ne voit pas bien.", m: [["Il n'entend pas bien.", "„Il n'entend pas bien” znaczy „nie słyszy dobrze”."], ["Il voit pas bien.", noNe]] },
  { pl: "On nie słyszy dobrze.", a: "Il n'entend pas bien.", m: [["Il ne voit pas bien.", "„Il ne voit pas bien” znaczy „nie widzi dobrze”."], ["Il ne entend pas bien.", "Przed samogłoską ne skraca się do n': il n'entend pas."]] },
  { pl: "kosz na śmieci", a: "la poubelle", m: [["le poubelle", "Poubelle jest rodzaju żeńskiego: la poubelle."], ["poubelle", "Dobrze, ale dopisz rodzajnik: la poubelle."]] },
  { pl: "lody", a: "une glace", alt: ["la glace"], m: [["un glace", "Glace jest rodzaju żeńskiego: une glace."], ["glace", "Dobrze, ale dopisz rodzajnik: une glace."]] },
  { pl: "potwór", a: "un monstre", alt: ["le monstre"], m: [["une monstre", "Monstre jest rodzaju męskiego: un monstre."], ["monstre", "Dobrze, ale dopisz rodzajnik: un monstre."]] },
];
const sensItems = [
  ...SITU.map(([q, a, alt, m, good], i) => cleanMistakes({ id: `se:${i}`, q, hint: "Odpowiedz po francusku: wybierz jedną z dwóch możliwości.", a: [a, ...alt], m, good, rule: `Poprawnie: ${a} ${good}`, sk: `se:${i}`, sl: `${q.split(".")[0]} → ${a}` })),
  ...SENS.map(x => cleanMistakes({ id: `sv:${x.a}`, q: `„${x.pl}”`, hint: "Napisz po francusku.", a: [x.a, ...(x.alt || [])], m: x.m, good: `„${x.pl}” to ${x.a}.`, rule: `„${x.pl}” to ${x.a}.`, sk: `sv:${x.a}`, sl: `${x.pl} → ${x.a}` })),
];

// ---------- zwroty ----------
const PHR = [
  { pl: "Jak wyglądasz?", a: "Tu es comment ?", good: "Tu es comment ? – dosłownie „jaki jesteś?”.", m: [["Tu as comment ?", "Tu używamy être: tu es comment ?"], ["Tu habites avec qui ?", "„Tu habites avec qui ?” znaczy „z kim mieszkasz?”."]] },
  { pl: "Z kim mieszkasz?", a: "Tu habites avec qui ?", good: "Habiter = mieszkać, avec qui = z kim.", m: [["Tu habites qui ?", "Brakuje avec (z): tu habites avec qui ?"], ["Tu es comment ?", "„Tu es comment ?” znaczy „jak wyglądasz?”."]] },
  { pl: "Mieszkam z mamą i tatą.", a: "J'habite avec ma mère et mon père.", alt: ["J'habite avec mon père et ma mère."], good: "Ma mère (la mère – żeńskie), mon père (le père – męskie).",
    m: [["J'habite avec mon mère et mon père.", "Mère jest rodzaju żeńskiego: ma mère."], ["J'habite avec ma mère et ma père.", "Père jest rodzaju męskiego: mon père."], ["Je habite avec ma mère et mon père.", "Przed h je skraca się do j': j'habite."]] },
  { pl: "Czy masz zwierzęta?", a: "Tu as des animaux ?", good: "Tu as = masz, des animaux = zwierzęta.", m: [["Tu as des animals ?", "Liczba mnoga od animal to animaux."], ["Tu es des animaux ?", "„Tu es” znaczy „jesteś”. Masz = tu as."]] },
  { pl: "Mam psa i kota.", a: "J'ai un chien et un chat.", good: "J'ai = mam. Chien i chat są rodzaju męskiego: un chien, un chat.", m: [["J'ai une chien et une chat.", "Chien i chat są rodzaju męskiego: un chien, un chat."], ["Je ai un chien et un chat.", "Przed samogłoską je skraca się do j': j'ai."]] },
  { pl: "Mam zwierzę, to ptak.", a: "J'ai un animal, c'est un oiseau.", good: "C'est = to jest. Oiseau jest rodzaju męskiego: un oiseau.", m: [["J'ai un animal, c'est une oiseau.", "Oiseau jest rodzaju męskiego: un oiseau."], ["J'ai un animal, il est un oiseau.", "„To jest” mówimy c'est: c'est un oiseau."]] },
  { pl: "Nie mam zwierząt.", a: "Je n'ai pas d'animaux.", good: "Po ne… pas jest de, a przed samogłoską d': pas d'animaux.",
    m: [["Je n'ai pas des animaux.", "Po ne… pas zamiast des jest de, przed samogłoską d': pas d'animaux."], ["Je n'ai pas de animaux.", "Przed samogłoską de skraca się do d': pas d'animaux."], ["Je ne ai pas d'animaux.", "Przed samogłoską ne skraca się do n': je n'ai pas."], ["J'ai pas d'animaux.", `${noNe} Je n'ai pas d'animaux.`]] },
  { pl: "Mam alergię na sierść i pióra.", a: "Je suis allergique aux poils et aux plumes.", good: "Je suis allergique = jestem uczulony. À + les = aux: aux poils, aux plumes.",
    m: [["J'ai allergique aux poils et aux plumes.", "Tu używamy être: je suis allergique."], ["Je suis allergique à les poils et à les plumes.", "à + les łączy się w aux: aux poils, aux plumes."], ["Je suis allergique des poils et des plumes.", "Po allergique stoi à, a à + les = aux: aux poils."]] },
  { pl: "Moja mama boi się zwierząt.", a: "Ma mère a peur des animaux.", good: "Strach się „ma”: avoir peur (dosłownie „mieć strach”). Boi się czegoś = a peur des…",
    m: [["Ma mère est peur des animaux.", "Strach się „ma”: elle a peur (dosłownie „ma strach”)."], ["Mon mère a peur des animaux.", "Mère jest rodzaju żeńskiego: ma mère."], ["Ma mère a peur les animaux.", "Boi się czegoś = a peur des…: a peur des animaux."]] },
  { pl: "Kto to jest?", a: "Qui est-ce ?", good: "Qui = kto, est-ce = czy to jest.", m: [["Qu'est-ce que c'est ?", "„Qu'est-ce que c'est ?” znaczy „co to jest?”. Kto to jest = qui est-ce ?"], ["Qui est ce ?", "Piszemy z łącznikiem: est-ce."]] },
  { pl: "Czy to dziewczynka?", a: "C'est une fille ?", good: "C'est = to jest, une fille = dziewczynka.", m: [["C'est un fille ?", "Fille jest rodzaju żeńskiego: une fille."], ["C'est une femme ?", "„Une femme” to kobieta. Dziewczynka = une fille."]] },
  { pl: "To nie jest kobieta.", a: "Ce n'est pas une femme.", good: "C'est w przeczeniu: ce n'est pas. Kobieta = une femme.", m: [["C'est pas une femme.", `${noNe} Ce n'est pas une femme.`], ["Ce n'est pas une fille.", "„Une fille” to dziewczynka. Kobieta = une femme."]] },
  { pl: "Czy masz młodszego brata?", a: "Tu as un petit frère ?", good: "Tu as = masz, un petit frère = młodszy brat.", m: [["Tu as un grand frère ?", "„Grand frère” to starszy brat. Młodszy = petit frère."], ["Tu as une petite frère ?", "Frère jest rodzaju męskiego: un petit frère."]] },
  { pl: "Tak, mam młodszego brata.", a: "Oui, j'ai un petit frère.", good: "J'ai = mam, un petit frère = młodszy brat.", m: [["Oui, j'ai un grand frère.", "„Grand frère” to starszy brat. Młodszy = petit frère."]] },
  { pl: "Rysuję oczy.", a: "Je dessine les yeux.", good: "Je dessine = rysuję, les yeux = oczy.", m: [["Je dessine les oreilles.", "„Les oreilles” to uszy. Oczy = les yeux."]] },
  { pl: "Twoja kolej.", a: "À ton tour.", good: "À ton tour – dosłownie „na twoją kolej”.", m: [["À ta tour.", "Tour jest tu rodzaju męskiego: à ton tour."]] },
  { pl: "Wygrana!", a: "C'est gagné !", good: "C'est gagné ! – dosłownie „wygrane!”.", m: [["C'est nul !", "„C'est nul” znaczy „to beznadziejne”."]] },
  { pl: "A ty?", a: "Et toi ?", good: "Et toi ? = a ty?", m: [["Et tu ?", "Po et mówimy toi: et toi ?"]] },
];

// ---------- lekcje ----------
const L_DESC = [
  { t: "Tu es comment ?", p: ["**Tu es comment ?** – Jak wyglądasz?", "Wygląd opisujemy czasownikiem **avoir** (mieć): **j'ai, tu as, il a, elle a**."],
    ex: [["J'ai les cheveux noirs et longs.", "Mam czarne, długie włosy."], ["J'ai les yeux bleus.", "Mam niebieskie oczy."], ["J'ai des lunettes.", "Mam okulary."]] },
  { t: "Włosy i oczy", p: ["Przed **cheveux** i **yeux** stoi **les**: j'ai **les** cheveux courts.", "Kolor i długość stoją **po** słowie: les cheveux **longs** (a nie: les longs cheveux).", "Cheveux i yeux to liczba mnoga, więc przymiotnik ma **-s**: court**s**, noir**s**, bleu**s**."],
    table: [["Włosy (les cheveux)", "Oczy (les yeux)"], ["courts – krótkie", "bleus – niebieskie"], ["longs – długie", "verts – zielone"], ["blonds – blond", "noirs – czarne"], ["châtains – kasztanowe", "marron – brązowe"], ["roux – rude", "gris – szare"], ["noirs – czarne", ""]],
    tip: "Bez dodatkowego -s: **roux** (kończy się na x), **gris** (kończy się na s) i **marron** (nigdy się nie zmienia)." },
  { t: "Akcesoria", ex: [["Il a un chapeau.", "On ma kapelusz."], ["Elle a des lunettes.", "Ona ma okulary."], ["Elle a des boucles d'oreilles.", "Ona ma kolczyki."], ["Il a une moustache.", "On ma wąsy."], ["Il a une barbe.", "On ma brodę."]],
    tip: "Wąsy po francusku to jedna **moustache**: une moustache." },
  { t: "Łysy", p: ["Łysy się **jest**, a nie „ma”: **Il est chauve.** (on jest łysy)"] },
  { t: "Przeczenie", p: ["**ne… pas** otacza czasownik. Przed **a** i **ai** ne skraca się do **n'**: il **n'**a **pas**, je **n'**ai **pas**.", "Po przeczeniu **un, une, des** zamieniają się w **de**.", "Przy włosach i oczach **les** zostaje."],
    table: [["Tak", "Nie"], ["Il a **un** chapeau.", "Il n'a pas **de** chapeau."], ["J'ai **des** lunettes.", "Je n'ai pas **de** lunettes."], ["Elle a **les** cheveux roux.", "Elle n'a pas **les** cheveux roux."]] },
  { t: "Qui est-ce ?", ex: [["Qui est-ce ?", "Kto to jest?"], ["C'est une fille ?", "Czy to dziewczynka?"], ["Oui, c'est une fille.", "Tak, to dziewczynka."], ["Ce n'est pas une femme.", "To nie jest kobieta."], ["C'est gagné !", "Wygrana!"]] },
];
const L_POSS = [
  { t: "Mój, twój, jego, jej", table: [["", "rodzaj męski (le)", "rodzaj żeński (la)"], ["mój, moja", "**mon** père", "**ma** mère"], ["twój, twoja", "**ton** frère", "**ta** sœur"], ["jego, jej", "**son** chien", "**sa** souris"]],
    ex: [["J'habite avec ma mère, mon père, mon grand frère et ma petite sœur.", "Mieszkam z mamą, tatą, starszym bratem i młodszą siostrą."]] },
  { t: "Uważaj: son i sa", p: ["Son / sa wybieramy według **rzeczownika**, a nie według tego, czy mówimy o nim, czy o niej.", "**Elle** habite avec **son** père. (père – rodzaj męski)", "**Il** habite avec **sa** mère. (mère – rodzaj żeński)"],
    tip: "Najpierw sprawdź: le czy la? **le → mon, ton, son**; **la → ma, ta, sa**." },
  { t: "Zagadki rodzinne", ex: [["La grand-mère est la mère de ma mère.", "Babcia to mama mojej mamy."], ["Le grand-père est le père de mon père.", "Dziadek to tata mojego taty."]] },
];
const L_CONJ = [
  { t: "Habiter – mieszkać", table: [["Osoba", "habiter"], ["je", "**j'**habite"], ["tu", "habit**es**"], ["il / elle / on", "habit**e**"], ["nous", "habit**ons**"], ["vous", "habit**ez**"], ["ils / elles", "habit**ent**"]],
    ex: [["Tu habites avec qui ?", "Z kim mieszkasz?"], ["J'habite avec ma mère.", "Mieszkam z mamą."]], tip: "Przed h je skraca się do j': **j'habite**." },
  { t: "Avoir – mieć", table: [["Osoba", "avoir"], ["je", "**j'ai**"], ["tu", "**as**"], ["il / elle / on", "**a**"], ["nous", "**avons**"], ["vous", "**avez**"], ["ils / elles", "**ont**"]],
    ex: [["Tu as des animaux ?", "Masz zwierzęta?"], ["Elles ont les cheveux longs.", "One mają długie włosy."], ["Ils n'ont pas d'animaux.", "Oni nie mają zwierząt."]],
    tip: "Avoir trzeba zapamiętać: j'ai, tu as, il a, nous avons, vous avez, ils ont. **A** (ma) piszemy bez akcentu." },
];
const L_ADJ = [
  { t: "Il est… / Elle est…", p: ["Gdy mówimy o kobiecie lub dziewczynce, zwykle dodajemy **-e**."],
    table: [["Il est…", "Elle est…", "Po polsku"], ["grand", "grand**e**", "wysoki – wysoka"], ["petit", "petit**e**", "niski – niska"], ["beau", "**belle**", "ładny – ładna"], ["laid", "laid**e**", "brzydki – brzydka"], ["jeune", "jeune", "młody – młoda"], ["vieux", "**vieille**", "stary – stara"]],
    tip: "Zapamiętaj: beau → **belle**, vieux → **vieille**. Jeune się nie zmienia, bo już kończy się na -e." },
  { t: "Przeciwieństwa", table: [["Słowo", "Przeciwieństwo"], ["grand", "petit"], ["beau", "laid"], ["jeune", "vieux"]],
    ex: [["Elle n'est pas jeune, elle est vieille !", "Ona nie jest młoda, jest stara!"], ["Il n'est pas petit, il est grand !", "On nie jest niski, jest wysoki!"]] },
];
const L_MOUV = [
  { t: "Co robi zwierzę?", table: [["Il / elle…", "Po polsku", "Je ne… pas"], ["marche", "chodzi", "je ne marche pas"], ["court", "biega", "je ne **cours** pas"], ["saute", "skacze", "je ne saute pas"], ["vole", "lata", "je ne vole pas"], ["rampe", "pełza", "je ne rampe pas"], ["nage", "pływa", "je ne nage pas"]],
    tip: "Uwaga: je **cours** (z -s), il **court** (z -t)." },
  { t: "Kto co robi?", table: [["Zwierzę", "Co robi"], ["le serpent", "rampe"], ["le poisson", "nage"], ["l'oiseau", "vole"], ["la souris", "court"], ["le lapin", "saute, court"], ["la grenouille", "saute, nage"], ["la tortue", "marche, nage"], ["le chat", "marche, court, saute"], ["le chien", "marche, court, nage"]] },
  { t: "Pytanie i odpowiedź", ex: [["Il rampe ?", "Czy pełza?"], ["Non, il ne rampe pas.", "Nie, nie pełza."], ["Oui, j'ai un animal, c'est un oiseau, il vole.", "Tak, mam zwierzę, to ptak, lata."]],
    p: ["Zagadka: **Je ne marche pas. Je ne saute pas. Je ne vole pas. Je ne cours pas. Je ne rampe pas.** Je suis le… **poisson**!"] },
];

const vhint = "Napisz po francusku, razem z rodzajnikiem (le, la, l', les).";
export default {
  id: "fr-famille",
  title: "Francuski – Ma famille",
  subtitle: "Twarz, wygląd, rodzina, mon/ma/son/sa, habiter i avoir, zwierzęta, pięć zmysłów",
  lang: "fr-FR",
  accents: ["é","è","ê","à","â","ç","œ","'"],
  grading: [[95,"celujący (6)"],[85,"bardzo dobry (5)"],[75,"dobry (4)"],[50,"dostateczny (3)"],[30,"dopuszczający (2)"],[0,"niedostateczny (1)"]],
  sections: [
    { id: "visage", name: "Twarz", n: 4, cards: true, items: vocab(FACE, { prefix: "vv", articles: ARTICLES, hint: vhint }) },
    { id: "acc", name: "Akcesoria i przybory", n: 3, cards: true, items: vocab(ACC, { prefix: "vc", articles: UN, hint: "Napisz po francusku, razem z rodzajnikiem (un, une, des albo de la)." }) },
    { id: "color", name: "Włosy i oczy", n: 4, cards: true, items: colorItems },
    { id: "desc", name: "Jak wygląda?", n: 5, lesson: L_DESC, items: descItems },
    { id: "fam", name: "Rodzina", n: 5, cards: true, items: famItems },
    { id: "poss", name: "Mon, ma, son, sa", n: 4, lesson: L_POSS, items: possItems },
    { id: "conj", name: "Habiter i avoir", n: 4, lesson: L_CONJ, items: conjItems },
    { id: "adj", name: "Il est… / Elle est…", n: 4, lesson: L_ADJ, items: adjItems },
    { id: "anim", name: "Zwierzęta", n: 5, cards: true, items: animItems },
    { id: "mouv", name: "Co robią zwierzęta", n: 4, lesson: L_MOUV, items: mouvItems },
    { id: "soins", name: "Ja i mój zwierzak", n: 2, cards: true, items: phrases(SOINS, { prefix: "s", hint: "Napisz to zdanie po francusku." }) },
    { id: "sens", name: "Pięć zmysłów", n: 3, cards: true, items: sensItems },
    { id: "phr", name: "Zwroty", n: 4, cards: true, items: phrases(PHR, { prefix: "f", hint: "Napisz to zdanie po francusku." }) },
  ],
};

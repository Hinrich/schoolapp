// Angielski – Unit 6: In the countryside (str. 54–63)
import { vocab, cleanMistakes } from "../tools/lib.mjs";

// Słówko: polski → angielski. alt = też dobre odpowiedzi, m = typowe błędy [błąd, dlaczego].
// "a"/"an" przed rzeczownikiem policzalnym też jest dobrze.
const E = (pl, a, { alt = [], m = [], art = true } = {}) => ({ pl, a, alt: [...alt, ...(art ? [(/^[aeiou]/.test(a) ? "an " : "a ") + a] : [])], m });
const words = (list, prefix, hint) => vocab(list, { prefix, hint }).map((it, k) => cleanMistakes({ ...it, m: [...list[k].m, ...it.m] }));

// ---------- przyroda (str. 54, góra/most/koc z historyjek str. 59, 62) ----------
const NATURE = [
  E("pole", "field"),
  E("piknik", "picnic", { m: [["piknik", "Po angielsku piszemy przez c: picnic."]] }),
  E("liść", "leaf", { m: [["leaves", "„Leaves” to liście (kilka). Jeden liść to leaf."], ["leave", "Jeden liść to leaf (z f na końcu)."]] }),
  E("liście", "leaves", { art: false, m: [["leafs", "Leaf ma nietypową liczbę mnogą: f zamienia się w v, więc leaves."], ["leaf", "„Leaf” to jeden liść. Liście (kilka) to leaves."]] }),
  E("roślina", "plant"),
  E("wodospad", "waterfall", { m: [["water fall", "Piszemy razem, jednym słowem: waterfall."], ["waterfal", "Na końcu są dwa l: waterfall."]] }),
  E("trawa", "grass", { art: false, m: [["gras", "Na końcu są dwa s: grass."]] }),
  E("skała, kamień", "rock"),
  E("las", "forest", { m: [["forrest", "Jedno r: forest."]] }),
  E("jezioro", "lake"),
  E("rzeka", "river"),
  E("góra", "mountain", { m: [["mountian", "Najpierw a, potem i: mountain."], ["montain", "Brakuje u: mountain."]] }),
  E("most", "bridge", { m: [["brige", "Brakuje d: bridge."]] }),
  E("koc", "blanket"),
];

// ---------- przymiotniki (str. 56–57) ----------
const ADJ = [
  E("chudy", "thin", { art: false }), E("gruby", "fat", { art: false }), E("słaby", "weak", { art: false }), E("silny", "strong", { art: false }),
  E("cichy", "quiet", { art: false, m: [["quite", "„Quite” znaczy „całkiem”. Cichy to quiet – najpierw e, potem t."], ["quit", "Cichy to quiet (na końcu -et)."]] }),
  E("głośny", "loud", { art: false }), E("zmęczony", "tired", { art: false }),
  E("głodny", "hungry", { art: false, m: [["hungy", "Brakuje r: hungry."]] }),
  E("spragniony (chce mi się pić)", "thirsty", { art: false, m: [["thirsy", "Brakuje t: thirsty."], ["thursty", "Piszemy przez i: thirsty."]] }),
  E("gorący (jest mi gorąco)", "hot", { art: false }), E("zimny (jest mi zimno)", "cold", { art: false }),
  E("zły, niedobry", "bad", { art: false, m: [["angry", "„Angry” to zły w znaczeniu zdenerwowany. Zły, niedobry to bad."]] }),
  E("zły, zdenerwowany", "angry", { art: false, m: [["bad", "„Bad” to zły w znaczeniu niedobry. Zdenerwowany to angry."]] }),
  E("wysoki (o człowieku)", "tall", { art: false, m: [["high", "„High” mówimy o rzeczach, np. o górze. Wysoki człowiek to tall."]] }),
  E("niski", "short", { art: false }), E("długi", "long", { art: false }), E("młody", "young", { art: false }), E("stary", "old", { art: false }),
  E("dobry", "good", { art: false }), E("duży", "big", { art: false }), E("mały", "small", { art: false }),
  E("szczęśliwy, wesoły", "happy", { art: false }), E("smutny", "sad", { art: false }),
  E("śmieszny, zabawny", "funny", { art: false, m: [["funy", "Dwa n: funny."]] }),
  E("niegrzeczny", "naughty", { art: false, m: [["nauty", "Brakuje gh: naughty."], ["noughty", "Na początku nau-: naughty."]] }),
  E("mądry", "clever", { art: false }),
  E("piękny", "beautiful", { art: false, m: [["beatiful", "Brakuje u: beautiful (b-e-a-u)."], ["beautyful", "W środku jest i, nie y: beautiful."], ["beautifull", "Na końcu jedno l: beautiful."]] }),
];

// ---------- przeciwieństwa ----------
const OPP = [["thin","fat","chudy","gruby"],["weak","strong","słaby","silny"],["quiet","loud","cichy","głośny"],["hot","cold","gorący","zimny"],["good","bad","dobry","zły"],["tall","short","wysoki","niski"],["young","old","młody","stary"],["big","small","duży","mały"],["happy","sad","wesoły","smutny"],["long","short","długi","krótki"]];
const ALSO = { short: ["tall", "long"], old: ["young", "new"] }; // short ↔ tall (ludzie) albo long (włosy)
const oppItems = OPP.flatMap(([x, y, px, py]) => [[x, y, px, py], [y, x, py, px]].map(([w, o, pw, po]) => {
  const ok = ALSO[w] || [o], others = OPP.flatMap(p => p).filter(v => !ok.includes(v) && v !== w);
  return cleanMistakes({
    id: `o:${w}-${o}`, q: `${w} ↔ ___`, hint: "Napisz przeciwieństwo (słowo o odwrotnym znaczeniu).", a: [o, ...ok.filter(v => v !== o)],
    m: [[w, `To to samo słowo. ${w} = ${pw}, a przeciwieństwo to ${o} (${po}).`],
        ...others.map(v => [v, `„${v}” nie jest przeciwieństwem „${w}”. ${w} = ${pw}, więc przeciwieństwo to ${o} (${po}).`])],
    good: `${w} (${pw}) ↔ ${o} (${po}).`, rule: `${w} (${pw}) ↔ ${o} (${po}).`,
    sk: `o:${[x, y].join("-")}`, sl: `${x} ↔ ${y}`, say: `${w}, ${o}`,
  });
})).filter((it, k, all) => all.findIndex(o => o.q === it.q) === k); // „short ↔ ___” tylko raz

// ---------- present continuous (str. 55, 58, 59) ----------
// [id, zdanie z luką, czasownik, podmiot do usunięcia (strip), poprawne, pułapki]
const ING = {
  dbl: v => `Gdy czasownik kończy się na samogłoskę + spółgłoskę, podwajamy ostatnią literę: ${v}.`,
  e: v => `Gdy czasownik kończy się na -e, e znika: ${v}.`,
};
const one = (who, f) => `${who} to jedna osoba/rzecz, więc is: ${f}.`;
const many = (who, f) => `${who} to kilka osób/rzeczy, więc are: ${f}.`;
const noBe = f => `Brakuje is/are przed czasownikiem z -ing: ${f}.`;
const PC = [
  ["have", "Today they ___ a picnic in the forest.", "have", "today they|they", ["are having", "'re having"], [["are haveing", ING.e("having")], ["is having", many("They", "are having")], ["having", noBe("are having")], ["have", "To dzieje się teraz, więc: are having."]]],
  ["sit", "Charlie and his grandmother ___ on a blanket.", "sit", "charlie and his grandmother", ["are sitting"], [["are siting", ING.dbl("sitting")], ["is sitting", many("Charlie i babcia", "are sitting")], ["sitting", noBe("are sitting")]]],
  ["put", "They ___ the picnic on the blanket.", "put", "they", ["are putting", "'re putting"], [["are puting", ING.dbl("putting")], ["is putting", many("They", "are putting")], ["putting", noBe("are putting")]]],
  ["stand", "Lily ___ next to the lake.", "stand", "lily", ["is standing", "'s standing"], [["are standing", one("Lily", "is standing")], ["standing", noBe("is standing")], ["is stand", "Do czasownika dodajemy -ing: is standing."]]],
  ["throw", "She ___ bread to the ducks.", "throw", "she", ["is throwing", "'s throwing"], [["are throwing", one("She", "is throwing")], ["throwing", noBe("is throwing")], ["is throwwing", "Tu nic nie podwajamy (w na końcu): throwing."]]],
  ["eat", "The ducks ___ the family's lunch.", "eat", "the ducks", ["are eating", "'re eating"], [["is eating", many("The ducks", "are eating")], ["eating", noBe("are eating")], ["are eatting", "Przed t są dwie samogłoski (ea), więc nie podwajamy: eating."]]],
  ["swim", "The crocodile ___ in the river.", "swim", "the crocodile", ["is swimming", "'s swimming"], [["is swiming", ING.dbl("swimming")], ["are swimming", one("The crocodile", "is swimming")], ["swimming", noBe("is swimming")]]],
  ["sitc", "The big crocodile ___ by the river.", "sit", "the big crocodile", ["is sitting", "'s sitting"], [["is siting", ING.dbl("sitting")], ["are sitting", one("The big crocodile", "is sitting")], ["sitting", noBe("is sitting")]]],
  ["sitp", "The parrots ___ on the grass.", "sit", "the parrots", ["are sitting", "'re sitting"], [["are siting", ING.dbl("sitting")], ["is sitting", many("The parrots", "are sitting")], ["sitting", noBe("are sitting")]]],
  ["take", "Mrs Potts ___ a photo of the lake.", "take", "mrs potts", ["is taking", "'s taking"], [["is takeing", ING.e("taking")], ["are taking", one("Mrs Potts", "is taking")], ["taking", noBe("is taking")]]],
  ["draw", "Mrs Potts ___ a picture.", "draw", "mrs potts", ["is drawing", "'s drawing"], [["are drawing", one("Mrs Potts", "is drawing")], ["drawing", noBe("is drawing")]]],
  ["neg", "Lily ___ with her brother and grandmother.", "not sit", "lily", ["isn't sitting", "is not sitting", "'s not sitting"], [["isn't siting", ING.dbl("sitting")], ["aren't sitting", one("Lily", "isn't sitting")], ["doesn't sitting", "W tym czasie przeczenie robimy z is/are + not: isn't sitting."], ["not sitting", "Brakuje is: isn't sitting."], ["doesn't sit", "Teraz, w tej chwili: isn't sitting (is + not + -ing)."], ["is sitting", "Zdanie ma być przeczące (not): isn't sitting albo is not sitting."], ["are not sitting", one("Lily", "is not sitting")], ["is'nt sitting", "Apostrof stoi w miejscu opuszczonej litery o: is not → isn't."], ["isnt sitting", "W skrócie brakuje apostrofu: isn't (is not)."]]],
  ["qc", "What ___ the big crocodile doing?", "", "", ["is"], [["are", "Crocodile to jedno zwierzę, więc is."], ["does", "W pytaniu „co teraz robi” używamy is/are: What is … doing?"], ["do", "W pytaniu „co teraz robi” używamy is/are: What is … doing?"]]],
  ["qp", "What ___ the parrots doing?", "", "", ["are"], [["is", "Parrots to kilka papug, więc are."], ["do", "W pytaniu „co teraz robią” używamy is/are: What are … doing?"], ["does", "W pytaniu „co teraz robią” używamy is/are: What are … doing?"]]],
];
const pcItems = PC.map(([id, q, verb, subj, a, m]) => {
  const be = /^(is|'s)/.test(a[0]) ? "is" : /^(are|'re)/.test(a[0]) ? "are" : a[0];
  const full = q.replace("___", a[0]), ing = !!verb;
  // błędna pisownia -ing (np. siting) z pułapek działa przy każdej formie is/are: is not siting, 's siting…
  const ingW = a[0].split(" ").pop(), spell = (m || []).map(([x, why]) => [x.split(" ").pop(), why])
    .filter(([w]) => w !== ingW && w.endsWith("ing") && w.length > 4).map(([w, why]) => ({ re: ` ${w} `, why }));
  return cleanMistakes({
    id: `pc:${id}`, q: ing ? `${q} (${verb})` : q,
    hint: ing ? "Wpisz czasownik w czasie present continuous: is / are + -ing." : "Wpisz is albo are.",
    a, m, strip: subj ? `^(${subj}) ?` : undefined,
    c: ing ? [...spell, { re: "ing ", not: true, why: `Do czasownika dodajemy -ing. Poprawnie: ${a[0]}.` },
              { re: "^ (is|are|isn't|aren't|'s|'re|is not|are not) ", not: true, why: `Przed czasownikiem z -ing potrzebne jest is albo are: ${a[0]}.` }] : [],
    good: ing ? `${full} – ${be === "is" ? "jedna osoba/rzecz, więc is" : "kilka osób/rzeczy, więc are"} + czasownik z -ing.` : `${full} – ${be === "is" ? "jedno, więc is" : "kilka, więc are"}.`,
    rule: `Poprawnie: ${full}`, sk: `pc:${id}`, sl: full, say: full,
  });
});

// ---------- Shall I…? (str. 56, 59) ----------
const SH = [
  { pl: "Czy mam ci pomóc z kocem?", a: "Shall I help you with the blanket?", m: [["Can I help you with the blanket?", "To też grzeczne pytanie, ale ćwiczymy Shall I…?: Shall I help you with the blanket?"], ["Shall I help you with blanket?", "Przed blanket brakuje the: with the blanket."], ["Shall I help you the blanket?", "Brakuje with: help you with the blanket."]] },
  { pl: "Czy mam zrobić ci zdjęcie?", a: "Shall I take a photo of you?", m: [["Shall I make a photo of you?", "Po angielsku zdjęcie się „bierze”: take a photo."], ["Shall I take a photo?", "Brakuje „of you” (tobie): take a photo of you."], ["Shall I take photo of you?", "Przed photo brakuje a: take a photo."]] },
  { pl: "Czy mam położyć na tobie ten koc?", a: "Shall I put this blanket on you?", m: [["Shall I put the blanket on you?", "„Ten koc” to this blanket."], ["Shall I put this blanket on your?", "Na tobie to on you."]] },
  { pl: "Czy mam pójść nad rzekę?", a: "Shall I go to the river?", m: [["Shall I go to river?", "Przed river brakuje the: to the river."], ["Shall I go on the river?", "Nad rzekę (do rzeki) to to the river."]] },
  { pl: "Czy mamy też zapytać panią Potts?", a: "Shall we ask Mrs Potts, too?", alt: ["Shall we ask Mrs Potts too?", "Shall we also ask Mrs Potts?"], m: [["Shall I ask Mrs Potts, too?", "„Czy mamy” – my, więc we: Shall we…?"]] },
  { pl: "Tak, poproszę.", a: "Yes, please.", m: [["Yes, thank you.", "„Thank you” to dziękuję. Gdy ktoś coś proponuje, a my chcemy: Yes, please."], ["Yes please me.", "Wystarczy: Yes, please."]] },
  { pl: "Nie, dziękuję.", a: "No, thank you.", alt: ["No, thanks."], m: [["No, please.", "Odmawiając, dziękujemy: No, thank you."], ["No, thank.", "Dziękuję to thank you (albo thanks): No, thank you."]] },
  { pl: "Czy chce ci się pić?", a: "Are you thirsty?", m: [["Are you hungry?", "„Hungry” to głodny. Spragniony to thirsty."], ["You are thirsty?", "W pytaniu are idzie na początek: Are you thirsty?"], ["Do you thirsty?", "Z przymiotnikiem pytamy przez are: Are you thirsty?"], ["Is you thirsty?", "Z you zawsze are: Are you thirsty?"]] },
  { pl: "Czy jesteś głodny?", a: "Are you hungry?", m: [["Are you thirsty?", "„Thirsty” to spragniony. Głodny to hungry."], ["You are hungry?", "W pytaniu are idzie na początek: Are you hungry?"], ["Do you hungry?", "Z przymiotnikiem pytamy przez are: Are you hungry?"]] },
  { q: "„Are you thirsty?” – Tak.", pl: "Yes, I am (krótka odpowiedź)", a: "Yes, I am.", m: [["Yes, I'm.", "W krótkiej odpowiedzi na tak nie skracamy: Yes, I am."], ["Yes, I do.", "Pytanie było z are, więc odpowiadamy z am: Yes, I am."], ["Yes, I are.", "Z I zawsze am: Yes, I am."], ["Yes.", "Odpowiedz pełniej: Yes, I am."]] },
  { q: "„Are you cold?” – Nie.", pl: "No, I'm not (krótka odpowiedź)", a: "No, I'm not.", alt: ["No, I am not."], m: [["No, I amn't.", "Nie ma formy amn't. Mówimy: No, I'm not."], ["No, I don't.", "Pytanie było z are, więc: No, I'm not."], ["No, I not.", "Brakuje am: No, I'm not."], ["No.", "Odpowiedz pełniej: No, I'm not."]] },
];
const shItems = SH.map((x, k) => cleanMistakes({
  id: `s:${k}`, q: x.q || `„${x.pl}”`, hint: x.q ? "Odpowiedz krótko po angielsku." : /^Czy mam/.test(x.pl) ? "Napisz po angielsku. Zacznij od Shall I… albo Shall we…" : "Napisz po angielsku.",
  a: [x.a, ...(x.alt || [])], m: x.m, good: `Po angielsku: ${x.a}`, rule: `Poprawnie: ${x.a}`,
  sk: `s:${x.a}`, sl: `${x.q || x.pl} → ${x.a}`, card: x.q ? { f: x.q, b: x.a } : undefined,
}));

// ---------- miasto i wieś (str. 60–61) ----------
const CITY = [
  E("duże miasto", "city", { alt: ["the city"] }), E("wieś (tereny wiejskie)", "countryside", { art: false, alt: ["the countryside"], m: [["village", "„Village” to wioska. Wieś jako tereny poza miastem to countryside."]] }),
  E("ruch uliczny, korki", "traffic", { art: false, m: [["trafic", "Dwa f: traffic."]] }),
  E("zanieczyszczenie", "pollution", { art: false, m: [["polution", "Dwa l: pollution."]] }),
  E("hałaśliwy", "noisy", { art: false, m: [["noise", "„Noise” to hałas. Hałaśliwy to noisy."], ["loud", "„Loud” to głośny. W czytance o mieście: noisy (hałaśliwy)."]] }),
  E("hałas", "noise", { art: false, m: [["noisy", "„Noisy” to hałaśliwy. Hałas to noise."]] }),
  E("przyroda, natura", "nature", { art: false }), E("miejsce, przestrzeń", "space", { art: false }),
  E("transport publiczny", "public transport", { art: false }), E("sklepy", "shops", { art: false }),
  E("skatepark", "skate park", { alt: ["skatepark"] }), E("ogród", "garden"),
  E("nudny", "boring", { art: false }), E("czyste powietrze", "clean air", { art: false }),
  E("zaleta", "advantage", { m: [["disadvantage", "„Disadvantage” to wada. Zaleta to advantage."]] }),
  E("wada", "disadvantage", { m: [["advantage", "„Advantage” to zaleta. Wada to disadvantage (dis- = nie)."]] }),
];

// ---------- wielkie litery (str. 61) ----------
const CAPS = [
  "I'm Leo. I live in New York.", "I'm Ruby and I'm from Australia.", "My horse is called Zara.", "I live with my sister, Defne, and my mum.",
  "Hi! I'm Tara. I live in Singapore.", "Hello, I'm Emilio. I live in Argentina.", "I live in a small town called Kemble Creek.", "Charlie and Lily are in the forest.",
];
const capItems = CAPS.map((s, k) => ({
  id: `cap:${k}`, q: s.toLowerCase(), hint: "Przepisz zdanie i popraw wielkie litery.", a: [s], cs: true,
  good: "Wielką literą piszemy początek zdania, imiona, nazwy miejsc i słowo I (ja).",
  rule: `Poprawnie: ${s}`, sk: `cap:${k}`, sl: s,
}));

// ---------- zagadki i quiz (str. 63) ----------
const RID = [
  ["Cows and sheep sometimes live here.", "a field", ["field"], "pole"],
  ["Fish can swim here.", "a river", ["river", "a lake", "lake"], "rzeka"],
  ["You put this on your bed when you're cold.", "a blanket", ["blanket"], "koc"],
  ["What are Lily and her family doing in the forest? (str. 55)", "They're having a picnic.", ["They are having a picnic.", "having a picnic", "a picnic", "picnic"], "mają piknik"],
  ["Where do Lock and Key want to go for a picnic? (str. 59)", "To the countryside.", ["the countryside", "countryside"], "na wieś"],
  ["Where does Ruby live? (str. 61)", "In Australia.", ["Australia", "in Kemble Creek", "Kemble Creek", "in the Outback", "the Outback"], "w Australii"],
];
const ridItems = RID.map(([q, a, alt, pl], k) => ({
  id: `r:${k}`, q, hint: "Odpowiedz po angielsku krótko.", a: [a, ...alt],
  good: `${a} – ${pl}.`, rule: `Odpowiedź: ${a} (${pl}).`, sk: `r:${k}`, sl: `${q} → ${a}`,
}));

// ---------- lekcje (slajdy w trybie „Nauka”) ----------
// slajd: { t: tytuł, p: [akapity], table: [[nagłówki], [wiersz]...], ex: [[zdanie, tłumaczenie]], tip: wskazówka }; **pogrubienie**
const L_OPP = [
  { t: "Przeciwieństwa", p: ["Przeciwieństwo to słowo o **odwrotnym** znaczeniu."],
    table: [["Słowo", "Przeciwieństwo"], ["thin (chudy)", "fat (gruby)"], ["weak (słaby)", "strong (silny)"], ["quiet (cichy)", "loud (głośny)"], ["hot (gorący)", "cold (zimny)"], ["good (dobry)", "bad (zły)"], ["tall (wysoki)", "short (niski)"], ["young (młody)", "old (stary)"], ["big (duży)", "small (mały)"], ["happy (wesoły)", "sad (smutny)"], ["long (długi)", "short (krótki)"]],
    tip: "**short** ma dwa przeciwieństwa: **tall** (o ludziach) i **long** (np. o włosach)." },
];
const L_PC = [
  { t: "Co się dzieje teraz?", p: ["Gdy mówimy, co ktoś robi **teraz, w tej chwili**, używamy: **is / are + czasownik z -ing**."],
    table: [["Kto", "Forma"], ["I", "**am** eating ('m)"], ["he / she / it, Lily, the crocodile", "**is** eating ('s)"], ["we / you / they, the ducks", "**are** eating ('re)"]],
    tip: "Jedna osoba albo rzecz → **is**. Kilka → **are**." },
  { t: "Jak dodać -ing?", table: [["Reguła", "Przykłady"], ["zwykle dodajemy -ing", "eat → eat**ing**, stand → stand**ing**, throw → throw**ing**"], ["-e na końcu znika", "have → hav**ing**, take → tak**ing**"], ["podwajamy ostatnią literę", "sit → si**tt**ing, swim → swi**mm**ing, put → pu**tt**ing"]],
    tip: "Podwajamy, gdy na końcu jest **jedna samogłoska + jedna spółgłoska**: s-**i-t** → sitting." },
  { t: "Przeczenie i pytanie", p: ["Przeczenie: **isn't / aren't** + -ing.", "Pytanie: **is / are** idzie przed osobę."],
    ex: [["Lily isn't sitting with her brother.", "Lily nie siedzi z bratem."], ["What is the big crocodile doing?", "Co robi duży krokodyl?"], ["It's sitting by the river.", "Siedzi nad rzeką."], ["What are the parrots doing?", "Co robią papugi?"]] },
  { t: "Z czytanki (str. 55)", ex: [["They're having a picnic in the forest.", "Mają piknik w lesie."], ["Charlie and his grandmother are sitting on a blanket.", "Charlie i babcia siedzą na kocu."], ["Lily's standing next to the lake.", "Lily stoi przy jeziorze."], ["She's throwing bread to the ducks.", "Rzuca chleb kaczkom."], ["The ducks are eating the family's lunch!", "Kaczki jedzą obiad rodziny!"]] },
];
const L_SHALL = [
  { t: "Shall I…? = Czy mam…?", p: ["Gdy **proponujemy pomoc**, pytamy: **Shall I** + czasownik…?", "Gdy proponujemy coś zrobić razem: **Shall we**…? (we = my)."],
    ex: [["Shall I help you with the blanket?", "Czy mam ci pomóc z kocem?"], ["Shall I take a photo of you?", "Czy mam zrobić ci zdjęcie?"], ["Shall we ask Mrs Potts, too?", "Czy mamy też zapytać panią Potts?"]] },
  { t: "Jak odpowiedzieć?", ex: [["Yes, please.", "Tak, poproszę."], ["No, thank you.", "Nie, dziękuję."]], tip: "Gdy chcemy – **please**. Gdy odmawiamy – **thank you**." },
  { t: "Krótkie odpowiedzi", ex: [["Are you thirsty? – Yes, I am.", "Chce ci się pić? – Tak."], ["Are you cold? – No, I'm not.", "Zimno ci? – Nie."]],
    tip: "Na „tak” nie skracamy: **Yes, I am** (a nie: Yes, I'm)." },
];
const L_CAPS = [
  { t: "Wielkie litery", p: ["Wielką literą piszemy:", "• **początek zdania**", "• **imiona**: Ruby, Leo, Charlie", "• **nazwy miast i krajów**: New York, Australia, Istanbul", "• słowo **I** (ja) – zawsze, także w środku zdania"],
    ex: [["I'm Leo. I live in New York.", "Jestem Leo. Mieszkam w Nowym Jorku."]] },
  { t: "Przykłady", ex: [["My horse is called Zara.", "Mój koń nazywa się Zara."], ["Hi! I'm Tara. I live in Singapore.", "Cześć! Jestem Tara. Mieszkam w Singapurze."], ["Charlie and Lily are in the forest.", "Charlie i Lily są w lesie."]],
    tip: "W nazwie z dwóch słów oba wielką literą: **New York**, **Kemble Creek**." },
];

export default {
  id: "en-countryside",
  order: 2,
  title: "Angielski – Unit 6: In the countryside",
  subtitle: "Przyroda, przymiotniki, present continuous, Shall I…?, miasto i wieś",
  lang: "en-GB",
  accents: [],
  grading: [[95,"celujący (6)"],[85,"bardzo dobry (5)"],[75,"dobry (4)"],[50,"dostateczny (3)"],[30,"dopuszczający (2)"],[0,"niedostateczny (1)"]],
  sections: [
    { id:"nature", name:"Przyroda", n:8, cards:true, items: words(NATURE, "vn", "Napisz po angielsku.") },
    { id:"adj", name:"Przymiotniki", n:8, cards:true, items: words(ADJ, "va", "Napisz po angielsku.") },
    { id:"opp", name:"Przeciwieństwa", n:4, lesson: L_OPP, items: oppItems },
    { id:"pc", name:"Present continuous", n:8, lesson: L_PC, items: pcItems },
    { id:"shall", name:"Shall I…?", n:4, cards:true, lesson: L_SHALL, items: shItems },
    { id:"city", name:"Miasto i wieś", n:4, cards:true, items: words(CITY, "vc", "Napisz po angielsku.") },
    { id:"caps", name:"Wielkie litery", n:3, lesson: L_CAPS, items: capItems },
    { id:"quiz", name:"Zagadki", n:3, items: ridItems },
  ],
};

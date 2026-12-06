// Francuski – Parcours 2: À l'école / À la cantine (Nowa Era, str. 23–25)
import { vocab, conj, phrases, cap, glue, isVowel, cleanMistakes } from "../tools/lib.mjs";

// ---------- wspólne dane ----------
const ARTICLES = {
  "le":  { form: w => "le " + w,  why: () => "„le” stawiamy przed słowami rodzaju męskiego, które zaczynają się od spółgłoski.", good: "Rodzajnik le, bo to słowo rodzaju męskiego." },
  "la":  { form: w => "la " + w,  why: () => "„la” stawiamy przed słowami rodzaju żeńskiego, które zaczynają się od spółgłoski.", good: "Rodzajnik la, bo to słowo rodzaju żeńskiego." },
  "l'":  { form: w => "l'" + w,   why: w => `„l'” piszemy tylko przed samogłoską lub h, a „${w}” zaczyna się od spółgłoski.`, good: "Rodzajnik l', bo słowo zaczyna się od samogłoski." },
  "les": { form: w => "les " + w, why: () => "„les” jest dla liczby mnogiej (kilku rzeczy).", good: "Rodzajnik les, bo to liczba mnoga." },
};
const W = (w, art, pl, extra = {}) => ({ w, art, pl, a: ARTICLES[art].form(w), ...extra });

const SUBJ = [W("français","le","francuski"), W("anglais","l'","angielski"), W("espagnol","l'","hiszpański"), W("mathématiques","les","matematyka"), W("sciences","les","przyroda"), W("histoire","l'","historia"), W("géographie","la","geografia"), W("musique","la","muzyka"), W("sport","le","WF"), W("art plastique","l'","plastyka")];
const FOOD = [W("poisson","le","ryba"), W("poulet","le","kurczak"), W("riz","le","ryż"), W("pain","le","chleb"), W("yaourt","le","jogurt"), W("fruit","le","owoc"), W("orange","l'","pomarańcza"), W("salade de tomates","la","sałatka z pomidorów"), W("eau","l'","woda"), W("œufs","les","jajka"), W("frites","les","frytki"), W("pâtes","les","makaron")];
// Dział „Dania”: rodzajnik nieokreślony (un, une)
const DART = {
  "un":  { form: w => "un " + w,  why: () => "„un” jest dla rodzaju męskiego.", good: "Rodzajnik un, bo to słowo rodzaju męskiego." },
  "une": { form: w => "une " + w, why: () => "„une” jest dla rodzaju żeńskiego.", good: "Rodzajnik une, bo to słowo rodzaju żeńskiego." },
  "le":  { form: w => "le " + w,  why: () => "Dania podajemy z un albo une, a nie z le." },
  "la":  { form: w => "la " + w,  why: () => "Dania podajemy z un albo une, a nie z la." },
};
const D = (w, art, pl) => ({ w, art, pl, a: DART[art].form(w) });
const DISH = [D("pizza","une","pizza"), D("hamburger","un","hamburger"), D("sandwich","un","kanapka")];
// pozostałe działy (du/de la/des, przeczenie, co lubię): te same dania z le / la
const MEALS = [W("pizza","la","pizza"), W("hamburger","le","hamburger"), W("sandwich","le","kanapka")];

const PERS = [["je",0],["tu",1],["il",2],["elle",2],["on",2],["nous",3],["vous",4],["ils",5],["elles",5]];
const PLAB = ["je","tu","il / elle / on","nous","vous","ils / elles"];
const VERBS = {
  aimer:      { pl:"lubić",      forms:["aime","aimes","aime","aimons","aimez","aiment"], obj:"la musique" },
  adorer:     { pl:"uwielbiać",  forms:["adore","adores","adore","adorons","adorez","adorent"], obj:"le sport" },
  "détester": { pl:"nie znosić", forms:["déteste","détestes","déteste","détestons","détestez","détestent"], obj:"les maths" },
  "préférer": { pl:"woleć",      forms:["préfère","préfères","préfère","préférons","préférez","préfèrent"], obj:"les frites",
    traps: (() => { const mute = "Gdy końcówka jest niema (-e, -es, -ent), drugie e dostaje akcent w drugą stronę: „è” (je préfère, ils préfèrent).", loud = "W nous i vous końcówkę słychać, więc drugie e zostaje „é”: préférons, préférez.";
      return { 0:[["préfére",mute]], 1:[["préféres",mute]], 2:[["préfére",mute]], 3:[["préfèrons",loud]], 4:[["préfèrez",loud]], 5:[["préférent",mute]] }; })() },
  manger:     { pl:"jeść",       forms:["mange","manges","mange","mangeons","mangez","mangent"], obj:"du poulet",
    traps: { 3:[["mangons","Przy nous zostaje e: mangeons. Bez niego „g” czytałoby się twardo."]] } },
  boire:      { pl:"pić",        forms:["bois","bois","boit","buvons","buvez","boivent"], obj:"de l'eau",
    traps: { 0:[["boie","Boire odmienia się inaczej: je bois, tu bois, il boit."]], 1:[["boies","Boire odmienia się inaczej: je bois, tu bois, il boit."]], 2:[["boie","Boire odmienia się inaczej: je bois, tu bois, il boit."]],
             3:[["boivons","W nous i vous temat zmienia się na buv-: nous buvons, vous buvez."]], 4:[["boivez","W nous i vous temat zmienia się na buv-: nous buvons, vous buvez."]], 5:[["buvent","Przy ils/elles temat to boiv-: ils boivent."]] } },
};
const subject = (p, form) => p === "je" && isVowel(form) ? "J'" : cap(p) + " ";

// ---------- du, de la, des ----------
const PART = { "le":"du", "la":"de la", "l'":"de l'", "les":"des" };
const PWHY = { "du":"„du” stawiamy przed słowami z le (le poisson → du poisson)", "de la":"„de la” stawiamy przed słowami z la (la salade → de la salade)", "de l'":"„de l'” stawiamy tylko przed samogłoską (l'eau → de l'eau)", "des":"„des” stawiamy przed liczbą mnogą (les frites → des frites)" };
const PNOUNS = [...FOOD.filter(n => !["fruit","orange"].includes(n.w)), ...MEALS.filter(n => n.w === "pizza")];
const verbFor = n => n.w === "eau" ? "boire" : "manger";

const partItems = PNOUNS.flatMap(n => PERS.map(([p, k]) => {
  const c = PART[n.art], form = VERBS[verbFor(n)].forms[k];
  return cleanMistakes({
    id: `p:${n.w}:${p}`, q: `${cap(p)} ${form} ___ ${n.w}.`, hint: "Wpisz du, de la, de l' albo des.",
    a: c === "de l'" ? [c, "de l"] : [c],
    m: [...Object.values(PART).map(x => [x, `${PWHY[x]}. Mówimy ${n.a}, więc: ${glue(c + " " + n.w)}.`]),
        ["de", `„de” stawiamy dopiero w przeczeniu (ne… pas). W zwykłym zdaniu: ${c}.`],
        [n.art, `Gdy jemy lub pijemy „trochę czegoś”, zamiast ${n.art} mówimy ${c}.`]],
    good: `${PWHY[c]}. Mówimy ${n.a}, więc ${glue(c + " " + n.w)}.`, rule: `${PWHY[c]}. Mówimy ${n.a}, więc ${c}.`,
    sk: `p:${n.w}`, sl: `${n.pl} → ${glue(c + " " + n.w)}`,
  });
}));

// ---------- przeczenie ----------
const negItems = PNOUNS.flatMap(n => PERS.flatMap(([p, k]) => {
  const form = VERBS[verbFor(n)].forms[k], part = PART[n.art], v = isVowel(n.w);
  const aff = glue(`${cap(p)} ${form} ${part} ${n.w}.`), de = v ? "d'" : "de ", good = glue(`${cap(p)} ne ${form} pas ${de}${n.w}.`);
  const keep = `Po ne… pas zawsze jest „de” (albo „d'” przed samogłoską), nawet jeśli w zdaniu twierdzącym było „${part}”.`;
  const noNe = "Brakuje „ne”. Przeczenie ma dwie części: ne przed czasownikiem i pas po nim.";
  const c1 = v ? "d'" : "de";
  return [
    cleanMistakes({
      id: `n1:${n.w}:${p}`, q: `${cap(p)} ne ${form} pas ___ ${n.w}.`, hint: `Zdanie twierdzące: ${aff} Wpisz brakujące słowo.`,
      a: v ? ["d'", "d"] : ["de"],
      m: [["du",keep],["de la",keep],["de l'",keep],["des",keep],
          [v ? "de" : "d'", v ? `Przed samogłoską „de” skraca się do „d'”: pas d'${n.w}.` : `„d'” piszemy tylko przed samogłoską. „${n.w}” zaczyna się od spółgłoski, więc: pas de ${n.w}.`]],
      good: keep, rule: keep, sk: `n1:${v ? "v" : "c"}`, sl: v ? "pas d' (przed samogłoską)" : "pas de (po przeczeniu)",
    }),
    cleanMistakes({
      id: `n2:${n.w}:${p}`, q: aff, hint: "Zamień na przeczenie (ne… pas) i napisz całe zdanie.", a: [good],
      m: [[glue(`${cap(p)} ne ${form} pas ${part} ${n.w}`), keep],
          [glue(`${cap(p)} ${form} pas ${de}${n.w}`), noNe],
          [glue(`${cap(p)} ne pas ${form} ${de}${n.w}`), `„ne” i „pas” otaczają czasownik z dwóch stron: ne ${form} pas.`],
          [glue(`${cap(p)} ne ${form} pas ${v ? "de " : "d'"}${n.w}`), v ? `Przed samogłoską „de” skraca się do „d'”: pas d'${n.w}.` : `„d'” jest tylko przed samogłoską: pas de ${n.w}.`]],
      c: [{ re: "( ne |n')", not: true, why: noNe },
          { re: " pas ", not: true, why: "Brakuje „pas”. Przeczenie ma dwie części: ne przed czasownikiem i pas po nim." },
          { re: " pas (du |des |de la |de l')", why: keep },
          { re: " ne pas ", why: `„ne” i „pas” otaczają czasownik z dwóch stron: ne ${form} pas.` },
          { re: ` ${form} `, not: true, why: `Sprawdź formę czasownika: ${p} ${form}.` }],
      good: `Przeczenie ma dwie części: ne przed czasownikiem i pas po nim. Po ne… pas zamiast „${part}” jest „${c1}”.`,
      rule: `${keep} Poprawnie: ${good}`, sk: "n2", sl: "całe zdanie z ne… pas",
    }),
  ];
}));

// ---------- co lubię ----------
const LIKE = [["♥♥","J'adore","uwielbiam","C'est génial !","Super!"],["♥","J'aime","lubię","C'est bien.","Fajnie."],["✗","Je n'aime pas","nie lubię","Ce n'est pas top.","Niezbyt."],["✗✗","Je déteste","nie znoszę","C'est nul !","Beznadzieja!"]];
const likeItems = [];
for (const L of LIKE) {
  const others = LIKE.filter(x => x !== L);
  for (const n of [...SUBJ, ...MEALS]) likeItems.push(cleanMistakes({
    id: `l1:${L[0]}:${n.w}`, q: `${L[0]}   ___ ${n.a}.`, hint: "Wpisz początek zdania pasujący do serduszek (np. J'aime).",
    a: [L[1], `${L[1]} ${n.a}`], m: others.map(x => [x[1], `„${x[1]}” znaczy „${x[2]}” (${x[0]}). Dla ${L[0]} piszemy: ${L[1]}.`]),
    good: `${L[0]} znaczy „${L[2]}”: ${L[1]}.`, rule: `${L[0]} znaczy „${L[2]}”: ${L[1]}.`, sk: `l1:${L[1]}`, sl: `${L[0]} → ${L[1]}`, wt: 0.5,
  }));
  likeItems.push(cleanMistakes({
    id: `l2:${L[0]}`, q: `„${L[4]}”`, hint: "Napisz po francusku dopisek do zdania o tym, co lubisz (C'est…).",
    a: [L[3]], m: others.map(x => [x[3], `„${x[3]}” znaczy „${x[4]}”.`]),
    good: `„${L[4]}” to po francusku „${L[3]}”.`, rule: `„${L[4]}” to po francusku „${L[3]}”.`, sk: `l2:${L[3]}`, sl: `${L[4]} → ${L[3]}`, wt: 4,
  }));
  likeItems.push(cleanMistakes({
    id: `l3:${L[0]}`, q: `„${cap(L[2])}…”`, hint: "Napisz po francusku początek zdania.",
    a: [L[1]], m: others.map(x => [x[1], `„${x[1]}” znaczy „${x[2]}”.`]),
    good: `„${cap(L[2])}” to po francusku „${L[1]}”.`, rule: `„${cap(L[2])}” to po francusku „${L[1]}”.`, sk: `l3:${L[1]}`, sl: `${cap(L[2])} → ${L[1]}`, wt: 5,
  }));
}

// ---------- zwroty ----------
const PHR = [
  { pl:"Jestem głodny.", a:"J'ai faim.", good:"Po francusku głód się „ma”: j'ai faim, dosłownie „mam głód”.", m:[["J'ai soif.","„J'ai soif” znaczy „chce mi się pić”."],["Je suis faim.","Po francusku głód się „ma”: j'ai faim (dosłownie „mam głód”), a nie „jestem głód”."],["Je faim.","Brakuje czasownika avoir: j'ai faim (dosłownie „mam głód”)."]] },
  { pl:"Chce mi się pić.", a:"J'ai soif.", good:"Pragnienie też się „ma”: j'ai soif, dosłownie „mam pragnienie”.", m:[["J'ai faim.","„J'ai faim” znaczy „jestem głodny”."],["Je suis soif.","Pragnienie też się „ma”: j'ai soif (dosłownie „mam pragnienie”)."],["Je bois.","„Je bois” znaczy „piję”, a nie „chce mi się pić”."]] },
  { pl:"Mam alergię na jajka.", a:"Je suis allergique aux œufs.", good:"Je suis allergique to „jestem uczulony”, a à + les łączy się w aux.", m:[["J'ai allergique aux œufs.","Tu używamy être: je suis allergique (jestem uczulony)."],["Je suis allergique des œufs.","Po allergique stoi à, a à + les = aux: allergique aux œufs."],["Je suis allergique à les œufs.","à + les łączy się w jedno słowo: aux. Więc: allergique aux œufs."],["Je suis allergique les œufs.","Po allergique brakuje „aux” (à + les): allergique aux œufs."]] },
  { pl:"Smacznego!", a:"Bon appétit !", good:"Bon appétit dosłownie znaczy „dobrego apetytu”.", m:[["Bonjour !","„Bonjour” znaczy „dzień dobry”."]] },
  { pl:"Moje ulubione danie to pizza.", a:"Mon plat préféré, c'est la pizza.", good:"Plat (danie) jest rodzaju męskiego, więc mon plat préféré, a pizza jest żeńska: la pizza.", m:[["Mon dessert préféré, c'est la pizza.","„Dessert” to deser, a danie główne to „plat”."],["Ma plat préféré, c'est la pizza.","„Plat” jest rodzaju męskiego (le plat), więc mówimy mon plat."],["Mon plat préféré, c'est le pizza.","Pizza jest rodzaju żeńskiego: la pizza."],["Mon plat préféré c'est pizza.","Przed pizza brakuje rodzajnika: c'est la pizza."]] },
  { pl:"Mój ulubiony deser to jogurt.", a:"Mon dessert préféré, c'est le yaourt.", good:"Dessert jest rodzaju męskiego, więc mon dessert préféré, a jogurt to le yaourt.", m:[["Mon plat préféré, c'est le yaourt.","„Plat” to danie główne, a deser to „dessert”."],["Ma dessert préféré, c'est le yaourt.","„Dessert” jest rodzaju męskiego, więc mon dessert."],["Mon dessert préféré c'est yaourt.","Przed yaourt brakuje rodzajnika: c'est le yaourt."]] },
  { pl:"Co lubisz na stołówce?", a:"Qu'est-ce que tu aimes à la cantine ?", good:"Qu'est-ce que = co, tu aimes = lubisz, à la cantine = na stołówce.", m:[["Qu'est-ce que tu aimes à l'école ?","„À l'école” znaczy „w szkole”, a stołówka to „la cantine”."],["Qu'est-ce que tu manges à la cantine ?","„Tu manges” znaczy „jesz”, a „lubisz” to „tu aimes”."]] },
  { pl:"Co lubisz w szkole?", a:"Qu'est-ce que tu aimes à l'école ?", good:"Qu'est-ce que = co, tu aimes = lubisz, à l'école = w szkole.", m:[["Qu'est-ce que tu aimes à la cantine ?","„À la cantine” znaczy „na stołówce”, a szkoła to „l'école”."]] },
  { pl:"Wolę frytki.", a:"Je préfère les frites.", good:"Je préfère z akcentem è, bo końcówka -e jest niema. Mówiąc, co wolimy, używamy les: les frites.", m:[["J'aime les frites.","„J'aime” znaczy „lubię”, a „wolę” to „je préfère”."],["Je préfére les frites.","Uwaga na akcent: je préfère, bo końcówka -e jest niema."],["Je préfère des frites.","Mówiąc, co lubimy albo wolimy, używamy le, la, les: je préfère les frites."]] },
  { pl:"Nie lubię ryżu.", a:"Je n'aime pas le riz.", good:"Przed aime ne skraca się do n'. Po aimer zostaje le, także w przeczeniu: je n'aime pas le riz.", m:[["Je n'aime pas de riz.","Po aimer (lubić) zostaje le, la, les, także w przeczeniu: je n'aime pas le riz. „de” jest po ne… pas przy jedzeniu ilości, np. je ne mange pas de riz."],["Je aime pas le riz.","Przed samogłoską je skraca się do j', a w przeczeniu potrzebne są ne i pas: je n'aime pas."],["J'aime pas le riz.","Brakuje „ne”. Przeczenie ma dwie części: je n'aime pas."],["Je ne aime pas le riz.","Przed samogłoską ne skraca się do n': je n'aime pas."]] },
  { pl:"Uwielbiam sport.", a:"J'adore le sport.", good:"Przed adore je skraca się do j', a przed nazwą przedmiotu stoi rodzajnik: le sport.", m:[["Je adore le sport.","Przed samogłoską je skraca się do j': j'adore."],["J'adore sport.","Przed nazwą przedmiotu potrzebny jest rodzajnik: le sport."],["J'aime le sport.","„J'aime” znaczy „lubię”, a „uwielbiam” to „j'adore”."]] },
];

// ---------- lekcje (slajdy w trybie „Nauka”) ----------
// slajd: { t: tytuł, p: [akapity], table: [[nagłówki], [wiersz]...], ex: [[zdanie, tłumaczenie]], tip: wskazówka }; **pogrubienie**
const L_PART = [
  { t: "Trochę czegoś", p: ["Gdy jemy albo pijemy **trochę** czegoś (nie całość), przed nazwą jedzenia stawiamy **du, de la, de l'** albo **des**.", "Po polsku nic takiego nie dodajemy: „Jem chleb” → **Je mange du pain.**"] },
  { t: "Które słowo wybrać?", p: ["Patrzymy, jaki rodzajnik ma jedzenie:"],
    table: [["Rodzajnik", "Trochę czegoś"], ["**le** pain", "**du** pain"], ["**la** salade", "**de la** salade"], ["**l'**eau", "**de l'**eau"], ["**les** frites", "**des** frites"]],
    tip: "Najpierw przypomnij sobie, czy słowo jest z le, la, l' czy les." },
  { t: "Przykłady", ex: [["Je mange du poulet.", "Jem kurczaka."], ["Tu bois de l'eau.", "Pijesz wodę."], ["Elle mange de la salade de tomates.", "Ona je sałatkę z pomidorów."], ["Nous mangeons des pâtes.", "Jemy makaron."]] },
  { t: "Uważaj!", p: ["Nie ma „de le” ani „de les”. Zawsze **du** i **des**.", "Przed samogłoską jest **de l'**: de l'eau (a nie de la eau).", "Po **ne… pas** zostaje samo **de** – zobacz lekcję „Przeczenie”.", "Po **aimer, adorer, détester, préférer** zostaje le, la, les: **J'aime le riz.** (lubię ryż w ogóle)"] },
];
const L_NEG = [
  { t: "Ne… pas", p: ["Przeczenie ma **dwie części**: **ne** przed czasownikiem i **pas** po nim.", "Ne i pas otaczają czasownik jak kanapka."],
    ex: [["Je ne mange pas.", "Nie jem."], ["Il ne boit pas.", "On nie pije."]] },
  { t: "Po ne… pas → de", p: ["Du, de la, de l', des zamieniają się po przeczeniu w **de**. Przed samogłoską: **d'**."],
    table: [["Tak", "Nie"], ["Je mange **du** pain.", "Je ne mange pas **de** pain."], ["Je mange **de la** salade.", "Je ne mange pas **de** salade."], ["Je bois **de l'**eau.", "Je ne bois pas **d'**eau."], ["Je mange **des** frites.", "Je ne mange pas **de** frites."]] },
  { t: "Uważaj!", p: ["Nie zapominaj o **ne**: Je **ne** mange pas (a nie: Je mange pas).", "Kolejność: **ne** mange **pas** (a nie: ne pas mange).", "Po pas nie ma du ani des: pas **de** pain (a nie: pas du pain).", "Przed samogłoską: pas **d'**eau, pas **d'**œufs."] },
];
const L_CONJ = [
  { t: "Czasowniki na -er", p: ["Aimer, adorer, détester, manger mają te same końcówki: **-e, -es, -e, -ons, -ez, -ent**."],
    table: [["Osoba", "aimer (lubić)"], ["je", "**j'**aime"], ["tu", "aim**es**"], ["il / elle / on", "aim**e**"], ["nous", "aim**ons**"], ["vous", "aim**ez**"], ["ils / elles", "aim**ent**"]],
    tip: "Przed samogłoską je skraca się do j': j'aime, j'adore." },
  { t: "Préférer – uwaga na akcent", table: [["Osoba", "préférer (woleć)"], ["je", "préf**è**re"], ["tu", "préf**è**res"], ["il / elle / on", "préf**è**re"], ["nous", "préf**é**rons"], ["vous", "préf**é**rez"], ["ils / elles", "préf**è**rent"]],
    tip: "Gdy końcówki nie słychać (-e, -es, -ent), drugie e to **è**. W nous i vous to **é**." },
  { t: "Manger – nous mangeons", p: ["Manger odmienia się jak aimer, tylko przy **nous** zostaje e: **nous mangeons**.", "Bez tego e „g” czytałoby się twardo."],
    ex: [["Nous mangeons du poulet.", "Jemy kurczaka."], ["Ils mangent des frites.", "Oni jedzą frytki."]] },
  { t: "Boire – nieregularny", table: [["Osoba", "boire (pić)"], ["je", "bois"], ["tu", "bois"], ["il / elle / on", "boit"], ["nous", "**buv**ons"], ["vous", "**buv**ez"], ["ils / elles", "**boiv**ent"]],
    ex: [["Je bois de l'eau.", "Piję wodę."], ["Nous buvons de l'eau.", "Pijemy wodę."]], tip: "Boire trzeba zapamiętać: bois, bois, boit, buvons, buvez, boivent." },
];
const L_LIKE = [
  { t: "Co lubię, a czego nie", table: [["", "Zdanie", "Po polsku"], ["♥♥", "J'adore", "uwielbiam"], ["♥", "J'aime", "lubię"], ["✗", "Je n'aime pas", "nie lubię"], ["✗✗", "Je déteste", "nie znoszę"]],
    ex: [["J'adore le sport.", "Uwielbiam sport."], ["Je déteste les maths.", "Nie znoszę matematyki."]] },
  { t: "Krótki dopisek", table: [["", "Po francusku", "Po polsku"], ["♥♥", "C'est génial !", "Super!"], ["♥", "C'est bien.", "Fajnie."], ["✗", "Ce n'est pas top.", "Niezbyt."], ["✗✗", "C'est nul !", "Beznadzieja!"]] },
  { t: "Uważaj!", p: ["Po tych czasownikach zostaje **le, la, l', les**: J'aime **la** musique, Je déteste **les** maths.", "W przeczeniu też: Je n'aime pas **le** riz."] },
];

const vhint = "Napisz po francusku, razem z rodzajnikiem (le, la, l', les).";
export default {
  id: "fr-cantine",
  title: "Francuski – À l'école, à la cantine",
  subtitle: "Przedmioty, jedzenie, du/de la/des, przeczenie, odmiana, co lubię",
  lang: "fr-FR",
  accents: ["é","è","ê","à","â","ç","œ","'"],
  grading: [[95,"celujący (6)"],[85,"bardzo dobry (5)"],[75,"dobry (4)"],[50,"dostateczny (3)"],[30,"dopuszczający (2)"],[0,"niedostateczny (1)"]],
  sections: [
    { id:"subj", name:"Przedmioty", n:6, cards:true, items: vocab(SUBJ, { prefix:"vs", articles:ARTICLES, hint:vhint }) },
    { id:"food", name:"Jedzenie", n:8, cards:true, items: vocab(FOOD, { prefix:"vf", articles:ARTICLES, hint:vhint }) },
    { id:"dish", name:"Dania", n:3, cards:true, items: vocab(DISH, { prefix:"vd", articles:DART, hint:"Napisz po francusku, razem z rodzajnikiem (un, une)." }) },
    { id:"part", name:"Du, de la, des", n:12, lesson: L_PART, items: partItems },
    { id:"neg", name:"Przeczenie", n:3, lesson: L_NEG, items: negItems },
    { id:"conj", name:"Odmiana", n:8, lesson: L_CONJ, items: conj(VERBS, PERS, PLAB, { subject }) },
    { id:"like", name:"Co lubię", n:4, lesson: L_LIKE, items: likeItems },
    { id:"phr", name:"Zwroty", n:7, cards:true, items: phrases(PHR, { prefix:"f", hint:"Napisz to zdanie po francusku." }) },
  ],
};

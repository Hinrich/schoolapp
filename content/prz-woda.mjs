// Przyroda – „W wodzie”: stany skupienia (str. 101–102) i rzeki (str. 122–125)
// Pytania z wyborem odpowiedzi (ch): klika się przycisk, zamiast wpisywać.

// MC: pytanie z wyborem. wrongs = [[zła odpowiedź, dlaczego źle], ...].
// order = stała, naturalna kolejność przycisków (np. 0 °C, 50 °C, 100 °C); bez order kolejność jest losowa.
const MC = (id, q, ok, good, wrongs, o = {}) => {
  const all = [ok, ...wrongs.map(w => w[0])];
  if (o.order && (o.order.length !== all.length || !all.every(x => o.order.includes(x)))) throw new Error(`${id}: order nie pasuje do odpowiedzi`);
  return { id, q, hint: o.hint || "Wybierz poprawną odpowiedź.", a: [ok], ch: o.order || all, m: wrongs,
    good, rule: `Poprawnie: ${ok}. ${good}`, sk: o.sk || id, sl: o.sl || `${q} → ${ok}`, ...(o.order ? { fixed: true } : {}) };
};
// TF: prawda / fałsz. why = wyjaśnienie (pokazywane i przy dobrej, i przy złej odpowiedzi).
const TF = (id, q, isTrue, why) => ({
  id, q, hint: "Prawda czy fałsz?", a: [isTrue ? "Prawda" : "Fałsz"], ch: ["Prawda", "Fałsz"], fixed: true,
  m: [[isTrue ? "Fałsz" : "Prawda", why]], good: why, rule: why, sk: id, sl: `${q} → ${isTrue ? "prawda" : "fałsz"}`,
});
const BIEGI = ["w górnym", "w środkowym", "w dolnym"];
const bieg = (id, q, ok, good, why) => MC(id, q, ok, good, BIEGI.filter(b => b !== ok).map(b => [b, why[b]]), { order: BIEGI, hint: "W którym biegu rzeki?" });
const BIEG_WHY = {
  "w górnym": "W górnym biegu rzeka płynie bardzo szybko, wcina się w skały i tworzy głęboką dolinę.",
  "w środkowym": "W środkowym biegu rzeka płynie wolniej i tworzy malownicze zakola.",
  "w dolnym": "W dolnym biegu rzeka płynie bardzo wolno, osadza piasek i muł, tworząc ujście.",
};

// ---------- 1. stany skupienia (str. 101) ----------
const STANY_W = {
  "ciało stałe": "Ciało stałe (np. lód) ma stały kształt – drobiny są ściśle połączone i tylko drgają.",
  "ciecz": "Ciecz (np. woda) przyjmuje kształt naczynia – drobiny swobodnie się przemieszczają.",
  "gaz": "Gaz (np. para wodna) wypełnia całą przestrzeń – drobiny są daleko od siebie.",
};
const stan = (id, q, ok, good) => MC(id, q, ok, good, Object.keys(STANY_W).filter(x => x !== ok).map(x => [x, STANY_W[x]]), { order: Object.keys(STANY_W), hint: "Wybierz stan skupienia." });
const S1 = [
  stan("s:lod", "W jakim stanie skupienia jest lód?", "ciało stałe", "Lód to ciało stałe – ma stały kształt."),
  stan("s:woda", "W jakim stanie skupienia jest woda w szklance?", "ciecz", "Woda to ciecz – przyjmuje kształt naczynia."),
  stan("s:para", "W jakim stanie skupienia jest para wodna?", "gaz", "Para wodna to gaz."),
  stan("s:dr1", "Drobiny są ściśle połączone, ułożone w regularną strukturę i tylko nieznacznie drgają.", "ciało stałe", "Tak jest zbudowane ciało stałe – jak budowla z klocków."),
  stan("s:dr2", "Drobiny swobodnie się przemieszczają, a substancja przyjmuje kształt naczynia.", "ciecz", "Tak jest zbudowana ciecz – jak klocki wsypane do pojemnika."),
  stan("s:dr3", "Drobiny są daleko od siebie, poruszają się swobodnie i wypełniają całą dostępną przestrzeń.", "gaz", "Tak jest zbudowany gaz – jak klocki rozsypane po całym pokoju."),
  MC("s:scisk", "Który stan skupienia można ścisnąć, czyli sprężyć?", "gaz", "Gazy można ścisnąć, czyli sprężyć.",
    [["ciało stałe", "Ściśnięcie ciała stałego jest praktycznie niemożliwe."], ["ciecz", "Bardzo trudno jest ścisnąć ciecz."]], { order: ["ciało stałe", "ciecz", "gaz"] }),
  TF("s:widac", "Para wodna jest widoczna.", false, "Para wodna jest niewidoczna."),
  TF("s:drobiny", "Lód, woda i para wodna składają się z tych samych drobin.", true, "Lód, woda i para wodna składają się z tych samych drobin – różnią się tylko tym, jak są ułożone."),
  MC("s:materia", "Woda i wszystko, co nas otacza, to…", "materia", "Wszystko, co nas otacza, to materia.",
    [["model", "Model to tylko uproszczone przedstawienie, np. budowy materii."], ["stan skupienia", "Stan skupienia to postać materii: ciało stałe, ciecz albo gaz."]]),
  MC("s:atomy", "Materia składa się ze stale poruszających się drobin, czyli…", "atomów lub cząsteczek", "Materia składa się z atomów lub cząsteczek.",
    [["klocków", "Klocki to tylko porównanie, które pomaga to sobie wyobrazić."], ["kropli wody", "Krople wody też składają się z drobin – atomów lub cząsteczek."]]),
  MC("s:model", "Uproszczone przedstawienie budowy materii (np. jako klocków) nazywamy…", "modelem", "Takie przedstawienie to model – ułatwia wyobrażenie sobie budowy substancji.",
    [["materią", "Materia to wszystko, co nas otacza. Jej uproszczone przedstawienie to model."], ["stanem skupienia", "Stan skupienia to ciało stałe, ciecz albo gaz."]]),
  MC("s:trzy", "W ilu stanach skupienia występuje woda w przyrodzie?", "w trzech", "Woda występuje w trzech stanach skupienia: jako lód, woda i para wodna.",
    [["w dwóch", "Są trzy: stały (lód), ciekły (woda) i gazowy (para wodna)."], ["w czterech", "Są trzy: stały (lód), ciekły (woda) i gazowy (para wodna)."]], { order: ["w dwóch", "w trzech", "w czterech"] }),
];

// ---------- 2. przemiany wody (str. 102) ----------
const PRZ = {
  topnienie: "Topnienie to lód → woda.", krzepnięcie: "Krzepnięcie (zamarzanie) to woda → lód.",
  parowanie: "Parowanie to woda → para wodna.", skraplanie: "Skraplanie to para wodna → woda.",
  sublimacja: "Sublimacja to lód → od razu para wodna.", resublimacja: "Resublimacja to para wodna → od razu lód.",
};
const przem = (id, q, ok, wrongs, good) => MC(id, q, ok, good || PRZ[ok], wrongs.map(w => [w, PRZ[w]]), { hint: "Jak nazywa się ta przemiana?" });
const S2 = [
  przem("p:top", "lód → woda", "topnienie", ["krzepnięcie", "sublimacja", "parowanie"], "Topnienie to lód → woda. Zachodzi, gdy lód się ogrzewa i osiąga 0 °C."),
  przem("p:krz", "woda → lód", "krzepnięcie", ["topnienie", "resublimacja", "skraplanie"], "Krzepnięcie (zamarzanie) to woda → lód."),
  przem("p:par", "woda → para wodna", "parowanie", ["skraplanie", "sublimacja", "topnienie"], "Parowanie to woda → para wodna. Może zachodzić w każdej temperaturze."),
  przem("p:skr", "para wodna → woda", "skraplanie", ["parowanie", "resublimacja", "krzepnięcie"]),
  przem("p:sub", "lód → od razu para wodna", "sublimacja", ["resublimacja", "parowanie", "topnienie"]),
  przem("p:res", "para wodna → od razu lód", "resublimacja", ["sublimacja", "krzepnięcie", "skraplanie"], "Resublimacja to para wodna → od razu lód. Tak powstaje szron."),
  MC("p:wrz", "Gwałtowne parowanie całej cieczy to…", "wrzenie", "Wrzenie to szczególny rodzaj parowania – gwałtowne parowanie całej cieczy.",
    [["skraplanie", PRZ.skraplanie], ["topnienie", PRZ.topnienie], ["sublimacja", PRZ.sublimacja]]),
  MC("p:100", "W jakiej temperaturze wrze woda?", "100 °C", "Woda wrze w temperaturze 100 °C.",
    [["0 °C", "W 0 °C topnieje lód (i zamarza woda)."], ["50 °C", "Woda wrze dopiero w 100 °C."]], { order: ["0 °C", "50 °C", "100 °C"] }),
  MC("p:0", "W jakiej temperaturze topnieje lód?", "0 °C", "Lód topnieje, gdy ogrzeje się do 0 °C.",
    [["100 °C", "100 °C to temperatura wrzenia wody."], ["10 °C", "Lód topnieje już w 0 °C."]], { order: ["0 °C", "10 °C", "100 °C"] }),
  MC("p:szron", "Biały nalot z kryształków lodu, który powstaje w resublimacji, to…", "szron", "Szron powstaje, gdy para wodna z powietrza dotyka bardzo zimnej powierzchni i od razu zamienia się w kryształki lodu.",
    [["rosa", "Rosa to kropelki wody, a szron to kryształki lodu."], ["para wodna", "Para wodna jest niewidoczna. Biały nalot z lodu to szron."]]),
  MC("p:snieg", "W mroźny, suchy i słoneczny dzień śnieg znika, choć się nie topi. To…", "sublimacja", "To sublimacja – lód (śnieg) od razu zamienia się w parę wodną.",
    [["topnienie", "Przy topnieniu powstałaby woda. Tu śnieg znika bez topienia."], ["resublimacja", PRZ.resublimacja], ["parowanie", PRZ.parowanie]]),
  TF("p:kazda", "Parowanie zachodzi tylko w temperaturze 100 °C.", false, "Parowanie może zachodzić w każdej temperaturze – im cieplej, tym szybciej. W 100 °C woda wrze."),
  TF("p:zam", "Krzepnięcie to inaczej zamarzanie.", true, "Tak – krzepnięcie (zamarzanie) to przejście wody w lód."),
];

// ---------- 3. budowa rzeki (str. 122) ----------
const POJ = {
  "źródło": "Źródło to początek rzeki – tam woda podziemna wypływa na powierzchnię.",
  "ujście": "Ujście to miejsce, w którym rzeka się kończy.",
  "dopływ": "Dopływ to rzeka, która wpływa do innej rzeki.",
  "rzeka główna": "Rzeka główna uchodzi bezpośrednio do morza lub oceanu.",
  "dorzecze": "Dorzecze to obszar, z którego wody spływają do rzeki.",
  "system rzeczny": "System rzeczny to rzeka główna wraz z jej wszystkimi dopływami.",
  "zlewisko": "Zlewisko to obszar, z którego wody spływają do tego samego morza lub oceanu.",
  "potok": "Potok to mały ciek wodny w górach.",
  "strumień": "Strumień to mały ciek wodny na nizinach.",
  "dział wodny": "Dział wodny to granica między dorzeczami lub zlewiskami.",
  "koryto": "Koryto to obszar, w którym płynie rzeka.",
  "nurt": "Nurt to część wody, która płynie najszybciej.",
  "zbocze": "Zbocze to bok doliny – może być mniej lub bardziej strome.",
  "dno doliny": "Dno doliny to jej najniższa część, może być pokryte skałami.",
  "dolina rzeczna": "Dolinę rzeczną rzeka rzeźbi, wcinając się w podłoże.",
  "zakole": "Zakole to zakręt rzeki – rzeka tworzy je w środkowym biegu.",
};
const poj = (id, q, ok, wrongs) => MC(id, q, ok, POJ[ok], wrongs.map(w => [w, POJ[w]]), { hint: "Jak to się nazywa?" });
const S3 = [
  poj("r:zrodlo", "Początek rzeki – miejsce, w którym woda podziemna wypływa na powierzchnię.", "źródło", ["ujście", "dopływ", "dorzecze"]),
  poj("r:ujscie", "Miejsce, w którym rzeka się kończy, uchodząc do morza, innej rzeki, a czasem do jeziora.", "ujście", ["źródło", "dopływ", "zlewisko"]),
  poj("r:doplyw", "Rzeka, która wpływa do innej rzeki.", "dopływ", ["rzeka główna", "dorzecze", "ujście"]),
  poj("r:glowna", "Rzeka, która uchodzi bezpośrednio do morza lub oceanu.", "rzeka główna", ["dopływ", "potok", "strumień"]),
  poj("r:dorzecze", "Obszar, z którego wody powierzchniowe spływają do rzeki.", "dorzecze", ["zlewisko", "dopływ", "koryto"]),
  poj("r:system", "Rzeka główna wraz z jej wszystkimi dopływami.", "system rzeczny", ["dorzecze", "zlewisko", "dolina rzeczna"]),
  poj("r:potok", "Mały ciek wodny w górach.", "potok", ["strumień", "rzeka główna", "dopływ"]),
  poj("r:strumien", "Mały ciek wodny na nizinach.", "strumień", ["potok", "rzeka główna", "dopływ"]),
  MC("r:ciek", "Wody słodkie płynące to inaczej…", "cieki wodne", "Rzeki, potoki i strumienie to cieki wodne – wody słodkie płynące.",
    [["jeziora", "Jeziora to wody, które nie płyną."], ["tereny podmokłe", "Tereny podmokłe to wody, które nie płyną."]]),
  MC("r:najw", "Największy z cieków wodnych to…", "rzeka", "Rzeka to największy z cieków wodnych. Mniejsze to potoki i strumienie.",
    [["potok", "Potok to mniejszy ciek wodny w górach."], ["strumień", "Strumień to mniejszy ciek wodny na nizinach."]]),
];

// ---------- 4. rzeki w Polsce (str. 123) ----------
const MORZA = ["Morza Bałtyckiego", "Morza Czarnego", "Morza Północnego"];
const morze = (id, q, ok, good) => MC(id, q, ok, good, MORZA.filter(x => x !== ok).map(x => [x, good]), { order: MORZA, hint: "Wybierz morze." });
const S4 = [
  MC("w:najdl", "Najdłuższa rzeka w Polsce to…", "Wisła", "Wisła to najdłuższa rzeka w Polsce – ma ponad 1000 km.",
    [["Odra", "Odra jest długa, ale najdłuższa jest Wisła (ponad 1000 km)."], ["Warta", "Warta to dopływ Odry. Najdłuższa jest Wisła."]]),
  MC("w:km", "Jaką długość ma Wisła?", "ponad 1000 km", "Wisła ma ponad 1000 km długości.",
    [["około 100 km", "Wisła jest dużo dłuższa – ponad 1000 km."], ["około 500 km", "Wisła jest dłuższa – ponad 1000 km."]], { order: ["około 100 km", "około 500 km", "ponad 1000 km"] }),
  morze("w:wiekszosc", "Do którego morza wpada większość głównych rzek w Polsce?", "Morza Bałtyckiego", "Większość głównych rzek w Polsce wpada do Morza Bałtyckiego – należą do jego zlewiska."),
  poj("w:zlewisko", "Obszar, z którego wody wszystkich cieków spływają do tego samego morza lub oceanu.", "zlewisko", ["dorzecze", "dział wodny", "system rzeczny"]),
  poj("w:dzial", "Granica między dorzeczami lub zlewiskami.", "dział wodny", ["zlewisko", "ujście", "koryto"]),
  MC("w:dorz", "Która rzeka ma w Polsce największy obszar dorzecza?", "Wisła", "Wisła ma w Polsce największy obszar dorzecza.",
    [["Odra", "Dorzecze Odry jest duże, ale największe jest dorzecze Wisły."], ["Niemen", "W Polsce jest tylko mały skrawek dorzecza Niemna."]]),
  morze("w:odra", "Do zlewiska którego morza należy dorzecze Odry?", "Morza Bałtyckiego", "Wisła i Odra należą do zlewiska Morza Bałtyckiego."),
  morze("w:dunaj", "Do zlewiska którego morza należą dorzecza Dunaju, Dniestru i Dniepru?", "Morza Czarnego", "Dorzecza Dunaju, Dniestru i Dniepru należą do zlewiska Morza Czarnego."),
  morze("w:laba", "Do zlewiska którego morza należy dorzecze Łaby?", "Morza Północnego", "Dorzecze Łaby należy do zlewiska Morza Północnego."),
  TF("w:polnoc", "Wisła i Odra płyną głównie w kierunku północnym.", true, "Tak – Wisła i Odra płyną na północ, do Morza Bałtyckiego."),
];

// ---------- 5. nurt rzeki i dolina rzeczna (str. 124) ----------
const S5 = [
  poj("n:nurt", "Część wody w rzece, która płynie najszybciej.", "nurt", ["koryto", "ujście", "zakole"]),
  poj("n:koryto", "Obszar, w którym płynie rzeka.", "koryto", ["dorzecze", "zbocze", "nurt"]),
  poj("n:zbocze", "Bok doliny, który może być mniej lub bardziej stromy.", "zbocze", ["dno doliny", "koryto", "nurt"]),
  poj("n:dolina", "Rzeka, płynąc zgodnie ze spadkiem terenu, wcina się w podłoże i rzeźbi…", "dolina rzeczna", ["zakole", "zlewisko", "koryto"]),
  MC("n:spadek", "Gdy spadek terenu jest duży (np. w górach), to…", "nurt jest silny, a woda płynie szybko", "Duży spadek terenu = silny nurt i szybka woda.",
    [["nurt jest słaby, a woda płynie wolno", "Tak jest, gdy spadek terenu jest mały."], ["woda stoi w miejscu", "W rzece woda zawsze płynie – w górach szybko."]]),
  MC("n:prawy", "Stoisz nad rzeką i patrzysz tam, dokąd płynie woda (zgodnie z nurtem). Brzeg po twojej prawej ręce to…", "prawy brzeg", "Brzegi określamy, patrząc zgodnie z nurtem: po prawej ręce jest prawy brzeg.",
    [["lewy brzeg", "Patrząc zgodnie z nurtem, lewy brzeg jest po lewej ręce."]], { order: ["lewy brzeg", "prawy brzeg"], sk: "n:brzeg", sl: "prawy i lewy brzeg rzeki" }),
  MC("n:lewy", "Stoisz nad rzeką i patrzysz tam, dokąd płynie woda (zgodnie z nurtem). Brzeg po twojej lewej ręce to…", "lewy brzeg", "Brzegi określamy, patrząc zgodnie z nurtem: po lewej ręce jest lewy brzeg.",
    [["prawy brzeg", "Patrząc zgodnie z nurtem, prawy brzeg jest po prawej ręce."]], { order: ["lewy brzeg", "prawy brzeg"], sk: "n:brzeg", sl: "prawy i lewy brzeg rzeki" }),
  MC("n:poczym", "Po czym poznamy, w którą stronę płynie rzeka i gdzie jest jej prawy i lewy brzeg?", "po nurcie rzeki", "Obserwując nurt rzeki, określamy, w którą stronę płynie i gdzie jest prawy oraz lewy brzeg.",
    [["po kolorze wody", "Kolor wody nic nie mówi o kierunku. Patrzymy na nurt."], ["po wysokości brzegów", "Wysokość brzegów nic nie mówi o kierunku. Patrzymy na nurt."]]),
  MC("n:waz", "Jaki niejadowity wąż żyje w polskich rzekach?", "zaskroniec rybołów", "W polskich rzekach żyje zaskroniec rybołów – świetnie pływa i nurkuje.",
    [["żmija zygzakowata", "Żmija jest jadowita i nie poluje w rzekach. W rzekach żyje zaskroniec rybołów."], ["pyton", "Pytony nie żyją w Polsce. W polskich rzekach żyje zaskroniec rybołów."]]),
  TF("n:jad", "Zaskroniec rybołów jest jadowity.", false, "Zaskroniec rybołów jest niejadowity."),
  MC("n:je", "Czym żywi się głównie zaskroniec rybołów?", "rybami i kijankami żab", "Zaskroniec rybołów żywi się głównie rybami i kijankami żab – poluje w wodzie.",
    [["roślinami wodnymi", "Zaskroniec rybołów to drapieżnik – je ryby i kijanki."], ["owadami", "Zaskroniec rybołów je głównie ryby i kijanki żab."]]),
];

// ---------- 6. biegi rzeki (str. 125) ----------
const S6 = [
  bieg("b:gorny", "W którym biegu rzeka płynie bardzo szybko, wcina się w skały i tworzy głęboką dolinę?", "w górnym", BIEG_WHY["w górnym"], BIEG_WHY),
  bieg("b:srodkowy", "W którym biegu rzeka płynie wolniej i tworzy malownicze zakola?", "w środkowym", BIEG_WHY["w środkowym"], BIEG_WHY),
  bieg("b:dolny", "W którym biegu rzeka płynie bardzo wolno i osadza piasek i muł, tworząc ujście?", "w dolnym", BIEG_WHY["w dolnym"], BIEG_WHY),
  bieg("b:szybko", "W którym biegu rzeka płynie najszybciej?", "w górnym", BIEG_WHY["w górnym"], BIEG_WHY),
  MC("b:ile", "Na ile biegów możemy podzielić większość dużych rzek?", "na trzy", "Większość dużych rzek ma trzy biegi: górny, środkowy i dolny.",
    [["na dwa", "Są trzy: górny, środkowy i dolny."], ["na cztery", "Są trzy: górny, środkowy i dolny."]], { order: ["na dwa", "na trzy", "na cztery"] }),
  MC("b:zrodla", "Gdzie ma swoje źródła Wisła?", "na stokach Baraniej Góry w Beskidzie Śląskim", "Wisła ma źródła na stokach Baraniej Góry w Beskidzie Śląskim.",
    [["w Tatrach", "Wisła zaczyna się w Beskidzie Śląskim, na stokach Baraniej Góry."], ["w okolicy Gdańska", "Przy Gdańsku Wisła się kończy – tam jest jej ujście."]]),
  MC("b:uchodzi", "Gdzie uchodzi Wisła?", "do Zatoki Gdańskiej na Morzu Bałtyckim", "Wisła uchodzi do Zatoki Gdańskiej na Morzu Bałtyckim.",
    [["do Morza Czarnego", "Wisła płynie na północ – do Morza Bałtyckiego."], ["do Odry", "Wisła to rzeka główna – uchodzi prosto do morza, a nie do innej rzeki."]]),
  MC("b:miasta", "W jakiej kolejności Wisła mija miasta – od źródła do ujścia?", "Kraków → Warszawa → Toruń → Gdańsk", "Od źródła (Barania Góra) do ujścia: Kraków, Warszawa, Toruń, Gdańsk.",
    [["Gdańsk → Toruń → Warszawa → Kraków", "To kolejność od ujścia do źródła – odwrotnie."], ["Warszawa → Kraków → Gdańsk → Toruń", "Spójrz na mapę: od Baraniej Góry Wisła płynie przez Kraków, Warszawę i Toruń do Gdańska."]]),
  TF("b:dolnyszybko", "W dolnym biegu rzeka płynie najszybciej.", false, "W dolnym biegu rzeka płynie bardzo wolno. Najszybciej płynie w górnym biegu."),
];

// ---------- fiszki: pojęcie → wyjaśnienie ----------
const C = (f, b) => ({ f, b });
const K1 = [C("ciało stałe", "ma stały kształt, drobiny ściśle połączone, tylko drgają (np. lód)"), C("ciecz", "przyjmuje kształt naczynia, drobiny swobodnie się przemieszczają (np. woda)"), C("gaz", "wypełnia całą przestrzeń, można go ścisnąć (np. para wodna)"), C("materia", "woda i wszystko, co nas otacza"), C("atomy i cząsteczki", "drobiny, z których składa się materia"), C("model", "uproszczone przedstawienie, np. budowy materii")];
const K2 = [C("topnienie", "lód → woda (w 0 °C)"), C("krzepnięcie (zamarzanie)", "woda → lód"), C("parowanie", "woda → para wodna (w każdej temperaturze)"), C("skraplanie", "para wodna → woda"), C("sublimacja", "lód → od razu para wodna"), C("resublimacja", "para wodna → od razu lód"), C("wrzenie", "gwałtowne parowanie całej cieczy (w 100 °C)"), C("szron", "biały nalot z kryształków lodu (resublimacja)")];
const K3 = [C("źródło", "początek rzeki – woda podziemna wypływa na powierzchnię"), C("ujście", "miejsce, w którym rzeka się kończy (do morza, innej rzeki, czasem jeziora)"), C("dopływ", "rzeka, która wpływa do innej rzeki"), C("rzeka główna", "uchodzi bezpośrednio do morza lub oceanu"), C("dorzecze", "obszar, z którego wody powierzchniowe spływają do rzeki"), C("system rzeczny", "rzeka główna wraz z jej wszystkimi dopływami"), C("potok", "mały ciek wodny w górach"), C("strumień", "mały ciek wodny na nizinach"), C("cieki wodne", "wody słodkie płynące, np. rzeki, potoki, strumienie")];
const K4 = [C("zlewisko", "obszar, z którego wody wszystkich cieków spływają do tego samego morza lub oceanu"), C("dział wodny", "granica między dorzeczami lub zlewiskami"), C("Wisła", "najdłuższa rzeka w Polsce (ponad 1000 km), największe dorzecze"), C("zlewisko Morza Bałtyckiego", "dorzecza Wisły, Odry, rzek Przymorza i Niemna"), C("zlewisko Morza Czarnego", "dorzecza Dniestru, Dunaju i Dniepru"), C("zlewisko Morza Północnego", "dorzecze Łaby")];
const K5 = [C("nurt", "część wody, która płynie najszybciej"), C("koryto", "obszar, w którym płynie rzeka"), C("zbocze", "bok doliny, mniej lub bardziej stromy"), C("dno doliny", "najniższa część doliny, może być pokryte skałami"), C("dolina rzeczna", "rzeźbi ją rzeka, wcinając się w podłoże"), C("prawy brzeg", "po prawej ręce, gdy patrzysz zgodnie z nurtem"), C("zaskroniec rybołów", "niejadowity wąż z polskich rzek, je ryby i kijanki")];
const K6 = [C("bieg górny", "bardzo szybko, wcina się w skały, głęboka dolina"), C("bieg środkowy", "wolniej, malownicze zakola"), C("bieg dolny", "bardzo wolno, osadza piasek i muł, ujście"), C("źródła Wisły", "stoki Baraniej Góry w Beskidzie Śląskim"), C("ujście Wisły", "Zatoka Gdańska na Morzu Bałtyckim")];

// ---------- lekcje ----------
const L1 = [
  { t: "Z czego zbudowany jest świat?", p: ["Wszystko, co nas otacza, to **materia**. Składa się ze stale poruszających się drobin – **atomów lub cząsteczek**.", "Atomy możemy sobie wyobrazić jak niewidoczne klocki. Takie uproszczone przedstawienie to **model**."] },
  { t: "Trzy stany skupienia", table: [["Stan", "Drobiny", "Jak klocki…"], ["**ciało stałe** (lód)", "ściśle połączone, tylko drgają; stały kształt", "budowla z klocków"], ["**ciecz** (woda)", "swobodnie się przemieszczają; kształt naczynia", "klocki w pojemniku"], ["**gaz** (para wodna)", "daleko od siebie; wypełniają całą przestrzeń", "klocki rozsypane po pokoju"]],
    tip: "Ścisnąć da się tylko **gaz**. Ciała stałego praktycznie nie, cieczy – bardzo trudno. **Para wodna jest niewidoczna.**" },
];
const L2 = [
  { t: "Woda zmienia stan skupienia", p: ["Woda występuje w **trzech** stanach skupienia: lód, woda, para wodna. Przemiany idą parami – w jedną i w drugą stronę:"],
    table: [["W jedną stronę", "W drugą stronę"], ["**topnienie**: lód → woda", "**krzepnięcie** (zamarzanie): woda → lód"], ["**parowanie**: woda → para", "**skraplanie**: para → woda"], ["**sublimacja**: lód → od razu para", "**resublimacja**: para → od razu lód"]] },
  { t: "Warto zapamiętać", p: ["Lód topnieje w **0 °C**.", "Parowanie zachodzi w **każdej** temperaturze – im cieplej, tym szybciej.", "**Wrzenie** to gwałtowne parowanie całej cieczy – woda wrze w **100 °C**.", "Resublimacja tworzy biały nalot z kryształków lodu – **szron**.", "Gdy śnieg znika w mroźny, suchy i słoneczny dzień, choć się nie topi – to **sublimacja**."] },
];
const L3 = [
  { t: "Jak zbudowana jest rzeka?", p: ["Rzeki, potoki i strumienie to **cieki wodne** (wody słodkie płynące). Rzeka jest największa, **potok** płynie w górach, **strumień** na nizinach."],
    table: [["Pojęcie", "Co to jest?"], ["**źródło**", "początek rzeki – woda podziemna wypływa na powierzchnię"], ["**ujście**", "koniec rzeki – do morza, innej rzeki, czasem jeziora"], ["**dopływ**", "rzeka, która wpływa do innej rzeki"], ["**rzeka główna**", "uchodzi bezpośrednio do morza lub oceanu"], ["**dorzecze**", "obszar, z którego wody spływają do rzeki"], ["**system rzeczny**", "rzeka główna + wszystkie jej dopływy"]],
    tip: "Uważaj: **dopływ** to rzeka, a **dorzecze** to obszar." },
];
const L4 = [
  { t: "Rzeki w Polsce", p: ["Najdłuższa rzeka w Polsce to **Wisła** – ma ponad **1000 km** i największe dorzecze.", "Większość głównych rzek wpada do **Morza Bałtyckiego** – należą do jego **zlewiska**. Wisła i Odra płyną głównie na **północ**."],
    table: [["Pojęcie", "Co to jest?"], ["**zlewisko**", "obszar, z którego wody spływają do tego samego morza lub oceanu"], ["**dział wodny**", "granica między dorzeczami lub zlewiskami"]] },
  { t: "Zlewiska w Polsce", table: [["Zlewisko", "Dorzecza"], ["**Morza Bałtyckiego**", "Wisły, Odry, rzek Przymorza, Niemna"], ["**Morza Czarnego**", "Dniestru, Dunaju, Dniepru"], ["**Morza Północnego**", "Łaby"]], tip: "Prawie cała Polska to zlewisko **Morza Bałtyckiego**." },
];
const L5 = [
  { t: "Nurt i brzegi", p: ["**Nurt** to część wody, która płynie najszybciej. Gdy spadek terenu jest duży (np. w górach), nurt jest silny i woda płynie szybko; gdy mały – woda płynie wolniej.", "Po nurcie poznajemy, w którą stronę płynie rzeka i gdzie są brzegi: patrzymy **zgodnie z nurtem** – po prawej ręce **prawy brzeg**, po lewej **lewy brzeg**."] },
  { t: "Dolina rzeczna", p: ["Rzeka wcina się w podłoże i rzeźbi **dolinę rzeczną**."], table: [["Część doliny", "Co to jest?"], ["**koryto**", "obszar, w którym płynie rzeka"], ["**dno doliny**", "może być pokryte skałami"], ["**zbocze**", "bok doliny, mniej lub bardziej stromy"]] },
  { t: "Zaskroniec rybołów", p: ["W polskich rzekach żyje **niejadowity** wąż – **zaskroniec rybołów**. Świetnie pływa i nurkuje, poluje w wodzie.", "Je głównie **ryby i kijanki żab**. Dorasta do **150 cm**."] },
];
const L6 = [
  { t: "Trzy biegi rzeki", table: [["Bieg", "Jak płynie rzeka?"], ["**górny**", "bardzo szybko, wcina się w skały, tworzy głęboką dolinę"], ["**środkowy**", "wolniej, tworzy malownicze **zakola**"], ["**dolny**", "bardzo wolno, osadza piasek i muł, tworzy **ujście**"]], tip: "Im niżej, tym wolniej: górny – najszybciej, dolny – najwolniej." },
  { t: "Wisła", p: ["**Źródła**: na stokach **Baraniej Góry** w Beskidzie Śląskim.", "**Ujście**: do **Zatoki Gdańskiej** na Morzu Bałtyckim.", "Po drodze mija: **Kraków → Warszawa → Toruń → Gdańsk**."] },
];

export default {
  id: "prz-woda",
  order: 3,
  title: "Przyroda – W wodzie",
  subtitle: "Stany skupienia, przemiany wody, rzeki",
  lang: "pl-PL",
  accents: [],
  cardDirs: ["pojęcie → wyjaśnienie", "wyjaśnienie → pojęcie"],
  grading: [[90,"celujący (6)"],[75,"bardzo dobry (5)"],[60,"dobry (4)"],[45,"dostateczny (3)"],[30,"dopuszczający (2)"],[0,"niedostateczny (1)"]],
  sections: [
    { id:"stany", name:"Stany skupienia", n:5, cards:K1, lesson:L1, items:S1 },
    { id:"przem", name:"Przemiany wody", n:6, cards:K2, lesson:L2, items:S2 },
    { id:"budowa", name:"Budowa rzeki", n:6, cards:K3, lesson:L3, items:S3 },
    { id:"polska", name:"Rzeki w Polsce", n:5, cards:K4, lesson:L4, items:S4 },
    { id:"nurt", name:"Nurt i dolina", n:5, cards:K5, lesson:L5, items:S5 },
    { id:"biegi", name:"Biegi rzeki", n:5, cards:K6, lesson:L6, items:S6 },
  ],
};

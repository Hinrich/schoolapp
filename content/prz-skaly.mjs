// Przyroda – „Z czego jest zbudowana powierzchnia Ziemi?” (dział II „Na lądzie”, str. 60–65) + kartkówka.
// Pytania z wyborem odpowiedzi (ch). Najczęstszy błąd z kartkówki: mylenie dwóch podziałów skał –
// ze względu na spójność (lita / zwięzła / luźna) i ze względu na powstawanie (magmowa / osadowa / przeobrażona).
// Dlatego pytania o jeden podział mają wśród odpowiedzi prawdziwą cechę z drugiego podziału, z wyjaśnieniem.
// Skały przeobrażone nie są opisane w podręczniku, ale były na kartkówce – tylko podstawy (marmur).

const MC = (id, q, ok, good, wrongs, o = {}) => {
  const all = [ok, ...wrongs.map(w => w[0])];
  if (o.order && (o.order.length !== all.length || !all.every(x => o.order.includes(x)))) throw new Error(`${id}: order nie pasuje do odpowiedzi`);
  return { id, q, hint: o.hint || "Wybierz poprawną odpowiedź.", a: [ok], ch: o.order || all, m: wrongs,
    good, rule: `Poprawnie: ${ok}. ${good}`, sk: o.sk || id, sl: o.sl || `${q} → ${ok}`, ...(o.order ? { fixed: true } : {}) };
};
const TF = (id, q, isTrue, why) => ({
  id, q, hint: "Prawda czy fałsz?", a: [isTrue ? "Prawda" : "Fałsz"], ch: ["Prawda", "Fałsz"], fixed: true,
  m: [[isTrue ? "Fałsz" : "Prawda", why]], good: why, rule: why, sk: id, sl: `${q} → ${isTrue ? "prawda" : "fałsz"}`,
});
const cap = s => s[0].toUpperCase() + s.slice(1);
// „jest skałą …” – narzędnik: lita → litą, luźna (sypka) → luźną
const ins = s => s.replace(" (sypka)", "").replace(/a$/, "ą");

// ---------- skały: dane z tabel na str. 63–65 ----------
// sp = spójność (budowa), pow = powstawanie; spWhy/powWhy – dlaczego; desc – właściwości; where – występowanie; use – zastosowanie
const R = {
  granit: { sp: "lita", pow: "magmowa",
    spWhy: "Granit to skała lita – minerały są bardzo mocno połączone, do skruszenia trzeba narzędzi.",
    powWhy: "Granit powstał ze stygnącej magmy – to skała magmowa.",
    desc: "Granit jest szary lub różowy, twardy, odporny na ścieranie i wodę, ma błyszczące minerały.",
    where: "Granit występuje w górach: w Sudetach i Tatrach.", use: "Z granitu robi się pomniki, nagrobki i krawężniki." },
  bazalt: { pow: "magmowa", powWhy: "Bazalt powstał ze stygnącej magmy lub lawy – to skała magmowa." },
  wapień: { sp: "lita", pow: "osadowa",
    spWhy: "Wapień to skała lita – minerały są mocno połączone, do skruszenia trzeba narzędzi.",
    powWhy: "Wapień powstał z muszli i szkieletów organizmów na dnie morza – to skała osadowa.",
    desc: "Wapień jest jasny (biały lub szary), dość miękki i powoli rozpuszcza się w wodzie z dwutlenkiem węgla.",
    where: "Wapień występuje w południowej Polsce: na Wyżynie Krakowsko-Częstochowskiej i w Górach Świętokrzyskich.", use: "Z wapienia produkuje się cement." },
  "węgiel kamienny": { sp: "zwięzła", pow: "osadowa",
    spWhy: "Węgiel kamienny to skała zwięzła – minerały są sklejone, ale węgiel jest kruchy.",
    powWhy: "Węgiel kamienny powstał ze szczątków roślin (paproci i skrzypów) przygniecionych kolejnymi warstwami – to skała osadowa pochodzenia roślinnego.",
    desc: "Węgiel kamienny jest czarny, kruchy i palny.",
    where: "Węgiel kamienny występuje w południowej Polsce: na Górnym Śląsku i w Zagłębiu Lubelskim.", use: "Węgiel spalamy, żeby mieć energię (ciepło), i używamy go w filtrach do wody." },
  less: { sp: "zwięzła", pow: "osadowa",
    spWhy: "Less to skała zwięzła – jest sklejony, ale miękki i kruchy.",
    powWhy: "Less to skała osadowa – jest zbudowany z bardzo drobnego pyłu.",
    desc: "Less jest żółtawy, drobny jak pył, nasiąka wodą i wtedy się osuwa.",
    where: "Less występuje w południowo-wschodniej Polsce: na Wyżynie Lubelskiej i w okolicach Sandomierza." },
  glina: { sp: "zwięzła", pow: "osadowa",
    spWhy: "Glina to skała zwięzła – minerały są sklejone, a pod naciskiem glina się ugniata.",
    powWhy: "Glinę pozostawił topniejący lodowiec – to skała osadowa.",
    desc: "Glina jest brunatna lub czerwonawa, nasiąka wodą i staje się plastyczna, nie przepuszcza wody.",
    where: "Glina występuje w środkowej Polsce, na nizinach.", use: "Z gliny wyrabia się cegły i naczynia." },
  piasek: { sp: "luźna (sypka)", pow: "osadowa",
    spWhy: "Piasek to skała luźna (sypka) – ziarna nie są połączone, można je przesypać między palcami.",
    powWhy: "Piasek pozostawił topniejący lodowiec – to skała osadowa.",
    desc: "Piasek jest żółty lub szary, sypki i łatwo przepuszcza wodę.",
    where: "Piasek występuje w całej Polsce, głównie na nizinach i w dolinach rzek.", use: "Piasek jest potrzebny do produkcji szkła i betonu." },
  żwir: { sp: "luźna (sypka)", pow: "osadowa",
    spWhy: "Żwir to skała luźna (sypka) – ziarna nie są ze sobą połączone.",
    powWhy: "Żwir pozostawił topniejący lodowiec – to skała osadowa." },
  torf: { sp: "luźna (sypka)", pow: "osadowa",
    spWhy: "Torf to skała luźna – jego kawałki nie są ze sobą połączone.",
    powWhy: "Torf to skała osadowa pochodzenia roślinnego – powstał ze szczątków roślin.",
    desc: "Torf jest ciemnobrunatny lub czarny, lekki, nasiąka wodą i pęcznieje.",
    where: "Torf występuje na nizinach, na terenach podmokłych i bagiennych.", use: "Torf spalamy dla energii; jest też w podłożach ogrodniczych, w lecznictwie i kosmetyce." },
  marmur: { pow: "przeobrażona", powWhy: "Marmur powstał z wapienia, który w głębi Ziemi przekształciła wysoka temperatura i ciśnienie – to skała przeobrażona." },
};
const SP = ["lita", "zwięzła", "luźna (sypka)"];
const POW = ["magmowa", "osadowa", "przeobrażona"];
const POW_WHY = {
  magmowa: "Skały magmowe powstają ze stygnącej magmy lub lawy (granit, bazalt).",
  osadowa: "Skały osadowe powstają z osadów: szczątków roślin, muszli i szkieletów albo z gliny, piasku i żwiru zostawionych przez lodowiec.",
  przeobrażona: "Skały przeobrażone powstają z innych skał przekształconych w głębi Ziemi przez wysoką temperaturę i ciśnienie (np. marmur).",
};

// Spójność: lita / zwięzła / luźna + pułapka: prawdziwe pochodzenie skały (inny podział).
const spQ = name => {
  const r = R[name], trap = r.pow;
  return MC(`sp:${name}`, `${cap(name)} – jaka to skała ze względu na budowę (spójność)?`, r.sp, r.spWhy,
    [...SP.filter(x => x !== r.sp).map(x => [x, r.spWhy]),
     [trap, `${cap(name)} rzeczywiście jest skałą ${ins(trap)}, ale to podział ze względu na powstawanie. Tu pytamy o budowę (spójność): lita, zwięzła czy luźna? ${r.spWhy}`]],
    { order: [...SP, trap], hint: "Lita, zwięzła czy luźna? Chodzi o to, jak mocno połączone są minerały.", sl: `${name} → ${r.sp}` });
};
// Powstawanie: magmowa / osadowa / przeobrażona + pułapka: spójność skały (inny podział), jeśli ją znamy.
const powQ = name => {
  const r = R[name], trap = r.sp;
  const wr = POW.filter(x => x !== r.pow).map(x => [x, `${r.powWhy} ${POW_WHY[x]}`]);
  if (trap) wr.push([trap, `${cap(name)} rzeczywiście jest skałą ${ins(trap)}, ale to podział ze względu na budowę (spójność). Tu pytamy, jak skała powstała: magmowa, osadowa czy przeobrażona? ${r.powWhy}`]);
  return MC(`pow:${name}`, `${cap(name)} – jaka to skała ze względu na powstawanie?`, r.pow, r.powWhy, wr,
    { order: trap ? [...POW, trap] : POW, hint: "Magmowa, osadowa czy przeobrażona? Chodzi o to, jak skała powstała.", sl: `${name} → ${r.pow}` });
};
// Która skała? – złe odpowiedzi wyjaśnia opis tej skały (pole f: desc, where albo use).
const rockQ = (id, q, ok, wrongs, f, hint) => MC(id, q, ok, R[ok][f], wrongs.map(w => [w, R[w][f]]), { hint: hint || "Która to skała?" });

// ---------- 1. litosfera, skały i minerały (str. 60–62) ----------
const S1 = [
  MC("l:lito", "Zewnętrzna warstwa Ziemi zbudowana ze skał to…", "litosfera", "Litosfera to zewnętrzna warstwa Ziemi zbudowana ze skał.",
    [["magma", "Magma to roztopione skały głęboko pod powierzchnią Ziemi."], ["gleba", "Gleba leży na powierzchni litosfery, ale to nie skała."]]),
  MC("l:skorupa", "Twarda, skalna powłoka Ziemi, po której chodzisz, to…", "skorupa ziemska", "Powierzchnia, po której chodzisz, to skorupa ziemska – wchodzi w skład litosfery.",
    [["magma", "Magma jest głęboko pod powierzchnią i jest płynna, a nie twarda."], ["geoda", "Geoda to skała z kryształami w środku."]]),
  MC("l:tworza", "Litosferę tworzą…", "skały i minerały", "Litosferę tworzą skały i minerały.",
    [["gleba i rośliny", "Gleba i rośliny są na powierzchni litosfery, ale jej nie tworzą."], ["woda i powietrze", "Woda leży na powierzchni litosfery, a powietrze jest nad nią."]]),
  TF("l:dno", "Litosfera występuje tylko na lądach.", false, "Litosfera występuje na lądach i buduje też dno oceanów."),
  TF("l:czlowiek", "Budynki i drogi to elementy stworzone przez człowieka na powierzchni litosfery.", true, "Tak – na powierzchni litosfery są gleba, roślinność, woda i elementy stworzone przez człowieka, np. budynki i drogi."),
  MC("l:skala", "Skupisko minerałów, które powstało w sposób naturalny, bez udziału człowieka, to…", "skała", "Skała to skupisko minerałów, które powstało w sposób naturalny, bez udziału człowieka.",
    [["minerał", "Minerał to jedna naturalna substancja. Skała to skupisko wielu minerałów."], ["cegła", "Cegłę robi człowiek z gliny – to nie jest skała."]]),
  MC("l:mineral", "Naturalne substancje powstałe w przyrodzie, z których drobnych kryształów składa się większość skał, to…", "minerały", "Większość skał składa się z drobnych kryształów minerałów.",
    [["skały", "Skały składają się z minerałów – to minerały są „cegiełkami”."], ["osady", "Osady to np. muszle czy piasek, z których powstają skały osadowe."]]),
  MC("l:skalotw", "Minerały, z których powstała większość skał na Ziemi, to…", "minerały skałotwórcze", "Minerały skałotwórcze to minerały, z których powstała większość skał na Ziemi.",
    [["kamienie szlachetne", "Kamienie szlachetne są rzadkie. Skały tworzą częste minerały skałotwórcze."], ["geody", "Geoda to skała z kryształami w środku."]]),
  MC("l:szlach", "Rzadkie, piękne minerały, np. diament, rubin i szmaragd, to…", "kamienie szlachetne", "Diament, rubin i szmaragd to kamienie szlachetne – po oszlifowaniu robi się z nich biżuterię.",
    [["minerały skałotwórcze", "Minerały skałotwórcze są częste i budują skały, np. granit."], ["skały magmowe", "Skały magmowe to np. granit i bazalt."]]),
  MC("l:geoda", "Zwykła z zewnątrz skała, która w środku ma pustą przestrzeń pełną błyszczących kryształów, to…", "geoda", "To geoda – np. geoda z kryształami ametystu.",
    [["granit", "W granicie widać małe kryształy, ale w środku nie ma pustej przestrzeni."], ["torf", "Torf to skała luźna pochodzenia roślinnego, bez kryształów."]]),
  MC("l:krysztaly", "W której skale gołym okiem widać małe kryształy minerałów skałotwórczych?", "w granicie", "W granicie widać minerały, z których składa się ta skała.",
    [["w glinie", "Glina jest gładka i miękka – kryształów nie widać."], ["w torfie", "Torf powstał z roślin – nie ma w nim kryształów."]]),
  TF("l:gory", "Najwięcej rodzajów skał można spotkać w górach i na wyżynach.", true, "Tak – najwięcej rodzajów skał jest w górach i na wyżynach."),
];

// ---------- 2. skały lite, zwięzłe i luźne (str. 62) ----------
const S2 = [
  ...["granit", "wapień", "węgiel kamienny", "less", "glina", "piasek", "żwir", "torf"].map(spQ),
  MC("z:lite", "Minerały są ze sobą bardzo mocno połączone, a żeby je skruszyć, trzeba użyć narzędzi. To skały…", "lite", "Tak wyglądają skały lite, np. granit i wapień.",
    [["zwięzłe", "W skałach zwięzłych minerały są sklejone, ale pod naciskiem kruszą się i ugniatają."], ["luźne (sypkie)", "W skałach luźnych minerały nie są połączone – można je przesypać między palcami."]],
    { order: ["lite", "zwięzłe", "luźne (sypkie)"], hint: "Lite, zwięzłe czy luźne?" }),
  MC("z:zwiezle", "Minerały są ze sobą sklejone, ale pod wpływem nacisku kruszą się i ugniatają. To skały…", "zwięzłe", "Tak wyglądają skały zwięzłe, np. glina, less i węgiel kamienny.",
    [["lite", "W skałach litych minerały są bardzo mocno połączone – trzeba narzędzi."], ["luźne (sypkie)", "W skałach luźnych minerały nie są połączone – można je przesypać między palcami."]],
    { order: ["lite", "zwięzłe", "luźne (sypkie)"], hint: "Lite, zwięzłe czy luźne?" }),
  MC("z:luzne", "Minerały nie są ze sobą połączone, a ziarna można przesypać między palcami. To skały…", "luźne (sypkie)", "Tak wyglądają skały luźne (sypkie), np. piasek, żwir i torf.",
    [["lite", "W skałach litych minerały są bardzo mocno połączone – trzeba narzędzi."], ["zwięzłe", "W skałach zwięzłych minerały są sklejone, ale pod naciskiem kruszą się i ugniatają."]],
    { order: ["lite", "zwięzłe", "luźne (sypkie)"], hint: "Lite, zwięzłe czy luźne?" }),
  MC("z:podzial", "Na skały lite, zwięzłe i luźne dzielimy skały ze względu na…", "spójność (jak mocno połączone są minerały)", "Podział na lite, zwięzłe i luźne jest ze względu na spójność – trwałość połączenia minerałów.",
    [["powstawanie", "Ze względu na powstawanie dzielimy skały na magmowe, osadowe i przeobrażone."], ["barwę", "Barwa to jedna z cech skały, ale nie dzielimy według niej skał na grupy."]]),
];

// ---------- 3. powstawanie skał (str. 63) ----------
const S3 = [
  ...["granit", "bazalt", "wapień", "węgiel kamienny", "glina", "piasek", "żwir", "less", "torf", "marmur"].map(powQ),
  MC("p:magma", "Roztopione skały w płynnej postaci, głęboko pod powierzchnią Ziemi, to…", "magma", "Głęboko pod powierzchnią jest tak gorąco, że skały się roztapiają i powstaje magma.",
    [["lawa", "Lawa to magma, która wydostała się na powierzchnię."], ["glina", "Glina to skała osadowa zostawiona przez lodowiec."]]),
  MC("p:lawa", "Magma, która wydostała się na powierzchnię Ziemi, to…", "lawa", "Magma wydostająca się na powierzchnię to lawa.",
    [["skorupa ziemska", "Skorupa ziemska to twarda powłoka Ziemi."], ["less", "Less to skała osadowa drobna jak pył."]]),
  MC("p:wegiel", "Z czego powstał węgiel kamienny?", "ze szczątków roślin (paproci i skrzypów)", R["węgiel kamienny"].powWhy,
    [["z muszli i szkieletów na dnie morza", "Tak powstał wapień."], ["ze stygnącej magmy", "Tak powstały granit i bazalt."]]),
  MC("p:wapien", "Z czego powstał wapień?", "z muszli i szkieletów organizmów na dnie morza", R["wapień"].powWhy,
    [["ze szczątków roślin", "Tak powstały węgiel kamienny i torf."], ["ze stygnącej lawy", "Tak powstały skały magmowe, np. bazalt."]]),
  MC("p:lodowiec", "Co pozostawił po sobie topniejący lodowiec?", "glinę, piasek i żwir", "Topniejący lód pozostawił warstwę gliny, piasku i żwiru – to skały osadowe.",
    [["granit i bazalt", "Granit i bazalt powstały ze stygnącej magmy."], ["węgiel kamienny", "Węgiel kamienny powstał ze szczątków roślin."]]),
  MC("p:przeob", "Skały, które powstały z innych skał przekształconych w głębi Ziemi przez wysoką temperaturę i ciśnienie, to skały…", "przeobrażone", POW_WHY.przeobrażona,
    [["magmowe", POW_WHY.magmowa], ["osadowe", POW_WHY.osadowa]], { order: ["magmowe", "osadowe", "przeobrażone"] }),
  MC("p:podzial", "Na skały magmowe, osadowe i przeobrażone dzielimy skały ze względu na…", "powstawanie", "Podział na magmowe, osadowe i przeobrażone jest ze względu na to, jak skały powstały.",
    [["spójność", "Ze względu na spójność dzielimy skały na lite, zwięzłe i luźne."], ["twardość", "Twardość to jedna z cech skały, ale nie dzielimy według niej skał na grupy."]]),
];

// ---------- 4. właściwości skał (str. 62, 64–65) ----------
const CECHY = {
  "barwa": "Barwa to kolor skały – czy jest jednolita, czy wielokolorowa.",
  "połysk": "Połysk mówi, czy skała się błyszczy, czy jest matowa.",
  "spójność": "Spójność mówi, czy skała łatwo się kruszy, czy jest trudna do pokruszenia.",
  "twardość": "Twardość sprawdzamy, próbując zarysować skałę paznokciem lub igłą.",
  "odporność na działanie wody": "Odporność na działanie wody mówi, czy skała pod wpływem wody zmienia swoje właściwości.",
};
const cecha = (id, q, ok) => MC(id, q, ok, CECHY[ok], Object.keys(CECHY).filter(x => x !== ok).slice(0, 3).map(x => [x, CECHY[x]]), { hint: "Jaka to cecha skały?" });
const S4 = [
  cecha("w:polysk", "Czy skała się błyszczy, czy jest matowa?", "połysk"),
  cecha("w:spoj", "Czy skała łatwo się kruszy, czy jej składniki są mocno połączone?", "spójność"),
  cecha("w:tward", "Czy skałę da się zarysować paznokciem lub igłą?", "twardość"),
  cecha("w:woda", "Czy skała pod wpływem wody zmienia swoje właściwości?", "odporność na działanie wody"),
  MC("w:odporna", "Skała odporna na działanie wody…", "nie chłonie wody i pozostaje twarda", "Skały odporne nie nasiąkają wodą i pozostają twarde.",
    [["chłonie wodę i staje się miękka", "Tak zachowują się skały mało odporne na działanie wody, np. glina."], ["rozpuszcza się w każdej wodzie", "Skała odporna na wodę nie zmienia się pod jej wpływem."]]),
  rockQ("w:palna", "Która skała jest czarna, krucha i palna?", "węgiel kamienny", ["granit", "glina", "piasek"], "desc"),
  rockQ("w:plast", "Która skała nasiąka wodą, staje się plastyczna i nie przepuszcza wody?", "glina", ["piasek", "granit", "węgiel kamienny"], "desc"),
  rockQ("w:przep", "Która skała jest sypka i łatwo przepuszcza wodę?", "piasek", ["glina", "less", "wapień"], "desc"),
  rockQ("w:pyl", "Która skała jest żółtawa, drobna jak pył, a gdy nasiąknie wodą, osuwa się?", "less", ["piasek", "glina", "torf"], "desc"),
  rockQ("w:pecz", "Która skała jest lekka, ciemnobrunatna i pęcznieje, gdy nasiąknie wodą?", "torf", ["węgiel kamienny", "glina", "less"], "desc"),
  rockQ("w:rozp", "Która skała jest jasna i powoli rozpuszcza się w wodzie z dwutlenkiem węgla?", "wapień", ["granit", "piasek", "less"], "desc"),
  rockQ("w:twarda", "Która skała jest twarda, odporna na ścieranie i ma błyszczące minerały?", "granit", ["wapień", "węgiel kamienny", "glina"], "desc"),
];

// ---------- 5. skały w Polsce (str. 64–65) ----------
const S5 = [
  rockQ("g:granit", "Która skała występuje w górach: w Sudetach i Tatrach?", "granit", ["wapień", "less", "torf"], "where", "Gdzie występuje ta skała?"),
  rockQ("g:wapien", "Która skała występuje na Wyżynie Krakowsko-Częstochowskiej i w Górach Świętokrzyskich?", "wapień", ["granit", "glina", "torf"], "where", "Gdzie występuje ta skała?"),
  rockQ("g:wegiel", "Która skała występuje na Górnym Śląsku i w Zagłębiu Lubelskim?", "węgiel kamienny", ["less", "granit", "piasek"], "where", "Gdzie występuje ta skała?"),
  rockQ("g:less", "Która skała występuje na Wyżynie Lubelskiej i w okolicach Sandomierza?", "less", ["wapień", "glina", "granit"], "where", "Gdzie występuje ta skała?"),
  rockQ("g:piasek", "Która skała występuje w całej Polsce, głównie na nizinach i w dolinach rzek?", "piasek", ["granit", "less", "węgiel kamienny"], "where", "Gdzie występuje ta skała?"),
  rockQ("g:glina", "Która skała występuje w środkowej Polsce, na nizinach?", "glina", ["granit", "wapień", "less"], "where", "Gdzie występuje ta skała?"),
  rockQ("g:torf", "Która skała występuje na terenach podmokłych i bagiennych?", "torf", ["granit", "wapień", "węgiel kamienny"], "where", "Gdzie występuje ta skała?"),
  MC("g:gdzieg", "Gdzie w Polsce występuje granit?", "w górach (Sudety, Tatry)", R.granit.where,
    [["na nizinach w środkowej Polsce", R.glina.where], ["na terenach bagiennych", R.torf.where]]),
];

// ---------- 6. zastosowanie skał (str. 65) ----------
const S6 = [
  rockQ("u:cegly", "Z której skały wyrabia się cegły i naczynia?", "glina", ["piasek", "wapień", "granit"], "use", "Do czego używamy tej skały?"),
  rockQ("u:szklo", "Która skała jest potrzebna do produkcji szkła i betonu?", "piasek", ["glina", "granit", "torf"], "use", "Do czego używamy tej skały?"),
  rockQ("u:cement", "Z której skały produkuje się cement?", "wapień", ["granit", "glina", "piasek"], "use", "Do czego używamy tej skały?"),
  rockQ("u:pomnik", "Z której skały robi się pomniki, nagrobki i krawężniki?", "granit", ["wapień", "glina", "piasek"], "use", "Do czego używamy tej skały?"),
  rockQ("u:filtr", "Która skała jest używana w filtrach do wody?", "węgiel kamienny", ["glina", "granit", "wapień"], "use", "Do czego używamy tej skały?"),
  rockQ("u:ogrod", "Która skała jest składnikiem podłoży ogrodniczych i jest używana w lecznictwie i kosmetyce?", "torf", ["piasek", "glina", "granit"], "use", "Do czego używamy tej skały?"),
  MC("u:energia", "Ze spalania których skał uzyskujemy energię, np. ciepło?", "węgla i torfu", "Ze spalania węgla i torfu uzyskujemy energię, np. ciepło.",
    [["granitu i wapienia", "Granit i wapień się nie palą – robi się z nich pomniki i cement."], ["piasku i gliny", "Piasek i glina się nie palą – robi się z nich szkło, beton i cegły."]]),
  MC("u:glina2", "Co wyrabia się z gliny?", "cegły i naczynia", R.glina.use,
    [["cement", R["wapień"].use], ["szkło i beton", R.piasek.use]]),
  MC("u:wapien2", "Co produkuje się z wapienia?", "cement", R["wapień"].use,
    [["cegły", R.glina.use], ["szkło", R.piasek.use]]),
  MC("u:granit2", "Co robi się z granitu?", "pomniki, nagrobki i krawężniki", R.granit.use,
    [["cegły i naczynia", R.glina.use], ["filtry do wody", "W filtrach do wody używa się węgla."]]),
];

// ---------- fiszki: pojęcie → wyjaśnienie ----------
const C = (f, b) => ({ f, b });
const K1 = [C("litosfera", "zewnętrzna warstwa Ziemi zbudowana ze skał; na lądach i na dnie oceanów"), C("skorupa ziemska", "twarda, skalna powłoka Ziemi, po której chodzisz"), C("skała", "skupisko minerałów, które powstało naturalnie, bez udziału człowieka"), C("minerały", "naturalne substancje; z ich drobnych kryształów składa się większość skał"), C("minerały skałotwórcze", "minerały, z których powstała większość skał na Ziemi"), C("kamienie szlachetne", "rzadkie, piękne minerały: diament, rubin, szmaragd"), C("geoda", "skała z pustą przestrzenią wypełnioną kryształami")];
const K2 = [C("skały lite", "minerały bardzo mocno połączone, do skruszenia trzeba narzędzi (granit, wapień)"), C("skały zwięzłe", "minerały sklejone, pod naciskiem kruszą się i ugniatają (glina, less, węgiel kamienny)"), C("skały luźne (sypkie)", "minerały niepołączone, można je przesypać między palcami (piasek, żwir, torf)"), C("podział ze względu na spójność", "lite, zwięzłe, luźne")];
const K3 = [C("skały magmowe", "ze stygnącej magmy lub lawy (granit, bazalt)"), C("skały osadowe", "z osadów: roślin, muszli, lub z gliny, piasku i żwiru po lodowcu"), C("skały przeobrażone", "z innych skał przekształconych przez wysoką temperaturę i ciśnienie (marmur)"), C("magma", "roztopione skały głęboko pod powierzchnią Ziemi"), C("lawa", "magma, która wydostała się na powierzchnię"), C("podział ze względu na powstawanie", "magmowe, osadowe, przeobrażone")];
const K4 = [C("granit", "szary lub różowy, twardy, odporny na wodę, błyszczące minerały"), C("wapień", "jasny, dość miękki, rozpuszcza się w wodzie z dwutlenkiem węgla"), C("węgiel kamienny", "czarny, kruchy, palny"), C("less", "żółtawy, drobny jak pył, nasiąka wodą i się osuwa"), C("piasek", "żółty lub szary, sypki, łatwo przepuszcza wodę"), C("glina", "brunatna, nasiąka wodą i staje się plastyczna, nie przepuszcza wody"), C("torf", "ciemnobrunatny, lekki, nasiąka wodą i pęcznieje"), C("twardość", "sprawdzamy, próbując zarysować skałę paznokciem lub igłą")];
const K5 = [C("granit", "góry: Sudety, Tatry"), C("wapień", "Wyżyna Krakowsko-Częstochowska, Góry Świętokrzyskie"), C("węgiel kamienny", "Górny Śląsk, Zagłębie Lubelskie"), C("less", "Wyżyna Lubelska, okolice Sandomierza"), C("piasek", "cała Polska, głównie niziny i doliny rzek"), C("glina", "środkowa Polska, niziny"), C("torf", "tereny podmokłe i bagienne")];
const K6 = [C("glina", "cegły i naczynia"), C("piasek", "szkło i beton"), C("wapień", "cement"), C("granit", "pomniki, nagrobki, krawężniki"), C("węgiel kamienny", "energia (ciepło) i filtry do wody"), C("torf", "energia, podłoża ogrodnicze, lecznictwo, kosmetyka")];

// ---------- lekcje ----------
const DWA = { t: "Uwaga: dwa różne podziały!", table: [["Pytanie", "Odpowiedzi"], ["Jaka to skała ze względu na **budowę (spójność)**?", "**lita / zwięzła / luźna**"], ["Jaka to skała ze względu na **powstawanie**?", "**magmowa / osadowa / przeobrażona**"]],
  tip: "Glina jest i **zwięzła**, i **osadowa** – to dwie różne odpowiedzi na dwa różne pytania. Czytaj uważnie, o który podział pytają!" };
const L1 = [
  { t: "Powierzchnia Ziemi", p: ["Ziemia składa się z wielu warstw. Powierzchnia, po której chodzisz, to **skorupa ziemska** – twarda, skalna powłoka.", "**Litosfera** to zewnętrzna warstwa Ziemi zbudowana ze skał. Tworzą ją **skały i minerały**. Jest na lądach i buduje też **dno oceanów**.", "Na powierzchni litosfery są gleba, roślinność, woda, a także budynki i drogi."] },
  { t: "Skały i minerały", table: [["Pojęcie", "Co to jest?"], ["**skała**", "skupisko minerałów, powstałe naturalnie, bez udziału człowieka"], ["**minerały**", "naturalne substancje – z ich kryształków składa się większość skał"], ["**minerały skałotwórcze**", "z nich powstała większość skał (widać je np. w granicie)"], ["**kamienie szlachetne**", "rzadkie i piękne: diament, rubin, szmaragd"], ["**geoda**", "skała z pustą przestrzenią pełną kryształów"]] },
];
const L2 = [
  { t: "Lite, zwięzłe, luźne", p: ["Ze względu na **spójność** (jak mocno połączone są minerały) dzielimy skały na trzy grupy:"],
    table: [["Grupa", "Minerały…", "Przykłady"], ["**lite**", "bardzo mocno połączone – trzeba narzędzi", "granit, wapień"], ["**zwięzłe**", "sklejone, ale pod naciskiem kruszą się i ugniatają", "glina, less, węgiel kamienny"], ["**luźne (sypkie)**", "niepołączone – przesypiesz je między palcami", "piasek, żwir, torf"]] },
  DWA,
];
const L3 = [
  { t: "Jak powstały skały?", table: [["Rodzaj", "Jak powstały?", "Przykłady"], ["**magmowe**", "ze stygnącej **magmy** lub **lawy**", "granit, bazalt"], ["**osadowe**", "z osadów: szczątków roślin, muszli i szkieletów, z gliny, piasku i żwiru po lodowcu", "węgiel kamienny, wapień, glina, piasek, żwir, less, torf"], ["**przeobrażone**", "z innych skał przekształconych przez wysoką temperaturę i ciśnienie w głębi Ziemi", "marmur (z wapienia)"]] },
  { t: "Historia skał w Polsce", p: ["**Magma** to roztopione skały głęboko pod ziemią. Gdy wydostaje się na powierzchnię, to **lawa**. Stygnąc, zamieniają się w **granit** i **bazalt**.", "Z paproci i skrzypów przygniecionych kolejnymi warstwami powstał **węgiel kamienny**.", "Z muszli i szkieletów na dnie morza powstał **wapień**.", "Topniejący **lodowiec** zostawił **glinę, piasek i żwir**."] },
  DWA,
];
const L4 = [
  { t: "Cechy skał", table: [["Cecha", "Co sprawdzamy?"], ["**barwa**", "jaki kolor, jednolita czy wielokolorowa"], ["**połysk**", "błyszczy się czy jest matowa"], ["**spójność**", "łatwo się kruszy czy trudno"], ["**twardość**", "czy da się zarysować paznokciem lub igłą"], ["**odporność na działanie wody**", "czy pod wpływem wody zmienia właściwości"]],
    tip: "Skały **odporne** na wodę nie nasiąkają i są twarde. **Mało odporne** chłoną wodę i stają się miękkie, plastyczne albo się rozpadają." },
  { t: "Po czym poznać skałę?", table: [["Skała", "Wygląd i cechy"], ["**granit**", "szary lub różowy, twardy, błyszczące minerały"], ["**wapień**", "jasny, dość miękki, rozpuszcza się w wodzie z dwutlenkiem węgla"], ["**węgiel kamienny**", "czarny, kruchy, **palny**"], ["**less**", "żółtawy, drobny jak pył, po nasiąknięciu się **osuwa**"], ["**piasek**", "sypki, łatwo **przepuszcza** wodę"], ["**glina**", "nasiąka i staje się **plastyczna**, nie przepuszcza wody"], ["**torf**", "lekki, ciemny, po nasiąknięciu **pęcznieje**"]] },
];
const L5 = [
  { t: "Gdzie w Polsce?", table: [["Skała", "Gdzie występuje?"], ["**granit**", "góry: Sudety, Tatry"], ["**wapień**", "Wyżyna Krakowsko-Częstochowska, Góry Świętokrzyskie"], ["**węgiel kamienny**", "Górny Śląsk, Zagłębie Lubelskie"], ["**less**", "Wyżyna Lubelska, okolice Sandomierza"], ["**piasek**", "cała Polska, głównie niziny i doliny rzek"], ["**glina**", "środkowa Polska, niziny"], ["**torf**", "tereny podmokłe i bagienne"]],
    tip: "Najwięcej rodzajów skał jest w **górach i na wyżynach**." },
];
const L6 = [
  { t: "Do czego używamy skał?", table: [["Skała", "Co z niej mamy?"], ["**glina**", "cegły i naczynia"], ["**piasek**", "szkło i beton"], ["**wapień**", "cement"], ["**granit**", "pomniki, nagrobki, krawężniki"], ["**węgiel kamienny**", "energia (ciepło), filtry do wody"], ["**torf**", "energia, podłoża ogrodnicze, lecznictwo, kosmetyka"]],
    tip: "Bez skał nie byłoby domów, dróg, prądu ani wielu przedmiotów codziennego użytku." },
];

export default {
  id: "prz-skaly",
  order: 4,
  title: "Przyroda – Skały",
  subtitle: "Litosfera, rodzaje skał, skały w Polsce, zastosowanie",
  lang: "pl-PL",
  accents: [],
  cardDirs: ["pojęcie → wyjaśnienie", "wyjaśnienie → pojęcie"],
  grading: [[95,"celujący (6)"],[85,"bardzo dobry (5)"],[75,"dobry (4)"],[50,"dostateczny (3)"],[30,"dopuszczający (2)"],[0,"niedostateczny (1)"]],
  sections: [
    { id:"lito", name:"Litosfera, skały i minerały", n:4, cards:K1, lesson:L1, items:S1 },
    { id:"spoj", name:"Lite, zwięzłe, luźne", n:5, cards:K2, lesson:L2, items:S2 },
    { id:"pow", name:"Powstawanie skał", n:5, cards:K3, lesson:L3, items:S3 },
    { id:"cechy", name:"Właściwości skał", n:5, cards:K4, lesson:L4, items:S4 },
    { id:"polska", name:"Skały w Polsce", n:4, cards:K5, lesson:L5, items:S5 },
    { id:"uzycie", name:"Zastosowanie skał", n:4, cards:K6, lesson:L6, items:S6 },
  ],
};

// Komiks z AI (#374, plan komiksu C1–C3): gotowe style rysunków, opis obrazu wzorcowego postaci i miejsca z karty,
// opisy kadrów strony składane ze scenariusza (opis sceny, kto mówi), kart postaci (wygląd, znak) i miejsc (opis,
// pora dnia, światło) – użytkownik nie pisze promptów. Obrazy wzorcowe kart idą do modelu jako odniesienie,
// więc postać wygląda tak samo w każdym kadrze. Moduł bez zależności od edytora.

import { karty, strojPostaci } from './postacie.js';
import { scenariuszZTabeli, idUjecia, UJECIA } from './komiks-scenariusz.js';

// Style rysunków (C1): id → opis dla modelu (po angielsku – modele rozumieją go najlepiej).
export const STYLE_RYSUNKOW = {
  bajka: 'colourful children\'s book illustration, soft shading, friendly rounded shapes, clean ink outlines',
  akwarela: 'delicate watercolour illustration with visible paper texture and soft washes of colour, ink outlines',
  cartoon: 'simple flat cartoon style, bold black outlines, bright flat colours, minimal shading',
  manga: 'black and white manga style, screentone shading, expressive line art, no colour',
  retro: 'vintage 1960s comic book style, halftone dots, bold primary colours, thick ink lines',
  // F5: więcej stylów
  olowek: 'hand-drawn pencil sketch, graphite shading on white paper, loose expressive lines, no colour',
  ligne: 'European ligne claire comic style, clean uniform outlines, flat bright colours, no hatching, detailed backgrounds',
  superbohater: 'modern American superhero comic style, dynamic perspective, strong shadows, saturated colours, crisp inking',
  anime: 'colourful anime style, big expressive eyes, cel shading, soft gradients, clean line art',
  wycinanka: 'paper cut-out collage illustration, layered coloured paper with visible edges and subtle shadows, simple shapes',
  // #444: style realistyczne
  polrealizm: 'semi-realistic cinematic digital illustration, realistic proportions and anatomy, detailed textures and fabric, natural dramatic lighting, soft depth of field, rich colours, no outlines',
  fotorealizm: 'photorealistic image that looks like a high-quality film still, real people and places, natural skin texture, realistic materials, natural lighting, shallow depth of field, 35mm lens, no outlines, no drawing style',
};
export const STYL_DOMYSLNY = 'bajka';
// Własny styl (#444): użytkownik wpisuje opis stylu (komiks_ai.styl = 'wlasny', komiks_ai.styl_opis).
export const STYL_WLASNY = 'wlasny';
export function stylProjektu(projekt) {
  const k = projekt?.komiks_ai;
  if (k?.styl === STYL_WLASNY && String(k.styl_opis || '').trim()) return String(k.styl_opis).trim();
  return STYLE_RYSUNKOW[k?.styl] || STYLE_RYSUNKOW[STYL_DOMYSLNY];
}
// Obraz wzorcowy stylu (#444): nazwa obrazu projektu – idzie do modelu jako pierwszy obraz każdego rysunku komiksu.
export const wzorStyluProjektu = (projekt) => String(projekt?.komiks_ai?.wzor_stylu || '').trim() || null;
// Jakość rysunków komiksu domyślnie (#444): dokładna – szkic rysuje płasko, a różnica w cenie jest niewielka.
export const JAKOSC_KOMIKSU = 'dokladny';

const bez = (t) => String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l').toLowerCase();
const zawiera = (tekst, slowo) => slowo && new RegExp(`(^|[^\\p{L}])${bez(slowo).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`, 'u').test(bez(tekst));

// Teksty opisów w języku użytkownika (D2: użytkownik widzi opis po swojemu; techniczny dopisek o stylu i braku napisów
// dokłada generowanie, js/app/generuj-obraz.js). Model rozumie polski i ukraiński tak samo jak angielski.
const SL = {
  pl: { tloZObrazu: 'Obraz miejsca to prawdziwe tło tej sceny. Najpierw wyobraź sobie postacie wstawione w obraz miejsca dokładnie takim, jaki jest (ta sama zabudowa, układ, kolory i szczegóły). Potem pokaż tę scenę tak, jakby kamera się przybliżyła albo oddaliła według ujęcia: przy zbliżeniu tło to powiększony fragment tego samego obrazu miejsca za postacią, z tymi samymi kolorami i elementami. Nie wymyślaj innego miejsca ani nowych elementów otoczenia.', bazowe: 'Ujęcie bazowe sceny: szeroki widok, wszystkie postacie tej sceny widoczne w całości, ustawione naturalnie w miejscu.', zBazowego: 'Pierwszy obraz wzorcowy (przed listą niżej) to ujęcie bazowe tej sceny: ta sama scena, to samo tło, to samo ustawienie postaci i światło – pokaż ją tak, jakby kamera przybliżyła się, oddaliła albo zmieniła kąt według ujęcia. Nie zmieniaj tła ani wyglądu postaci.', zapas: 'Postacie, ich twarze i najważniejsza akcja w środkowych trzech czwartych obrazu; przy brzegach samo tło, które może zostać ucięte (ten sam obraz trafia do kadrów o różnych proporcjach).', pozaKadrem: 'Głos spoza kadru – nie rysuj tej postaci', nikt: 'W kadrze nie ma żadnej postaci – nie rysuj ludzi ani twarzy.', kadr: 'Kadr', ujecie: 'Ujęcie', scena: 'Scena', postacie: 'W kadrze', zawsze: 'zawsze', miejsce: 'Miejsce (tło)', pora: 'pora dnia', swiatlo: 'światło', wzorce: 'Obrazy wzorcowe pokazują po kolei', zachowaj: 'zachowaj ich wygląd', miejsceWzorzec: 'miejsce', dymki: 'Scena wypełnia cały kadr aż do krawędzi – bez pustych pasów, jednolitych pól i miejsc zostawionych na tekst; dymki nałoży się później na gotowy obraz.', ogolny: 'Kadr otwierający, pasujący do historii.', wzorPostaci: 'Obraz wzorcowy postaci', wzorMiejsca: 'Obraz wzorcowy miejsca', cechy: 'znak rozpoznawczy', emocja: 'emocja', robi: 'robi', charakter: 'charakter', sylwetka: 'Cała sylwetka, stoi przodem, spokojna poza, czyste białe tło, nic więcej na obrazie.', widokMiejsca: 'Szeroki widok miejsca, bez ludzi.', rekwizyty: 'Rekwizyty', nalezy: 'należy do', wzorRekwizytu: 'Obraz wzorcowy rekwizytu', widokRekwizytu: 'Sam przedmiot na czystym białym tle, nic więcej na obrazie.', stroj: 'strój', twarz: 'twarz', wStroju: 'w stroju', calaPostac: 'cała postać', podzialWzorcow: 'Twarz pokazuje, kim jest postać – zachowaj rysy twarzy; cała postać pokazuje strój – zachowaj ubranie.', arkusz: 'Arkusz postaci (model sheet) na jednym obrazie: ta sama postać trzy razy obok siebie – z przodu, z boku (profil) i cała sylwetka z tyłu albo w trzech czwartych; ta sama twarz, fryzura i strój w każdym widoku, neutralna poza, czyste białe tło, bez napisów i podpisów.', twarzWzorca: 'Portret twarzy z przodu, od ramion w górę, neutralna mina, czyste białe tło, nic więcej na obrazie.', bezTekstu: 'Obraz bez żadnego tekstu: bez liter, napisów, szyldów, dymków i ramek podpisów – tekst i dymki dodaje się później.' },
  en: { tloZObrazu: 'The place image is the actual background of this scene. First imagine the characters placed into the place image exactly as it is (the same buildings, layout, colours and details). Then show this scene as if the camera zoomed in or out according to the shot: in a close-up the background is an enlarged part of that same place image behind the character, with the same colours and elements. Do not invent a different place or new surroundings.', bazowe: 'Master shot of the scene: wide view, all characters of this scene fully visible, placed naturally in the place.', zBazowego: 'The first reference image (before the list below) is the master shot of this scene: the same scene, the same background, the same placement of the characters and the same light – show it as if the camera moved closer, further away or changed the angle according to the shot. Do not change the background or the characters’ looks.', zapas: 'Characters, their faces and the key action in the middle three quarters of the picture; only background near the edges, which may be cropped (the same picture goes into panels of different proportions).', pozaKadrem: 'Off-panel voice – do not draw this character', nikt: 'There is no character in this panel – do not draw any people or faces.', kadr: 'Panel', ujecie: 'Shot', scena: 'Scene', postacie: 'In the panel', zawsze: 'always with', miejsce: 'Place (background)', pora: 'time of day', swiatlo: 'light', wzorce: 'The reference images show, in order', zachowaj: 'keep their look', miejsceWzorzec: 'place', dymki: 'The scene fills the whole panel to the edges – no empty bands, solid-colour areas or space reserved for text; speech bubbles are laid over the finished picture later.', ogolny: 'An opening panel that fits the story.', wzorPostaci: 'Character reference image', wzorMiejsca: 'Place reference image', cechy: 'distinctive feature', emocja: 'emotion', robi: 'doing', charakter: 'personality', sylwetka: 'Full body, standing, facing forward, calm pose, plain white background, nothing else in the picture.', widokMiejsca: 'Wide view of the place, no people.', rekwizyty: 'Props', nalezy: 'belongs to', wzorRekwizytu: 'Prop reference image', widokRekwizytu: 'The object alone on a plain white background, nothing else in the picture.', stroj: 'costume', twarz: 'face', wStroju: 'wearing', calaPostac: 'full figure', podzialWzorcow: 'The face image shows who the character is – keep the facial features; the full-figure image shows the costume – keep the clothes.', arkusz: 'Character model sheet in one image: the same character three times side by side – front view, side view (profile) and full figure from the back or three-quarter view; the same face, hair and costume in every view, neutral pose, plain white background, no text or labels.', twarzWzorca: 'Front portrait of the face, from the shoulders up, neutral expression, plain white background, nothing else in the picture.', bezTekstu: 'The picture has no text at all: no letters, signs, speech bubbles or caption boxes – text and bubbles are added later.' },
  uk: { tloZObrazu: 'Зображення місця – це справжнє тло цієї сцени. Спершу уяви персонажів, вставлених у зображення місця точно таким, яке воно є (та сама забудова, розташування, кольори й деталі). Потім покажи цю сцену так, ніби камера наблизилася або віддалилася відповідно до плану: на великому плані тло – це збільшений фрагмент того самого зображення місця за персонажем, з тими самими кольорами й елементами. Не вигадуй іншого місця чи нових елементів оточення.', bazowe: 'Базовий кадр сцени: широкий вигляд, усі персонажі цієї сцени видно повністю, природно розміщені в місці.', zBazowego: 'Перше еталонне зображення (перед списком нижче) – базовий кадр цієї сцени: та сама сцена, те саме тло, те саме розміщення персонажів і світло – покажи її так, ніби камера наблизилася, віддалилася або змінила кут відповідно до плану. Не змінюй тла чи вигляду персонажів.', zapas: 'Персонажі, їхні обличчя й головна дія – у середніх трьох чвертях зображення; біля країв лише тло, яке може бути обрізане (те саме зображення потрапляє в кадри різних пропорцій).', pozaKadrem: 'Голос поза кадром – не малюй цього персонажа', nikt: 'У кадрі немає жодного персонажа – не малюй людей і облич.', kadr: 'Кадр', ujecie: 'План', scena: 'Сцена', postacie: 'У кадрі', zawsze: 'завжди', miejsce: 'Місце (тло)', pora: 'пора дня', swiatlo: 'світло', wzorce: 'Еталонні зображення показують по черзі', zachowaj: 'збережи їхній вигляд', miejsceWzorzec: 'місце', dymki: 'Сцена заповнює весь кадр до країв – без порожніх смуг, однотонних полів і місць, залишених для тексту; бульбашки накладуть пізніше на готове зображення.', ogolny: 'Вступний кадр, що пасує до історії.', wzorPostaci: 'Еталонне зображення персонажа', wzorMiejsca: 'Еталонне зображення місця', cechy: 'прикмета', emocja: 'емоція', robi: 'робить', charakter: 'характер', sylwetka: 'На весь зріст, стоїть обличчям уперед, спокійна поза, чисте біле тло, більше нічого на зображенні.', widokMiejsca: 'Широкий вигляд місця, без людей.', rekwizyty: 'Реквізит', nalezy: 'належить', wzorRekwizytu: 'Еталонне зображення реквізиту', widokRekwizytu: 'Лише предмет на чистому білому тлі, більше нічого на зображенні.', stroj: 'костюм', twarz: 'обличчя', wStroju: 'у костюмі', calaPostac: 'на весь зріст', podzialWzorcow: 'Зображення обличчя показує, хто це – збережи риси обличчя; зображення на весь зріст показує костюм – збережи одяг.', arkusz: 'Аркуш персонажа (model sheet) на одному зображенні: той самий персонаж тричі поруч – спереду, збоку (профіль) і на весь зріст ззаду або в три чверті; те саме обличчя, зачіска й костюм у кожному вигляді, нейтральна поза, чисте біле тло, без написів і підписів.', twarzWzorca: 'Портрет обличчя спереду, від плечей угору, нейтральний вираз, чисте біле тло, більше нічого на зображенні.', bezTekstu: 'Зображення зовсім без тексту: без літер, написів, вивісок, бульбашок і рамок підписів – текст і бульбашки додаються пізніше.' },
};
const sl = (j) => SL[j] || SL.pl;

// Obraz wzorcowy (C2): postać na białym tle, cała sylwetka; miejsce – sam widok bez postaci.
export function opisWzorcaPostaci(k, j = 'pl') {
  const L = sl(j);
  return `${L.wzorPostaci}: ${k.imie}${k.wyglad ? `, ${k.wyglad}` : ''}${k.znak ? `; ${L.cechy}: ${k.znak}` : ''}${k.charakter ? `; ${L.charakter}: ${k.charakter}` : ''}. ${L.sylwetka}`;
}
// Twarz (#443): portret do pilnowania tożsamości postaci.
export function opisTwarzyPostaci(k, j = 'pl') {
  const L = sl(j);
  return `${L.wzorPostaci}: ${k.imie}${k.wyglad ? `, ${k.wyglad}` : ''}${k.znak ? `; ${L.cechy}: ${k.znak}` : ''}. ${L.twarzWzorca}`;
}
// Arkusz postaci (#443): przód, bok i cała sylwetka na jednym obrazie – w wybranym stroju (albo w opisie z karty).
export function opisArkuszaPostaci(k, stroj = null, j = 'pl') {
  const L = sl(j);
  return `${L.wzorPostaci}: ${k.imie}${k.wyglad ? `, ${k.wyglad}` : ''}${k.znak ? `; ${L.cechy}: ${k.znak}` : ''}${stroj ? `; ${L.stroj}: ${[stroj.nazwa, stroj.opis].filter(Boolean).join(' – ')}` : ''}. ${L.arkusz}`;
}
// Strój bez arkusza (#443): cała postać w tym stroju.
export function opisWzorcaStroju(k, stroj, j = 'pl') {
  const L = sl(j);
  return `${L.wzorPostaci}: ${k.imie}${k.wyglad ? `, ${k.wyglad}` : ''}${k.znak ? `; ${L.cechy}: ${k.znak}` : ''}; ${L.stroj}: ${[stroj.nazwa, stroj.opis].filter(Boolean).join(' – ')}. ${L.sylwetka}`;
}
// Ile obrazów wzorcowych idzie z jednym kadrem (#443) – przy większej liczbie najpierw odpadają rekwizyty, potem
// miejsce i całe postacie; twarze zostają najdłużej (trzymają tożsamość).
export const NAJWIECEJ_WZORCOW = 8;
export function wybierzWzorce(lista, ile = NAJWIECEJ_WZORCOW) {
  if (lista.length <= ile) return lista;
  const kolejnosc = ['twarz', 'postac', 'miejsce', 'rekwizyt'];
  const zostaja = new Set([...lista].sort((a, b) => kolejnosc.indexOf(a.rodzaj) - kolejnosc.indexOf(b.rodzaj)).slice(0, ile));
  return lista.filter((x) => zostaja.has(x));
}

export function opisWzorcaMiejsca(k, j = 'pl') {
  const L = sl(j);
  return `${L.wzorMiejsca}: ${k.nazwa}${k.opis ? `, ${k.opis}` : ''}${k.pora ? `; ${L.pora}: ${k.pora}` : ''}${k.swiatlo ? `; ${L.swiatlo}: ${k.swiatlo}` : ''}. ${L.widokMiejsca}`;
}

export function opisWzorcaRekwizytu(k, j = 'pl') {
  const L = sl(j);
  return `${L.wzorRekwizytu}: ${k.nazwa}${k.opis ? `, ${k.opis}` : ''}${k.czyj ? `; ${L.nalezy}: ${k.czyj}` : ''}. ${L.widokRekwizytu}`;
}

// Kadry strony komiksu nr `strona` (1 = pierwsza strona komiksu): dla każdego kadru 1..ileKadrow – scena, ujęcie,
// postacie (mówiące, zaznaczone „w kadrze” i wymienione w opisie), miejsce (wybrane albo z nazwy w opisie) i gotowy
// opis w języku `j`. Zwraca [{ kadr, scena, ujecie, postacie: [karta], miejsce: karta|null, opis }].
export function kadryStrony(projekt, tabela, strona, ileKadrow, j = 'pl') {
  const L = sl(j);
  const postacie = karty(projekt, 'postacie');
  const miejsca = karty(projekt, 'miejsca');
  const rekwizyty = karty(projekt, 'rekwizyty');
  const wszystkie = tabela ? scenariuszZTabeli(tabela) : [];
  const sc = wszystkie.find((s) => s.nr === strona) || null;
  // „w kadrze” decyduje, kogo widać (#457), gdy scenariusz go używa (choć jeden kadr ma wpis); mówiący spoza listy to
  // głos spoza kadru – nie jest rysowany. Stare scenariusze bez tej kolumny – mówiący jest w kadrze.
  const jawnieWKadrze = wszystkie.some((s) => s.kadry.some((k) => k.wKadrze.length));
  const wynik = [];
  for (let nr = 1; nr <= ileKadrow; nr += 1) {
    const kd = sc?.kadry.find((x) => x.nr === nr) || { opis: '', ujecie: '', miejsce: '', wKadrze: [], gra: [], rekwizyty: [], kwestie: [] };
    const scena = kd.opis;
    const mowiacy = kd.kwestie.map((q) => q.postac).filter(Boolean);
    const widoczni = jawnieWKadrze ? kd.wKadrze : [...mowiacy, ...kd.wKadrze];
    const kto = postacie.filter((p) => widoczni.some((m) => bez(m) === bez(p.imie)) || zawiera(scena, p.imie));
    const spoza = postacie.filter((p) => mowiacy.some((m) => bez(m) === bez(p.imie)) && !kto.includes(p));
    const miejsce = miejsca.find((m) => (kd.miejsce && bez(m.nazwa) === bez(kd.miejsce)) || zawiera(scena, m.nazwa)) || null;
    // rekwizyty: wybrane w kadrze albo wymienione w opisie sceny (F6)
    const rzeczy = rekwizyty.filter((r) => (kd.rekwizyty || []).some((x) => bez(x) === bez(r.nazwa)) || zawiera(scena, r.nazwa));
    const idU = idUjecia(kd.ujecie);
    // strój każdej postaci (#443): wybrany w kadrze, domyślny strony, pierwszy z karty
    const graP = (p) => (kd.gra || []).find((x) => bez(x.imie) === bez(p.imie));
    const strojeStrony = sc?.stroje || [];
    const stroje = new Map(kto.map((p) => [p, strojPostaci(projekt, p.imie, graP(p)?.stroj, strojeStrony.find((x) => bez(x.imie) === bez(p.imie))?.stroj)]));
    // obrazy wzorcowe w kolejności, w jakiej idą do modelu: twarz i cała postać (w stroju) każdej postaci, miejsce, rekwizyty
    const lista = [];
    for (const p of kto) {
      const st = stroje.get(p);
      if (p.twarz) lista.push({ obraz: p.twarz, rodzaj: 'twarz', kto: p, etykieta: `${p.imie} – ${L.twarz}` });
      const cala = st?.obraz || p.obraz;
      if (cala) lista.push({ obraz: cala, rodzaj: 'postac', kto: p, stroj: Boolean(st?.obraz), etykieta: st?.obraz ? `${p.imie} ${L.wStroju} „${st.nazwa}”` : (p.twarz ? `${p.imie} – ${L.calaPostac}` : p.imie) });
    }
    if (miejsce?.obraz) lista.push({ obraz: miejsce.obraz, rodzaj: 'miejsce', etykieta: `${L.miejsceWzorzec} ${miejsce.nazwa}` });
    for (const r of rzeczy) if (r.obraz) lista.push({ obraz: r.obraz, rodzaj: 'rekwizyt', rzecz: r, etykieta: r.nazwa });
    const obrazy = wybierzWzorce(lista);
    const wzorce = obrazy.map((x) => x.etykieta);
    const czesci = [
      `${L.kadr} ${nr}.`,
      kd.ujecie && `${L.ujecie}: ${kd.ujecie}${idU ? ` (${UJECIA[idU].model})` : ''}.`,
      scena ? `${L.scena}: ${scena}.` : (kto.length ? '' : L.ogolny),
      !kto.length && (jawnieWKadrze || spoza.length) ? L.nikt : '',
      spoza.length ? `${L.pozaKadrem}: ${spoza.map((p) => p.imie).join(', ')}.` : '',
      ...kto.map((p) => {
        const g = graP(p); // emocja i działanie w tym kadrze (E3)
        const st = stroje.get(p);
        // #480: wygląd z obrazu – postać z obrazem wzorcowym (dołączonym) bez opisu wyglądu z karty; strój z własnym
        // obrazem – sama nazwa. Bez obrazu (albo obraz nie zmieścił się wśród wzorców) – opis jak dotąd.
        const zObrazem = obrazy.some((x) => x.kto === p);
        const strojZObrazem = obrazy.some((x) => x.kto === p && x.stroj);
        const wyglad = zObrazem ? [] : [p.wyglad, p.znak && `${L.zawsze}: ${p.znak}`];
        const stroj = st && `${L.stroj}: ${strojZObrazem ? st.nazwa : [st.nazwa, st.opis].filter(Boolean).join(' – ')}`;
        const cechy = [...wyglad, stroj, g?.emocja && `${L.emocja}: ${g.emocja}`, g?.robi && `${L.robi}: ${g.robi}`].filter(Boolean);
        return `${L.postacie}: ${p.imie}${cechy.length ? ` – ${cechy.join(', ')}` : ''}.`;
      }),
      // #481: rekwizyt z obrazem (dołączonym) – sama nazwa, wygląd z obrazu; bez obrazu – opis i czyj
      rzeczy.length && `${L.rekwizyty}: ${rzeczy.map((r) => (obrazy.some((x) => x.rzecz === r) ? r.nazwa : [r.nazwa, r.opis, r.czyj && `${L.nalezy}: ${r.czyj}`].filter(Boolean).join(', '))).join('; ')}.`,
      // #480: miejsce z obrazem (dołączonym) – bez opisu otoczenia; obraz to prawdziwe tło, kamera według ujęcia
      miejsce && (obrazy.some((x) => x.rodzaj === 'miejsce')
        ? `${L.miejsce}: ${miejsce.nazwa}. ${L.tloZObrazu}`
        : `${L.miejsce}: ${[miejsce.nazwa, miejsce.opis, miejsce.pora && `${L.pora}: ${miejsce.pora}`, miejsce.swiatlo && `${L.swiatlo}: ${miejsce.swiatlo}`].filter(Boolean).join(', ')}.`),
      wzorce.length ? `${L.wzorce}: ${wzorce.join(', ')} – ${L.zachowaj}.` : '',
      obrazy.some((x) => x.rodzaj === 'twarz') ? L.podzialWzorcow : '',
      kd.kwestie.some((q) => q.tekst) ? L.dymki : '',
      L.zapas, // #474: obraz idzie do kadrów o różnych proporcjach (druk, slajdy, dobierane miejsca) – ważne w środku
      L.bezTekstu,
    ];
    wynik.push({ kadr: nr, scena, ujecie: kd.ujecie, postacie: kto, spoza, miejsce, rekwizyty: rzeczy, stroje: kto.map((p) => stroje.get(p)?.nazwa || ''), obrazy: obrazy.map((x) => x.obraz), opis: czesci.filter(Boolean).join(' ') });
  }
  return wynik;
}

// Ujęcie bazowe sceny (#482): szeroki obraz wszystkich postaci sceny (kadry jednej strony scenariusza w jednym miejscu)
// na tle z obrazu miejsca – z niego potem powstają kadry („ta sama scena, kamera bliżej / dalej”). grupa – pozycje kadrów
// z kadryStrony (postacie, stroje, miejsce). Zwraca { opis, obrazy } jak opis kadru.
export function opisUjeciaBazowego(projekt, grupa, j = 'pl') {
  const L = sl(j);
  const kto = new Map();
  for (const x of grupa) {
    (x.postacie || []).forEach((p, i) => { if (!kto.has(bez(p.imie))) kto.set(bez(p.imie), { p, st: strojPostaci(projekt, p.imie, x.stroje?.[i]) }); });
  }
  const miejsce = grupa.find((x) => x.miejsce)?.miejsce || null;
  const lista = [];
  for (const { p, st } of kto.values()) {
    if (p.twarz) lista.push({ obraz: p.twarz, rodzaj: 'twarz', kto: p, etykieta: `${p.imie} – ${L.twarz}` });
    const cala = st?.obraz || p.obraz;
    if (cala) lista.push({ obraz: cala, rodzaj: 'postac', kto: p, stroj: Boolean(st?.obraz), etykieta: st?.obraz ? `${p.imie} ${L.wStroju} „${st.nazwa}”` : (p.twarz ? `${p.imie} – ${L.calaPostac}` : p.imie) });
  }
  if (miejsce?.obraz) lista.push({ obraz: miejsce.obraz, rodzaj: 'miejsce', etykieta: `${L.miejsceWzorzec} ${miejsce.nazwa}` });
  const obrazy = wybierzWzorce(lista);
  const postacie = [...kto.values()].map(({ p, st }) => {
    const zObrazem = obrazy.some((x) => x.kto === p);
    const cechy = [...(zObrazem ? [] : [p.wyglad, p.znak && `${L.zawsze}: ${p.znak}`]), st && `${L.stroj}: ${obrazy.some((x) => x.kto === p && x.stroj) ? st.nazwa : [st.nazwa, st.opis].filter(Boolean).join(' – ')}`].filter(Boolean);
    return `${p.imie}${cechy.length ? ` (${cechy.join(', ')})` : ''}`;
  });
  const czesci = [
    L.bazowe,
    postacie.length ? `${L.postacie}: ${postacie.join('; ')}.` : L.nikt,
    miejsce && (obrazy.some((x) => x.rodzaj === 'miejsce') ? `${L.miejsce}: ${miejsce.nazwa}. ${L.tloZObrazu}`
      : `${L.miejsce}: ${[miejsce.nazwa, miejsce.opis, miejsce.pora && `${L.pora}: ${miejsce.pora}`, miejsce.swiatlo && `${L.swiatlo}: ${miejsce.swiatlo}`].filter(Boolean).join(', ')}.`),
    obrazy.length ? `${L.wzorce}: ${obrazy.map((x) => x.etykieta).join(', ')} – ${L.zachowaj}.` : '',
    obrazy.some((x) => x.rodzaj === 'twarz') ? L.podzialWzorcow : '',
    L.bezTekstu,
  ];
  return { opis: czesci.filter(Boolean).join(' '), obrazy: obrazy.map((x) => x.obraz) };
}
// Dopisek do opisu kadru rysowanego z ujęcia bazowego (#482).
export const tekstZBazowego = (j = 'pl') => sl(j).zBazowego;

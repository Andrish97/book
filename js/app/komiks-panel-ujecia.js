// Ujęcie zaznaczone w edytorze (#472): część „Ujęcie” w panelu właściwości – skąd jest (strona i kadr scenariusza)
// i przyciski, które otwierają to samo co karta ujęcia w scenariuszu: [Karta ujęcia], [Jeszcze raz] / [Narysuj] (AI),
// [Wgraj…] i [Dymki ujęcia]. Edytor nie ma własnej kopii rysowania – to jedno miejsce, tylko dostępne też stąd.

import { powiadom } from '../ui.js';
import { t } from '../jezyk.js';
import { stan } from './kontekst.js';

export function panelUjecia(p, obj) {
  const z = obj?.z_ujecia;
  if (!z || obj.kadr_nr == null) return;
  const s = p.sekcja(t('komiks.ujeciePanel'));
  s.dataset.panelUjecia = `${z.strona}/${z.kadr}`;
  s.append(p.wskazowka(t('komiks.ujeciePanelOpis', { strona: z.strona, kadr: z.kadr })));
  const K = () => import('./komiks-narzedzia.js');
  const plik = document.createElement('input');
  Object.assign(plik, { type: 'file', accept: 'image/*', hidden: true, name: 'plik-ujecia' });
  plik.addEventListener('change', async () => {
    const f = plik.files?.[0];
    if (!f) return;
    if (!f.type.startsWith('image/')) { powiadom(t('edytorStart.toNieJestPlik'), true); return; }
    try { await (await K()).wgrajUjecie(f, z.strona, z.kadr); } catch (e) { powiadom(e.message, true); }
  });
  const rysuj = async () => {
    try {
      const { rysujZPotwierdzeniem } = await import('./komiks-ujecia-okno.js');
      (await import('./zapis.js')).zapiszBiezacyCel();
      await rysujZPotwierdzeniem([{ strona: z.strona, kadr: z.kadr }]);
    } catch (e) { powiadom(e.message, true); }
  };
  const rzad = p.akcje([
    ['komiks', t('komiks.ujecieOtworzKarte'), async () => (await import('./komiks-okno.js')).oknoKomiksu('historia', { doKadru: `${z.strona}/${z.kadr}` })],
    ['iskry', obj.zasob ? t('komiks.ujecieJeszczeRaz') : t('komiks.ujecieNarysuj'), rysuj],
    ['obraz', t('komiks.ujecieWgraj'), () => plik.click()],
    ['dymek', t('komiks.dymkiUjecia'), async () => (await import('./komiks-dymki-ujecia.js')).oknoDymkowUjecia(z.strona, z.kadr)],
  ]);
  const akcje = ['karta', 'rysuj', 'wgraj', 'dymki'];
  [...rzad.children].forEach((b, i) => { b.dataset.ujecieAkcja = akcje[i]; });
  rzad.children[1].dataset.ai = '';
  s.append(rzad, plik);
  import('./sejf-ai.js').then(({ maKluczGemini }) => maKluczGemini()).then((ma) => { if (!ma) { rzad.children[1].disabled = true; rzad.children[1].title = t('aiMenu.brakKluczaOpis'); } }).catch(() => {});
  if (stan.projekt?.komiks_kadry?.tryb === 'swobodny') return;
  s.append(p.wskazowka(t('komiks.ujeciePanelReczna')));
}

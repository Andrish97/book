// Lista formatów w oknach Sekcja i Zmiana formatu (#453): formaty ogólne (A4, A5…), grupa „Komiks” (zeszyt
// amerykański, album, powieść graficzna, manga) i „Własny”. Nazwy formatów komiksu – w języku interfejsu.

import { FORMATY, FORMATY_KOMIKSU } from '../projekt.js';
import { t } from '../jezyk.js';

export const etykietaFormatu = (id) => (FORMATY[id] ? id : FORMATY_KOMIKSU[id] ? t(`formatKomiksu.${id}`) : id);

export function opcjeFormatow(sel) {
  sel.replaceChildren();
  for (const [nazwa, [sz, wy]] of Object.entries(FORMATY)) sel.add(new Option(`${nazwa} (${sz} × ${wy} mm)`, nazwa));
  const grupa = document.createElement('optgroup');
  grupa.label = t('formatKomiksu.grupa');
  for (const [id, [sz, wy]] of Object.entries(FORMATY_KOMIKSU)) grupa.append(new Option(`${etykietaFormatu(id)} (${sz} × ${wy} mm)`, id));
  sel.append(grupa);
  sel.add(new Option(t('formatKomiksu.wlasny'), 'wlasny'));
}

import { useEffect, useState } from 'react';
import { browser } from 'wxt/browser';
import { leggiSfondo, urlSfondo, type SfondoPersonale } from '../lib/sfondo';

/** Lo sfondo scelto (o null per quello predefinito), aggiornato se lo cambi dalle Impostazioni. */
export function useSfondo(): { caricato: boolean; personale: SfondoPersonale | null } {
  const [stato, setStato] = useState<{ caricato: boolean; personale: SfondoPersonale | null }>({ caricato: false, personale: null });
  useEffect(() => {
    let attivo = true;
    const carica = () => {
      void leggiSfondo().then((personale) => {
        if (attivo) setStato({ caricato: true, personale });
      });
    };
    carica();
    const ascolta = (changes: Record<string, unknown>, area: string) => {
      if (area === 'local' && 'sfondo' in changes) carica();
    };
    browser.storage.onChanged.addListener(ascolta);
    return () => {
      attivo = false;
      browser.storage.onChanged.removeListener(ascolta);
    };
  }, []);
  return stato;
}

/**
 * Immagine a tutto schermo dietro la pagina, con un velo scuro per leggere
 * meglio. Compare con una dissolvenza solo quando l'immagine è pronta, così
 * non si vede prima quella predefinita e poi la tua.
 */
export function Sfondo() {
  const { caricato, personale } = useSfondo();
  const url = urlSfondo(personale);
  const [pronta, setPronta] = useState<string | null>(null);

  useEffect(() => {
    if (!caricato) return;
    let attivo = true;
    const img = new Image();
    img.onload = img.onerror = () => {
      if (attivo) setPronta(url);
    };
    img.src = url;
    return () => {
      attivo = false;
    };
  }, [caricato, url]);

  return (
    <div
      className={`sfondo${pronta ? ' pronta' : ''}`}
      style={pronta ? { backgroundImage: `url("${pronta}")` } : undefined}
      aria-hidden="true"
    />
  );
}

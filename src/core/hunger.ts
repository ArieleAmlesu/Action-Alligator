// Calcolo della fame dell'alligatore (regola 7). Funzioni pure.

import type { Azione, Evento, StatoAlligatore, TipoEvento } from './types';
import { aggiungiGiorni, chiaveGiorno, inizioGiorno } from './time';

export const FAME_MIN = 0;
export const FAME_MAX = 10;
export const FAME_INIZIALE = 4;

export type Umore = 'sazio' | 'vigile' | 'affamato' | 'feroce';

export const ETICHETTE_UMORE: Record<Umore, string> = {
  sazio: 'Sazio',
  vigile: 'Vigile',
  affamato: 'Affamato',
  feroce: 'Feroce',
};

export function limitaFame(f: number): number {
  return Math.min(FAME_MAX, Math.max(FAME_MIN, Math.round(f * 2) / 2));
}

/** sazio 0-2, vigile 3-5, affamato 6-8, feroce 9-10 (i mezzi punti vanno giù). */
export function umore(fame: number): Umore {
  if (fame < 3) return 'sazio';
  if (fame < 6) return 'vigile';
  if (fame < 9) return 'affamato';
  return 'feroce';
}

/** Promemoria massimi al giorno secondo l'umore. */
export const MAX_PROMEMORIA: Record<Umore, number> = {
  sazio: 1,
  vigile: 2,
  affamato: 3,
  feroce: 4,
};

export function maxPromemoriaAlGiorno(fame: number): number {
  return MAX_PROMEMORIA[umore(fame)];
}

/**
 * Effetto immediato di un evento sulla fame.
 * fatta -3, non_ancora +0.5, ignorata +1 ogni 2;
 * silenzio, piu_tardi, "la faccio alle..." e notifica: 0.
 */
export function applicaEvento(stato: StatoAlligatore, tipo: TipoEvento): StatoAlligatore {
  switch (tipo) {
    case 'fatta':
      return { ...stato, fame: limitaFame(stato.fame - 3) };
    case 'non_ancora':
      return { ...stato, fame: limitaFame(stato.fame + 0.5) };
    case 'ignorata': {
      const n = stato.ignorateDaContare + 1;
      if (n >= 2) return { ...stato, fame: limitaFame(stato.fame + 1), ignorateDaContare: 0 };
      return { ...stato, ignorateDaContare: n };
    }
    default:
      return stato;
  }
}

/** C'è almeno un'azione attiva o abitudine in scadenza entro la fine di oggi? */
export function ciSonoScadenzeOggi(azioni: Azione[], adesso: number): boolean {
  const fineOggi = aggiungiGiorni(inizioGiorno(adesso), 1);
  return azioni.some(
    (a) => (a.stato === 'attiva' || a.stato === 'abitudine') && !a.inAttesaAbitudine && a.prossimaComparsa < fineOggi,
  );
}

const GIORNI_MEMORIA = 14;

/** Annota che oggi c'era almeno un'azione in scadenza. */
export function annotaScadenzeOggi(stato: StatoAlligatore, azioni: Azione[], adesso: number): StatoAlligatore {
  const oggi = chiaveGiorno(adesso);
  if (stato.giorniInScadenza.includes(oggi) || !ciSonoScadenzeOggi(azioni, adesso)) return stato;
  return { ...stato, giorniInScadenza: [...stato.giorniInScadenza, oggi].slice(-GIORNI_MEMORIA) };
}

/** Fame in più per ogni giorno a digiuno (azioni in scadenza e nessuna Fatta). */
export const FAME_PER_GIORNO_DIGIUNO = 2;

/**
 * +2 per ogni giorno passato (fino a ieri, non ancora valutato) in cui c'era
 * almeno un'azione in scadenza e nessuna Fatta.
 *
 * Contano solo i giorni annotati mentre Firefox era aperto: se il computer è
 * rimasto spento (vacanza, malattia, weekend), l'alligatore non ingrassa di
 * fame. Niente sensi di colpa per i giorni in cui non c'eri.
 */
export function valutaGiorniPassati(
  stato: StatoAlligatore,
  _azioni: Azione[],
  eventi: Evento[],
  adesso: number,
): StatoAlligatore {
  const oggi = inizioGiorno(adesso);
  const ieri = aggiungiGiorni(oggi, -1);
  const chiaveIeri = chiaveGiorno(ieri);

  if (!stato.ultimoGiornoValutato) {
    // Prima esecuzione: nessuna penalità retroattiva.
    return { ...stato, ultimoGiornoValutato: chiaveIeri };
  }
  if (stato.ultimoGiornoValutato >= chiaveIeri) return stato;

  const giorniFatta = new Set(eventi.filter((e) => e.tipo === 'fatta').map((e) => chiaveGiorno(e.momento)));
  const daValutare = stato.giorniInScadenza.filter((k) => k > stato.ultimoGiornoValutato! && k <= chiaveIeri);
  const digiuno = daValutare.filter((k) => !giorniFatta.has(k)).length;

  return {
    ...stato,
    fame: limitaFame(stato.fame + digiuno * FAME_PER_GIORNO_DIGIUNO),
    ultimoGiornoValutato: chiaveIeri,
    giorniInScadenza: stato.giorniInScadenza.filter((k) => k >= chiaveGiorno(aggiungiGiorni(oggi, -GIORNI_MEMORIA))),
  };
}

/** Giorni di calendario dall'ultima Fatta (0 se oggi o se non c'è storia). */
export function giorniDiDigiuno(eventi: Evento[], adesso: number): number {
  let ultima = -Infinity;
  for (const e of eventi) if (e.tipo === 'fatta' && e.momento > ultima) ultima = e.momento;
  if (ultima === -Infinity) {
    const prima = eventi.reduce((m, e) => Math.min(m, e.momento), Infinity);
    if (prima === Infinity) return 0;
    ultima = prima;
  }
  const diff = inizioGiorno(adesso) - inizioGiorno(ultima);
  return Math.max(0, Math.round(diff / 86_400_000));
}

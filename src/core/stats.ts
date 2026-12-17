// Numeri della settimana e revisione della domenica.

import type { Azione, Evento, Fonte, StatoAlligatore } from './types';
import { chiaveGiorno, eDomenica, GIORNO, inizioSettimana } from './time';

export interface NumeriSettimana {
  fontiAggiunte: number;
  azioniFatte: number;
}

/** Da lunedì 00:00 a adesso. */
export function numeriSettimana(fonti: Fonte[], eventi: Evento[], adesso: number): NumeriSettimana {
  const da = inizioSettimana(adesso);
  return {
    fontiAggiunte: fonti.filter((f) => f.data >= da && f.data <= adesso).length,
    azioniFatte: eventi.filter((e) => e.tipo === 'fatta' && e.momento >= da && e.momento <= adesso).length,
  };
}

/** La domenica, se la revisione non è ancora stata fatta oggi. */
export function proponiRevisione(stato: StatoAlligatore, adesso: number): boolean {
  return eDomenica(adesso) && stato.revisioneFatta !== chiaveGiorno(adesso);
}

export const GIORNI_TRA_BACKUP = 14;
export const GIORNI_RIMANDO_BACKUP = 3;

/**
 * Serve ricordare di salvare una copia dei dati? Sì se ci sono dati da
 * perdere e l'ultima copia (o, se non ce n'è mai stata una, la prima azione)
 * ha più di 14 giorni, e il promemoria non è stato rimandato.
 */
export function serveBackup(stato: StatoAlligatore, azioni: Azione[], adesso: number): boolean {
  if (azioni.length === 0) return false;
  if (stato.backupRimandatoFino !== undefined && adesso < stato.backupRimandatoFino) return false;
  const riferimento = stato.ultimoBackup ?? Math.min(...azioni.map((a) => a.creata));
  return adesso - riferimento >= GIORNI_TRA_BACKUP * GIORNO;
}

export type ModoNuovaScheda = 'completa' | 'tranquilla';

/**
 * Tana completa alla prima nuova scheda del giorno, pagina tranquilla dopo.
 * Sempre completa quando la apri di proposito: clic su una notifica
 * (?azione=…), "Apri la Tana" (?tana=1), Palude, Pancia o Fonti (#palude, #pancia, #fonti),
 * o se l'impostazione è spenta.
 */
export function modoNuovaScheda(o: {
  tanaVistaIl?: string;
  unaVoltaAlGiorno: boolean;
  adesso: number;
  cerca: string;
  hash: string;
}): ModoNuovaScheda {
  if (!o.unaVoltaAlGiorno) return 'completa';
  const parametri = new URLSearchParams(o.cerca);
  if (parametri.has('azione') || parametri.has('tana')) return 'completa';
  if (o.hash === '#palude' || o.hash === '#pancia' || o.hash === '#fonti') return 'completa';
  return o.tanaVistaIl === chiaveGiorno(o.adesso) ? 'tranquilla' : 'completa';
}

// --- Fonti: quali libri, corsi e video ti hanno cambiato davvero ---

export interface StatisticaFonte {
  fonte: Fonte;
  /** Azioni nate da questa fonte */
  nate: number;
  attive: number;
  palude: number;
  abitudini: number;
  /** Singole concluse, nella Pancia */
  concluse: number;
  buttate: number;
  /** Quante volte hai premuto Fatta sulle sue azioni */
  volteFatta: number;
  /** Momento (ms) dell'ultima Fatta, se c'è */
  ultimaFatta?: number;
}

export interface StatisticheFonti {
  fonti: StatisticaFonte[];
  /** Azioni che non hanno una fonte */
  senzaFonte: number;
}

/**
 * Una riga per fonte, ordinate per quante volte hai messo in pratica le loro
 * azioni; a parità, per abitudini, poi per azioni nate, poi per titolo.
 */
export function statisticheFonti(fonti: Fonte[], azioni: Azione[], eventi: Evento[]): StatisticheFonti {
  const perFonte = new Map<string, StatisticaFonte>();
  for (const f of fonti) {
    perFonte.set(f.id, { fonte: f, nate: 0, attive: 0, palude: 0, abitudini: 0, concluse: 0, buttate: 0, volteFatta: 0 });
  }

  const fonteDiAzione = new Map<string, string>();
  let senzaFonte = 0;
  for (const a of azioni) {
    const s = a.fonteId ? perFonte.get(a.fonteId) : undefined;
    if (!s) {
      senzaFonte += 1;
      continue;
    }
    fonteDiAzione.set(a.id, a.fonteId!);
    s.nate += 1;
    if (a.stato === 'attiva') s.attive += 1;
    else if (a.stato === 'palude') s.palude += 1;
    else if (a.stato === 'abitudine') s.abitudini += 1;
    else if (a.stato === 'fatta') s.concluse += 1;
    else if (a.stato === 'scartata') s.buttate += 1;
  }

  for (const e of eventi) {
    if (e.tipo !== 'fatta' || !e.azioneId) continue;
    const fonteId = fonteDiAzione.get(e.azioneId);
    const s = fonteId ? perFonte.get(fonteId) : undefined;
    if (!s) continue;
    s.volteFatta += 1;
    if (s.ultimaFatta === undefined || e.momento > s.ultimaFatta) s.ultimaFatta = e.momento;
  }

  const elenco = [...perFonte.values()].sort(
    (a, b) =>
      b.volteFatta - a.volteFatta ||
      b.abitudini - a.abitudini ||
      b.nate - a.nate ||
      a.fonte.titolo.localeCompare(b.fonte.titolo, 'it'),
  );
  return { fonti: elenco, senzaFonte };
}

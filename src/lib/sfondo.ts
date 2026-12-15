// Sfondo della nuova scheda: quello predefinito oppure un'immagine scelta da te.
// Tutto resta in browser.storage.local, sotto la chiave "sfondo" (fuori dall'export JSON).

import { browser } from 'wxt/browser';
import { dimensioniRidotte, tipoSfondoValido } from '../core/sfondo';

export const SFONDO_PREDEFINITO = '/img/sfondo.webp';
const CHIAVE = 'sfondo';

export interface SfondoPersonale {
  /** L'immagine ridotta, come data URL WebP */
  immagine: string;
  /** Nome del file scelto, solo per mostrarlo nelle Impostazioni */
  nome: string;
}

export async function leggiSfondo(): Promise<SfondoPersonale | null> {
  const r = await browser.storage.local.get(CHIAVE);
  const s = r[CHIAVE] as Partial<SfondoPersonale> | undefined;
  if (!s || typeof s.immagine !== 'string' || !s.immagine.startsWith('data:image/')) return null;
  return { immagine: s.immagine, nome: typeof s.nome === 'string' ? s.nome : '' };
}

/** Indirizzo dell'immagine da mostrare: la tua se c'è, altrimenti quella predefinita. */
export function urlSfondo(s: SfondoPersonale | null): string {
  return s ? s.immagine : SFONDO_PREDEFINITO;
}

/**
 * Riduce l'immagine scelta (lato lungo al massimo 2560 px), la converte in
 * WebP e la salva. Tutto avviene nella pagina: nessuna connessione.
 */
export async function salvaSfondo(file: File): Promise<void> {
  if (!tipoSfondoValido(file.type)) throw new Error('Formato non supportato: scegli un JPG, PNG, WebP o GIF.');
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    throw new Error('Non riesco a leggere questa immagine. Prova con un altro file.');
  }
  const { larghezza, altezza } = dimensioniRidotte(bitmap.width, bitmap.height);
  const canvas = document.createElement('canvas');
  canvas.width = larghezza;
  canvas.height = altezza;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Il browser non riesce a elaborare l\'immagine.');
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(bitmap, 0, 0, larghezza, altezza);
  bitmap.close();
  const immagine = canvas.toDataURL('image/webp', 0.82);
  await browser.storage.local.set({ [CHIAVE]: { immagine, nome: file.name } satisfies SfondoPersonale });
}

/** Torna allo sfondo predefinito. */
export async function rimuoviSfondo(): Promise<void> {
  await browser.storage.local.remove(CHIAVE);
}

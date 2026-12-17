// Sfondo personalizzato della nuova scheda: regole pure, senza API del browser.

/** Lato lungo massimo dello sfondo salvato: basta per uno schermo grande. */
export const LATO_MASSIMO_SFONDO = 2560;

/** Tipi di immagine che si possono scegliere come sfondo. */
export const TIPI_SFONDO = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

export function tipoSfondoValido(tipo: string): boolean {
  return TIPI_SFONDO.includes(tipo);
}

/**
 * Riduce le dimensioni mantenendo le proporzioni, così che il lato lungo non
 * superi `max`. Le immagini già piccole restano come sono.
 */
export function dimensioniRidotte(larghezza: number, altezza: number, max = LATO_MASSIMO_SFONDO): { larghezza: number; altezza: number } {
  if (larghezza <= 0 || altezza <= 0) throw new Error('Dimensioni non valide');
  const lato = Math.max(larghezza, altezza);
  if (lato <= max) return { larghezza, altezza };
  const f = max / lato;
  return { larghezza: Math.max(1, Math.round(larghezza * f)), altezza: Math.max(1, Math.round(altezza * f)) };
}

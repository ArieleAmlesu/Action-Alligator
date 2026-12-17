import { describe, expect, it } from 'vitest';
import { dimensioniRidotte, tipoSfondoValido } from '../src/core/sfondo';

describe('sfondo personalizzato', () => {
  it('riduce le immagini grandi mantenendo le proporzioni', () => {
    expect(dimensioniRidotte(5120, 2880)).toEqual({ larghezza: 2560, altezza: 1440 });
    expect(dimensioniRidotte(3000, 4000)).toEqual({ larghezza: 1920, altezza: 2560 });
    expect(dimensioniRidotte(4000, 1000, 2000)).toEqual({ larghezza: 2000, altezza: 500 });
  });

  it('lascia come sono le immagini già piccole', () => {
    expect(dimensioniRidotte(1672, 941)).toEqual({ larghezza: 1672, altezza: 941 });
    expect(dimensioniRidotte(2560, 2560)).toEqual({ larghezza: 2560, altezza: 2560 });
  });

  it('non accetta dimensioni assurde', () => {
    expect(() => dimensioniRidotte(0, 100)).toThrow();
  });

  it('accetta solo i formati immagine comuni', () => {
    for (const t of ['image/jpeg', 'image/png', 'image/webp', 'image/gif']) expect(tipoSfondoValido(t)).toBe(true);
    for (const t of ['image/svg+xml', 'application/pdf', 'text/html', '']) expect(tipoSfondoValido(t)).toBe(false);
  });
});

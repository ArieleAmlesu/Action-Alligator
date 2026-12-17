import { describe, expect, it } from 'vitest';
import { modoNuovaScheda } from '../src/core/stats';
import { d } from './helpers';

const ADESSO = d(2026, 12, 15, 10);
const base = { unaVoltaAlGiorno: true, adesso: ADESSO, cerca: '', hash: '' };

describe('Tana una volta al giorno', () => {
  it('la prima nuova scheda del giorno mostra la Tana completa', () => {
    expect(modoNuovaScheda(base)).toBe('completa');
    expect(modoNuovaScheda({ ...base, tanaVistaIl: '2026-12-14' })).toBe('completa');
  });

  it('le successive dello stesso giorno sono tranquille', () => {
    expect(modoNuovaScheda({ ...base, tanaVistaIl: '2026-12-15' })).toBe('tranquilla');
  });

  it('il giorno dopo torna la Tana completa', () => {
    expect(modoNuovaScheda({ ...base, tanaVistaIl: '2026-12-15', adesso: d(2026, 12, 16, 0, 5) })).toBe('completa');
  });

  it('notifica, "Apri la Tana", Palude e Pancia la aprono sempre completa', () => {
    const vista = { ...base, tanaVistaIl: '2026-12-15' };
    expect(modoNuovaScheda({ ...vista, cerca: '?azione=a1' })).toBe('completa');
    expect(modoNuovaScheda({ ...vista, cerca: '?tana=1' })).toBe('completa');
    expect(modoNuovaScheda({ ...vista, hash: '#palude' })).toBe('completa');
    expect(modoNuovaScheda({ ...vista, hash: '#pancia' })).toBe('completa');
  });

  it('con l\'impostazione spenta è sempre completa', () => {
    expect(modoNuovaScheda({ ...base, tanaVistaIl: '2026-12-15', unaVoltaAlGiorno: false })).toBe('completa');
  });
});

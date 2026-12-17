import { describe, expect, it } from 'vitest';
import { modoNuovaScheda, statisticheFonti } from '../src/core/stats';
import type { Evento, Fonte } from '../src/core/types';
import { azione, d } from './helpers';

const fonte = (id: string, titolo: string, tipo: Fonte['tipo'] = 'libro'): Fonte => ({ id, titolo, tipo, data: d(2026, 11, 1) });
const fatta = (azioneId: string, momento: number): Evento => ({ id: `${azioneId}-${momento}`, tipo: 'fatta', azioneId, momento });

describe('statisticheFonti', () => {
  const atomic = fonte('f1', 'Atomic Habits');
  const corso = fonte('f2', 'Corso di Excel', 'corso');
  const video = fonte('f3', 'Video sul sonno', 'video');

  const azioni = [
    azione({ id: 'a1', fonteId: 'f1', stato: 'attiva' }),
    azione({ id: 'a2', fonteId: 'f1', stato: 'abitudine' }),
    azione({ id: 'a3', fonteId: 'f1', stato: 'scartata' }),
    azione({ id: 'b1', fonteId: 'f2', stato: 'fatta', tipo: 'singola' }),
    azione({ id: 'b2', fonteId: 'f2', stato: 'palude' }),
    azione({ id: 'c1', fonteId: 'f3', stato: 'attiva' }),
    azione({ id: 'x1', stato: 'attiva' }),
    azione({ id: 'x2', fonteId: 'fonte-sparita', stato: 'attiva' }),
  ];
  const eventi: Evento[] = [
    fatta('a1', d(2026, 11, 3)),
    fatta('a2', d(2026, 11, 5)),
    fatta('a2', d(2026, 11, 9)),
    fatta('b1', d(2026, 11, 4)),
    fatta('x1', d(2026, 11, 6)),
    { id: 'n', tipo: 'non_ancora', azioneId: 'c1', momento: d(2026, 11, 7) },
  ];

  it('conta le azioni per stato e le volte Fatta', () => {
    const r = statisticheFonti([atomic, corso, video], azioni, eventi);
    const a = r.fonti.find((s) => s.fonte.id === 'f1')!;
    expect(a).toMatchObject({ nate: 3, attive: 1, abitudini: 1, buttate: 1, palude: 0, concluse: 0, volteFatta: 3 });
    expect(a.ultimaFatta).toBe(d(2026, 11, 9));
    const c = r.fonti.find((s) => s.fonte.id === 'f2')!;
    expect(c).toMatchObject({ nate: 2, concluse: 1, palude: 1, volteFatta: 1 });
    const v = r.fonti.find((s) => s.fonte.id === 'f3')!;
    expect(v).toMatchObject({ nate: 1, attive: 1, volteFatta: 0 });
    expect(v.ultimaFatta).toBeUndefined();
  });

  it('ordina per volte Fatta, poi abitudini, azioni nate e titolo', () => {
    const r = statisticheFonti([video, corso, atomic], azioni, eventi);
    expect(r.fonti.map((s) => s.fonte.id)).toEqual(['f1', 'f2', 'f3']);
    // A parità di tutto, ordine alfabetico.
    const zeta = fonte('z', 'Zeta');
    const alfa = fonte('y', 'Alfa');
    expect(statisticheFonti([zeta, alfa], [], []).fonti.map((s) => s.fonte.titolo)).toEqual(['Alfa', 'Zeta']);
    // A parità di Fatta, vince chi ha più abitudini.
    const r2 = statisticheFonti(
      [fonte('p', 'P'), fonte('q', 'Q')],
      [azione({ id: 'p1', fonteId: 'p', stato: 'attiva' }), azione({ id: 'q1', fonteId: 'q', stato: 'abitudine' })],
      [fatta('p1', 1), fatta('q1', 2)],
    );
    expect(r2.fonti.map((s) => s.fonte.id)).toEqual(['q', 'p']);
  });

  it('conta le azioni senza fonte (o con una fonte che non esiste più)', () => {
    expect(statisticheFonti([atomic, corso, video], azioni, eventi).senzaFonte).toBe(2);
  });

  it('nessuna fonte', () => {
    expect(statisticheFonti([], [], [])).toEqual({ fonti: [], senzaFonte: 0 });
  });
});

describe('Fonti nella nuova scheda', () => {
  it('#fonti apre sempre la Tana completa', () => {
    expect(
      modoNuovaScheda({ unaVoltaAlGiorno: true, adesso: d(2026, 12, 17, 10), cerca: '', hash: '#fonti', tanaVistaIl: '2026-12-17' }),
    ).toBe('completa');
  });
});

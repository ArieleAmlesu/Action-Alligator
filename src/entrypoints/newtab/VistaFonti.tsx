import type { Dati } from '../../core/io';
import { statisticheFonti, type StatisticaFonte } from '../../core/stats';
import type { TipoFonte } from '../../core/types';

const NOME_TIPO: Record<TipoFonte, string> = {
  libro: 'Libro',
  video: 'Video',
  corso: 'Corso',
  esperienza: 'Esperienza',
  altro: 'Altro',
};

const data = (ms: number) => new Date(ms).toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' });

/** Singolare o plurale: 1 azione, 3 azioni. */
const conta = (n: number, uno: string, tanti: string) => `${n === 1 ? uno : tanti}`;

/** I numeri di una fonte: solo quelli diversi da zero. */
function numeri(s: StatisticaFonte): { n: number; testo: string }[] {
  const voci = [
    { n: s.nate, testo: conta(s.nate, 'azione nata', 'azioni nate') },
    { n: s.volteFatta, testo: conta(s.volteFatta, 'volta Fatta', 'volte Fatta') },
    { n: s.abitudini, testo: conta(s.abitudini, 'abitudine', 'abitudini') },
    { n: s.concluse, testo: 'nella Pancia' },
    { n: s.attive, testo: conta(s.attive, 'attiva', 'attive') },
    { n: s.palude, testo: 'in Palude' },
    { n: s.buttate, testo: conta(s.buttate, 'buttata', 'buttate') },
  ];
  return voci.filter((v) => v.n > 0);
}

/** Quali libri, corsi e video ti hanno cambiato davvero. */
export function VistaFonti({ dati }: { dati: Dati }) {
  const { fonti, senzaFonte } = statisticheFonti(dati.fonti, dati.azioni, dati.eventi);
  const regina = fonti[0] && fonti[0].volteFatta > 0 ? fonti[0] : undefined;

  return (
    <>
      {regina && (
        <section className="scheda fonte-regina" aria-labelledby="titolo-regina">
          <p className="muto piccolo" style={{ margin: 0 }}>
            La fonte che ti ha cambiato di più
          </p>
          <h2 id="titolo-regina" style={{ margin: 'var(--s-1) 0' }}>
            {regina.fonte.titolo}
          </h2>
          <p style={{ margin: 0 }}>
            Hai messo in pratica le sue azioni{' '}
            <strong>
              {regina.volteFatta} {conta(regina.volteFatta, 'volta', 'volte')}
            </strong>
            {regina.abitudini > 0 && (
              <>
                , e {regina.abitudini === 1 ? 'una è diventata abitudine' : `${regina.abitudini} sono diventate abitudini`}
              </>
            )}
            .
          </p>
        </section>
      )}

      <section className="scheda" aria-labelledby="titolo-fonti">
        <h2 id="titolo-fonti">Le tue fonti ({fonti.length})</h2>
        {fonti.length === 0 ? (
          <p>
            Ancora nessuna fonte. Quando aggiungi un'azione, scrivi da quale libro, video o corso l'hai imparata: qui
            vedrai quali ti hanno cambiato davvero.
          </p>
        ) : (
          <>
            <p className="muto piccolo">Ordinate per quante volte hai messo in pratica le loro azioni.</p>
            <ul className="pulita">
              {fonti.map((s) => (
                <li key={s.fonte.id}>
                  <div className="azione-contesto" style={{ alignItems: 'center' }}>
                    <h3 className="fonte-titolo">{s.fonte.titolo}</h3>
                    <span className="etichetta">{NOME_TIPO[s.fonte.tipo]}</span>
                  </div>
                  <ul className="fonte-numeri">
                    {numeri(s).map((v) => (
                      <li key={v.testo}>
                        <strong>{v.n}</strong> {v.testo}
                      </li>
                    ))}
                  </ul>
                  <p className="muto piccolo" style={{ margin: 0 }}>
                    Aggiunta il {data(s.fonte.data)}
                    {s.ultimaFatta !== undefined && <>. Ultima Fatta il {data(s.ultimaFatta)}</>}.
                  </p>
                </li>
              ))}
            </ul>
          </>
        )}
        {senzaFonte > 0 && (
          <p className="muto piccolo" style={{ marginTop: 'var(--s-3)' }}>
            {senzaFonte} {conta(senzaFonte, 'azione', 'azioni')} senza fonte.
          </p>
        )}
      </section>
    </>
  );
}

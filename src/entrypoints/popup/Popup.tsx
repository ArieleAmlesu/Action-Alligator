import { browser } from 'wxt/browser';
import { ETICHETTE_UMORE, umore } from '../../core/hunger';
import { silenzio, terminaSilenzio, MINUTI_SILENZIO } from '../../lib/operazioni';
import { AggiuntaVeloce } from '../../ui/AggiuntaVeloce';
import { formattaOra, minutiRimasti } from '../../ui/format';
import { useAdesso, useDati } from '../../ui/useDati';

export function Popup() {
  const dati = useDati();
  const adesso = useAdesso();
  if (!dati) return <main className="popup" style={{ minHeight: 200 }} aria-busy="true" />;

  const fino = dati.stato.silenzioFino && dati.stato.silenzioFino > adesso ? dati.stato.silenzioFino : undefined;

  async function apriTana() {
    await browser.tabs.create({ url: browser.runtime.getURL('/newtab.html?tana=1') });
    window.close();
  }

  const u = umore(dati.stato.fame);

  return (
    <main className="popup">
      <header className="popup-testata">
        <img src="/img/alligatore.webp" alt="" width={44} height={44} />
        <div className="popup-titolo">
          <h1>Action Alligator</h1>
          <span className={`umore umore-${u}`}>{ETICHETTE_UMORE[u]}</span>
        </div>
        <button type="button" onClick={() => void apriTana()}>
          Apri la Tana
        </button>
      </header>

      <section className="scheda" aria-labelledby="titolo-silenzio">
        <h2 id="titolo-silenzio" className="sr-only">
          Silenzio
        </h2>
        {fino ? (
          <div className="riga" style={{ justifyContent: 'space-between' }}>
            <span>
              Silenzio fino alle <strong>{formattaOra(fino)}</strong> ({minutiRimasti(fino, adesso)} min)
            </span>
            <button type="button" onClick={() => void terminaSilenzio()}>
              Termina
            </button>
          </div>
        ) : (
          <>
            <button type="button" className="primario largo" onClick={() => void silenzio()}>
              Silenzio per {MINUTI_SILENZIO} minuti
            </button>
            <p className="muto piccolo" style={{ margin: 'var(--s-2) 0 0' }}>
              Nessuna notifica e nessuna penalità.
            </p>
          </>
        )}
      </section>

      <section className="scheda" style={{ marginBottom: 0 }} aria-labelledby="titolo-aggiunta">
        <h2 id="titolo-aggiunta">Aggiunta veloce</h2>
        <AggiuntaVeloce fonti={dati.fonti} compatta />
      </section>
    </main>
  );
}

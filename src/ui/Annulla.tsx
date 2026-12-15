import { useEffect, useRef, useState } from 'react';
import { annulla, type Ricevuta } from '../lib/operazioni';

const DURATA_MS = 8000;

type Offerta = { ricevuta: Ricevuta; testo: string; n: number };
let mostra: ((o: Offerta) => void) | null = null;
let contatore = 0;

/** Mostra per 8 secondi un messaggio con il pulsante Annulla. */
export function offriAnnulla(ricevuta: Ricevuta, testo: string): void {
  contatore += 1;
  mostra?.({ ricevuta, testo, n: contatore });
}

/** Il messaggio in basso nella pagina. Va montato una volta sola. */
export function BarraAnnulla() {
  const [offerta, setOfferta] = useState<Offerta | null>(null);
  const [annullato, setAnnullato] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    mostra = (o) => {
      setAnnullato(false);
      setOfferta(o);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setOfferta(null), DURATA_MS);
    };
    return () => {
      mostra = null;
      clearTimeout(timer.current);
    };
  }, []);

  async function clicAnnulla() {
    if (!offerta) return;
    clearTimeout(timer.current);
    await annulla(offerta.ricevuta);
    setAnnullato(true);
    timer.current = setTimeout(() => setOfferta(null), 2500);
  }

  return (
    <div className="barra-annulla" role="status" aria-live="polite">
      {offerta && (
        <div className="barra-annulla-box" key={offerta.n}>
          <span>{annullato ? 'Annullato: tutto com\'era prima.' : offerta.testo}</span>
          {!annullato && (
            <button type="button" onClick={() => void clicAnnulla()}>
              Annulla
            </button>
          )}
        </div>
      )}
    </div>
  );
}

# Action Alligator 🐊

Estensione per **Firefox** che ti ricorda di **applicare** ciò che hai già imparato da libri, video, corsi ed esperienze.

- Ti mostra sempre **un'azione specifica** ("Quando apro il portatile, scrivo le 3 priorità"), mai frasi generiche.
- **Non aggiunge mai attrito all'imparare**: niente blocchi, niente overlay, niente video fermati.
- Funziona **solo sul tuo computer**: nessun server, nessuna analytics, nessuna richiesta di rete.

---

## 1. Requisiti (una volta sola)

Installa questi tre programmi su Windows:

1. **Node.js LTS**: <https://nodejs.org> → pulsante "LTS" → installa con le opzioni predefinite.
2. **Git**: <https://git-scm.com/download/win> → installa con le opzioni predefinite.
3. **Firefox** (versione 142 o più recente).

Per controllare che siano installati, apri il **Prompt dei comandi** (tasto Windows, scrivi `cmd`, Invio) e scrivi:

```
node -v
git --version
```

Devono comparire due numeri di versione.

> Se usi PowerShell e compare un errore tipo "npm.ps1 non può essere caricato", usa il **Prompt dei comandi** (`cmd`) invece di PowerShell: tutti i comandi qui sotto funzionano lì.

## 2. Scaricare e compilare

Nel Prompt dei comandi:

```
cd %USERPROFILE%\Documents
git clone https://github.com/ArieleAmlesu/Action-Alligator.git
cd Action-Alligator
npm install
npm run build
```

Alla fine trovi l'estensione pronta nella cartella `.output\firefox-mv3`.

## 3. Prova veloce (temporanea)

1. Apri Firefox e scrivi nella barra degli indirizzi: `about:debugging`
2. A sinistra clicca **Questo Firefox**.
3. Clicca **Carica componente aggiuntivo temporaneo…**
4. Scegli il file `Documents\Action-Alligator\.output\firefox-mv3\manifest.json`.

⚠️ **Così l'estensione sparisce quando chiudi Firefox** e i dati di prova vanno persi. Per usarla davvero segui il punto 4.

## 4. Installazione permanente (firmata da Mozilla, non pubblica)

Firefox accetta in modo permanente solo estensioni firmate da Mozilla. La firma è gratuita e l'estensione **non** viene pubblicata nel catalogo: resta solo tua.

1. Nel Prompt dei comandi, dentro la cartella del progetto:
   ```
   npm run zip
   ```
   Nella cartella `.output` trovi due file:
   - `action-alligator-<versione>-firefox.zip` → l'estensione
   - `action-alligator-<versione>-sources.zip` → il codice sorgente
2. Vai su <https://addons.mozilla.org/developers> e accedi (o crea un account Firefox gratuito).
3. Clicca **Invia un nuovo componente aggiuntivo**.
4. Scegli **"Distribuzione autonoma"** (*On your own*), **non** "Su questo sito".
5. Carica il file `action-alligator-<versione>-firefox.zip`.
6. Se chiede se il codice è stato generato o minimizzato da strumenti, rispondi **Sì** e carica `action-alligator-<versione>-sources.zip`. Per chi deve ricompilarlo, le istruzioni sono quelle del punto 2 di questo README.
7. Completa l'invio. Dopo qualche minuto la versione risulta firmata: nella pagina della versione scarica il file **.xpi**.
8. Trascina il file `.xpi` in una finestra di Firefox e conferma **Aggiungi**.
   In alternativa: `about:addons` → icona dell'ingranaggio → **Installa componente aggiuntivo da file…**

### La nuova scheda

Action Alligator sostituisce la pagina della nuova scheda con **la Tana**. La prima volta che apri una nuova scheda, Firefox può chiederti se vuoi **mantenere le modifiche** fatte dall'estensione: clicca **Mantieni le modifiche** (*Keep Changes*). Altrimenti Firefox ripristina la nuova scheda normale e la Tana non compare.

Per vedere la Tana puoi anche cliccare l'icona dell'alligatore nella barra degli strumenti → **Apri la Tana**.

**Una volta al giorno.** La Tana completa compare alla **prima** nuova scheda di ogni giorno. Le nuove schede successive mostrano una **pagina tranquilla**: una riga con l'azione del momento e il link **Apri la Tana**. Cliccando una notifica, o "Apri la Tana" dal popup, la Tana si apre sempre completa. Se la preferisci sempre completa: Impostazioni → **Nuova scheda** → togli la spunta.

**Sfondo.** La nuova scheda ha come sfondo un paesaggio preistorico al tramonto. Per metterne uno tuo: Impostazioni → **Sfondo della nuova scheda** → **Scegli un'immagine…** (JPG, PNG, WebP o GIF). L'immagine viene ridotta e resta solo nel tuo Firefox. Non entra nell'export JSON: se cambi computer, sceglila di nuovo. Per tornare al paesaggio: **Torna allo sfondo predefinito**.

### Far partire Firefox all'accensione del computer (consigliato)

L'estensione funziona solo quando Firefox è aperto: con il computer acceso ma Firefox chiuso, i promemoria non arrivano. Per farlo partire da solo quando accendi Windows:

1. Premi insieme i tasti **Windows + R**: si apre la finestra "Esegui".
2. Scrivi `shell:startup` e premi **Invio**: si apre la cartella "Esecuzione automatica".
3. Nella cartella, fai clic col tasto destro su uno spazio vuoto → **Nuovo** → **Collegamento**.
4. Nel campo del percorso incolla (virgolette comprese):
   ```
   "C:\Program Files\Mozilla Firefox\firefox.exe"
   ```
   Poi clicca **Avanti**, scrivi `Firefox` come nome e clicca **Fine**.

Dal prossimo avvio di Windows, Firefox si apre da solo.

Se il percorso non funziona, puoi copiare nella cartella l'icona di Firefox che hai sul desktop: tasto destro sull'icona → **Copia**, poi nella cartella tasto destro → **Incolla**.

Per toglierlo, cancella il collegamento da quella cartella.

## 5. Aggiornamenti

### Se ti mando io i file pronti (il modo più semplice)
Ricevi due file: `action-alligator-<versione>-firefox.zip` e `action-alligator-<versione>-sources.zip`.

1. **Esporta i tuoi dati** per sicurezza: Tana → **Impostazioni** → **Esporta JSON**.
2. Vai su <https://addons.mozilla.org/developers> → **My Add-ons** → **Action Alligator**.
3. Clicca **Upload New Version** (Carica nuova versione) → scegli **On your own** (distribuzione autonoma) → carica lo zip `-firefox.zip` → spunta solo **Firefox** → **Continue**.
4. Alla domanda sul codice sorgente rispondi **Yes** e carica lo zip `-sources.zip` → **Continue** → **Submit Version**.
5. Quando la versione risulta firmata (**Approved**), scarica il file `.xpi` e trascinalo in Firefox: si installa **sopra** la vecchia. I dati restano, perché l'ID dell'estensione è sempre lo stesso (`action-alligator@ariel.local`).
6. Se qualcosa è andato storto con i dati: Impostazioni → **Importa JSON** → scegli il file esportato al punto 1.

### Se costruisci tu i file
1. Nel Prompt dei comandi, dentro la cartella del progetto:
   ```
   git pull
   npm install
   ```
2. Apri `package.json` con un editor di testo e **alza il numero di versione** (per esempio da `"0.2.0"` a `"0.2.1"`): Mozilla rifiuta una versione già usata.
3. Crea i due zip con `npm run zip` (finiscono nella cartella `.output`), poi segui i passi 2-6 qui sopra.

---

## Come funziona

### Le azioni

Ogni azione ha: **quando** (il momento), **farò** (l'azione), una **versione da 2 minuti** e un tipo (**ricorrente** o **una volta sola**). Facoltativamente la **fonte** da cui l'hai imparata.

- **Massimo 3 azioni attive.** Le altre aspettano nella **Palude**. Se provi ad attivarne una quarta, la Tana ti chiede quale chiudere.
- **Fatta**:
  - per le ricorrenti fa salire il livello e allunga l'attesa: 1, 2, 4, 7, 14, 30 giorni;
  - al quinto Fatta ti chiede **"È diventata abitudine?"**. Sì: la ricontrolla ogni 30 giorni e libera il posto. No: torna a un ritmo di 7 giorni;
  - per le singole va nella **Pancia** e libera il posto.
- **Non ancora**: torna domani. Al terzo di fila ti propone **Rimpicciolisci**, **Cambia momento** o **Butta**.
- **Più tardi**: torna fra 2 ore.
- **La faccio alle…**: tra 30 minuti, stasera o domani (orari modificabili nelle impostazioni). Crea un promemoria a quell'ora.
- **La domenica** la Tana ti propone una revisione di 5 minuti.
- **Annulla**: dopo Fatta, Non ancora, Butta, Chiudi o In Palude compare per 8 secondi un messaggio in basso con il pulsante **Annulla**, che rimette tutto com'era (azione, fame e storico).

### La fame dell'alligatore

Parte da 4 e va da 0 a 10:

| Cosa succede | Fame |
|---|---|
| Un giorno con azioni in scadenza e nessuna Fatta (solo se quel giorno hai aperto Firefox: i giorni a computer spento non contano) | +2 |
| Ogni 2 promemoria ignorati | +1 |
| Non ancora | +0,5 |
| Fatta | −3 |
| Silenzio, Più tardi, La faccio alle… | 0 |

Gli stati sono: **Sazio** (0-2), **Vigile** (3-5), **Affamato** (6-8) e **Feroce** (9-10). Più ha fame, più promemoria al giorno può mandarti: 1, 2, 3 o 4.

### Promemoria

- **Appuntamento fisso alle 18:00** (modificabile o disattivabile nelle impostazioni). Ogni giorno a quell'ora arriva l'azione del giorno.
  - Se a quell'ora il computer è spento, o non lo stai usando, arriva **appena torni**, entro 4 ore e mai il giorno dopo.
  - Conta come uno dei promemoria del giorno.
- Gli altri promemoria arrivano a orari casuali **dentro gli orari attivi**, lontani dall'appuntamento.
- Non arrivano mai nelle finestre di silenzio, né durante il **Silenzio** (45 minuti, dal popup, senza penalità), né se non stai usando il computer.
- Le notifiche di Firefox non hanno pulsanti: **clicca la notifica** e si apre la Tana con l'azione evidenziata.
- Una notifica chiusa, o non cliccata entro 30 minuti, conta come ignorata.

### Fonti

Dalla Tana, pulsante **Fonti** nella colonna di destra. Per ogni libro, corso, video o esperienza vedi:
- quante azioni ne sono nate;
- quante volte le hai fatte;
- quante sono diventate abitudini, quante sono concluse, attive, in Palude o buttate.

Le fonti sono ordinate per quante volte hai messo in pratica le loro azioni. In cima compare **la fonte che ti ha cambiato di più**. Ti aiuta a scegliere cosa leggere o guardare dopo.

### Copia dei dati

Se passano 2 settimane senza che tu abbia salvato una copia, la Tana te lo ricorda con un riquadro: **Salva una copia adesso** oppure **Più tardi** (te lo ripropone dopo 3 giorni).

### Post-it (facoltativo, spento di default)

Nelle impostazioni puoi attivare un piccolo post-it, solo sui siti che scegli. Firefox ti chiede il permesso **solo per quei siti**. È un riquadro piccolo nell'angolo in basso a sinistra: si chiude con la ×, sparisce a schermo intero e non ferma mai i video.

## Privacy

- Tutti i dati restano in `browser.storage.local`, sul tuo computer.
- Nessun server, nessuna analytics, nessun codice remoto.
- Anche il carattere dei titoli (**Zilla Slab**, di Mozilla, licenza OFL) è incluso nell'estensione: non viene scaricato da internet.
- Nella build di produzione una Content Security Policy (`connect-src 'none'`) impedisce alle pagine dell'estensione qualsiasi richiesta di rete, anche per errore.
- Permessi:

| Permesso | A cosa serve |
|---|---|
| `storage` | Salvare i dati |
| `alarms` | Programmare i promemoria |
| `notifications` | Mostrarli |
| `idle` | Inviarli solo quando stai usando il computer |
| `scripting` | Mostrare il post-it, solo sui siti che autorizzi tu |

## Per sviluppatori

| Comando | Cosa fa |
|---|---|
| `npm run dev` | Avvia Firefox con l'estensione e il ricaricamento automatico |
| `npm run build` | Crea la build Firefox MV3 in `.output/firefox-mv3` |
| `npm run zip` | Crea lo zip per Firefox e lo zip dei sorgenti in `.output/` |
| `npm test` | Esegue i test (Vitest) |
| `npm run compile` | Controlla i tipi TypeScript |
| `npm run lint:firefox` | Controlla la build con `web-ext lint` (va lanciato dopo `build`) |

La logica (ritmo, fame, pianificazione, messaggi) sta in funzioni pure in `src/core/`, separate dalle API del browser, ed è coperta dai test in `tests/`.

Le illustrazioni originali (icona, alligatore con il mantello e paesaggio preistorico dello sfondo) sono in `assets/`. Da lì derivano:
- le icone in `public/icon/` (16-128 px, con angoli arrotondati trasparenti);
- le immagini dell'interfaccia in `public/img/`, compreso lo sfondo predefinito `sfondo.webp`.

Per rigenerarle dopo aver cambiato le illustrazioni (facoltativo): `pip install pillow`, poi `python scripts/genera-immagini.py`.

Lo stile sta in `src/ui/style.css`: colori, caratteri (Zilla Slab per i titoli, quello di sistema per il testo), spaziature e angoli sono variabili CSS in cima al file. La nuova scheda è un "diorama da museo": il paesaggio fa da scena e i riquadri da didascalie.

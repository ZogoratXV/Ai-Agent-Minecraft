# Revisione: bronzo_spada_team

**Verdetto:** PRONTO (con 2 ritocchi consigliati) — nessun difetto tra quelli già rifiutati dal cliente: punta combaciante, lama piatta a cubo unico, niente buchi né z-fighting. Restano solo cose minori di finitura.

Nota: `brief.md` non esiste nel progetto, quindi ho usato `feedback.md` (2026-11-30) e le lezioni dello stile. Il brief potrebbe essere assente o superato. Il feedback dice di rifare la spada di bronzo a una mano e confrontarla con `project:bronzo_spada` (approvata), e che la punta è stata corretta a lama larga 5 + rombo di lato 3.5 centrato sulla spalla.

## Bloccanti — il cliente li rifiuterebbe
Nessuno.

## Importanti
- **Riflessi a pixel isolati sulla lama (rischio "puntinato")** — op `pixels` su `blade` north/south: (1,16),(2,15),(1,33),(2,32) in luce e (7,12),(8,11),(7,29),(8,28) in ombra. Evidenza: nel render frontale e nella vista "in mano" si vedono come 4 coppie di puntini sui bordi, non come linee. La lezione chiede "2 riflessi diagonali corti" e il cliente ha già rifiutato il puntinato. Correzione: ridurre a un solo riflesso per lato, oppure allungarlo a un segno di 3–4 px sulla stessa colonna (es. bz5 su 3 righe di fila). Eliminare i riflessi sul lato in ombra (bz3/bz2 su bz2/bz1), che sembrano macchie.
- **Guardia più semplice e opaca di `bronzo_spada`** — cubi `guard_wing_l/r`, `guard_tip_l/r`, `guard_core`. Evidenza: nel confronto con `project:bronzo_spada` la guardia di riferimento ha pezzi angolari in più e un profilo a più livelli. Qui sono due ali a V più due punte, tutte in gb3 (#9a5a40), un marrone piuttosto spento accanto alla lama arancio. È coerente con la sagoma e con la regola "colori vivaci e saturi", ma è meno ricca (15 cubi, nella fascia "armi semplici"). Il cliente vuole vedere se esce meglio dell'originale, e qui la guardia è il punto debole. Correzione: schiarire un po' i toni (gb4/gb3 sulle facce frontali delle ali, un filo bz4 sul bordo superiore) e valutare una seconda coppia di ali più corta, ruotata di 22.5° su un livello parallelo, come nella guardia dell'oricalco v3.

## Minori
- **Raccordo cromatico lama/punta** — `blade_tip`. Il bordo destro della lama è chiaro (colonna bz4), mentre la pendenza destra della punta ha una fascia scura bz1 (riga "531111." nella north). Nel render zoomato la punta ha un'ombra più forte della lama sotto. Non è un buco né una sporgenza, ma uno stacco leggibile. Correzione: scurire meno la fascia (bz2 invece di bz1) o fermarla prima dell'apice.
- **Tono della faccia laterale della punta** — in vista laterale il rettangolo della punta (bz4/bz3 up) è più chiaro del fianco della lama (east bz4 con base bz3). Impercettibile in gioco, ma si può uniformare.
- **Scostamento della punta di 0.125 in z** (z 7.375–8.375 contro 7.5–8.5): voluto dalla lezione anti z-fighting. Nel render laterale zoomato si vede un gradino minimo, a scala di gioco invisibile. Spessore uguale alla lama (1): conforme alla richiesta del cliente.
- **Proporzione lama** — larghezza 5 su 26 (circa 1/5), più "larga" del canone dello stile (1/8–1/10). È la scelta approvata dal cliente (lama a cubo unico larga 5, come `bronzo_spada`), quindi non è un difetto.
- **Validator "70% vicino alla palette"** — è il warning accettato dal cliente (colori vivaci e saturi).

## Cosa funziona (da non toccare)
- Punta: rombo a 45° centrato sulla spalla (y=29), diagonale 4.95 contro lama 5, stesso spessore 1. Guardata in zoom da fronte, retro, lato e 3/4: non sporge dai fianchi e non è più fine della lama. Nessun scalino trasparente.
- Lama piatta a cubo unico, con fasce pulite: filo chiaro, scanalatura scura su una sola colonna chiusa a punta, ombra a destra. Nessun listello o rilievo.
- Impugnatura: alternanza cuoio scuro e cordino rosso, con ghiere in bronzo. Ghiere, pomolo a rombo con spuntone e gemma rossa sulla guardia (punto focale) sono ben leggibili e collegati senza fessure (guardia, ghiera, impugnatura e pomolo si toccano nei render).
- Scala: totale circa 45 unità con display thirdperson 0.57. È l'indicazione del cliente per una spada a una mano, circa 1.6 blocchi nel render "in mano". Il modello sta in -13.5..31.5, dentro i limiti Java.
- Nessun z-fighting visibile e nessun buco. Non ci sono ali né animazioni, quindi i controlli sul gomito delle ali non si applicano.

## Controlli automatici
- `auto_checks`: nessuna segnalazione. Confermato a vista: la punta combacia con la lama.
- `validate`: 86/100.
  - Pixel trasparenti su `blade_tip` north/south (21/49 px): **scartato**, è la metà inferiore del rombo cancellata di proposito. Nei render non ci sono buchi.
  - Palette al 70%: accettato dalle lezioni del cliente.
  - "Cubo `blade` che non tocca altri cubi": **scartato**, la lama poggia nella `guard_core` e nel render non fluttua.
  - Densità 2 px/unità, 15 cubi, 18 colori.
- Limite della revisione: la vista "in mano" non disegna la mano. Ho giudicato la presa dal display (translation y 9.5, vicino alla formula della lezione per un grip con centro a y≈-4.5) e dal render, dove la fascia rossa cade nella zona del pugno. Non ho potuto misurare il pugno sul centro della fascia al pixel.
- Confronto con `project:bronzo_spada`: stessa lama, stessa gamma bronzo/rosso e stesso stile di impugnatura, quindi sembra dello stesso autore. La differenza è nella guardia (vedi "Importanti").

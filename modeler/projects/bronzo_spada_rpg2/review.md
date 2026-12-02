# Revisione: bronzo_spada_rpg2

**Verdetto:** PRONTO (con ritocchi minori facoltativi). Non ho trovato difetti che il cliente rifiuterebbe in base a lessons.md. La punta combacia con la lama, la lama è a cubo unico con fasce pulite, la guardia a ali di rapace è leggibile e la presa è corretta.

**Nota sui documenti:** `projects/bronzo_spada_rpg2/brief.md` e `feedback.md` NON esistono. Ho verificato l'asset solo rispetto alle lezioni dello stile e alla richiesta del cliente "stile RPG Greatswords Pack 2" riportata in lessons.md. Se il brief o il feedback esistono altrove, potrebbero cambiare il giudizio.

## Bloccanti
- Nessuno.

## Importanti
- Nessuno.

## Minori
- **Texture 64x64.** lessons.md (bronzo_spada_rpg2, 2026-12-02) dice che a questa densità per ~45 cubi serve 128x128, e i riferimenti spadoni sono 128x128.
  - Nel modello attuale la lama è un cubo unico da 7 px. La UV map mostra che tutto entra nei 64 px senza sovrapposizioni (copertura 22%).
  - Non è un difetto visibile. Segnalo solo perché contraddice la lezione scritta: l'artista deve confermare che la scelta è voluta, oppure aggiornare la lezione.
- **Corna/punte alla sommità delle ali** (`horn_l/r`, `horn_tip_l/r` accanto ad `arm_tip_l/r`).
  - Nel render frontale zoomato (focus [-1,-2,4]–[17,10,12]) sembrano due piccole punte verticali a "artiglio" accanto al bordo d'attacco.
  - Lessons: il bordo d'attacco con rombo in punta e le penne sovrapposte funzionano, mentre dita o artigli no. Qui l'effetto è lieve e l'insieme legge ancora come un'ala.
  - Se si vuole pulire la sagoma, si può accorciare o eliminare `horn_tip`.
- **`pommel_spike`** (punta sotto il pomolo, rampa d2, marrone scuro).
  - Nel render frontale è un rombo quasi invisibile sul fondo. Si legge come una macchia, non come una punta dorata.
  - Suggerimento: schiarirlo di 1 tono (d3/d4 sul filo) oppure usare g2/g3 come il pomolo.
- **Facce east dei cubi ruotati a 45°** (`ferrule_bot_stud`, `ferrule_top_stud`).
  - Nella vista laterale e nella 3/4 (render 3/4 back-right) il pomolo mostra un rettangolo arancio piatto (east g4) che spicca come una placca.
  - Lessons: le facce east dei cubi ruotati vanno tenute vicine al tono dei vicini. Suggerimento: g3/g2.
- **Piccolo gradino sulla punta in vista 3/4** (`blade_tip`, spostato di 0.125 in z).
  - Con west e down nascosti il tetto east (b4) appare come un lembo inclinato. Non ci sono V scure né sporgenze: la geometria è corretta.
  - È un effetto atteso dalla ricetta, quindi lo segnalo senza chiedere correzioni.

## Cosa funziona (da non toccare)
- **Punta della lama.**
  - Il rombo da 2.5 (diagonale 3.5) ha la stessa larghezza della lama da 3.5 e lo stesso spessore (1). Nello zoom frontale e posteriore combacia con le spalle: non è più stretta né sporgente.
  - La metà inferiore è cancellata con `erase`. Non ho visto V scure sulla spalla.
- **Lama a cubo unico.**
  - Nessun listello né strato.
  - Fasce verticali pulite: filo quasi bianco, corpo a toni di bronzo, intarsio rosso di 1 px che si accende verso la punta.
  - Nessun puntinato.
  - La scanalatura è leggibile e non sembra ruggine.
  - La proporzione è ~7.5:1 (3.5 su 26) e la lama è ~60% della lunghezza totale (45.75).
- **Guardia.**
  - Nucleo a rombo con gemma rossa come punto focale e cornice scura con filo chiaro.
  - Ali alzate: braccio a -22.5/-45, poi penne sovrapposte con spessori alterni (1 / 0.5) e `uvFrom` speculare.
  - Nessuno z-fighting visibile.
  - Nessun vuoto al gomito dell'ala: i segmenti `arm_in`/`arm_out`/`arm_tip` sono continui nei render fronte, retro e 3/4. L'asset non ha animazioni.
- **Impugnatura.** Fasce orizzontali cuoio scuro + cordino rosso e due anelli dorati, tra due ghiere. Ho controllato la quota in modo approssimato sul render "in mano".
- **Pomolo.** A V con gemma, punte e spike, non un cubo semplice: coerente con lo stile.
- **Display.** thirdperson 0.57, rot [0,-90,-10], T=(0,7.3,1.29). Torna con la formula in lessons per un'impugnatura centrata a y=-5 (13·0.57·cos10 = 7.30). La spada resta dentro il range -16..32 (da -15.5 a 30.25).
- **Palette e contrasto.** Tre materiali ben distinti: bronzo della lama, oro/bruno scuro della guardia, cuoio scuro con rosso. Colori vivaci e saturi come richiesto dal cliente. L'accento rosso/rubino è l'unico colore davvero saturo.

## Controlli automatici
- **auto_checks:** nessuna segnalazione. Confermo con i render che la punta combacia con la lama (tip 3.5 = blade 3.5).
- **validate:** 86/100.
  - Pixel trasparenti su `blade_tip.north/south`: **scartato**. È l'`erase` voluto della metà inferiore del rombo; nei render non ci sono buchi.
  - "Solo 64% vicino alla palette": **accettato**. Lessons dice che il warning "palette" è una scelta del cliente (colori vivaci).
  - Hue shift 0.9° contro 10.3°: **scartato**. Le rampe hanno un chiaro shift (ombre prugna #4a1f30 → luci crema #fff2c0) ben visibile nei render. Il valore sembra falsato dalla media.
  - Cubi "isolati" (`blade`, `arm_tip_*`, `pommel_prong_tip_*`): **scartato**. Nei render sono collegati ai vicini, senza fluttuare.
- **Non verificato:** i display gui, ground e fixed (non esiste un render dedicato) e la quota esatta della mano sul render "in mano", troppo piccolo per giudicare il bordino sotto il pugno. La presa sembra comunque sul fusto di impugnatura.
- **Confronto con i riferimenti** (bismuth, enchanted, midnight): proporzioni, guardia scenografica, impugnatura avvolta e pomolo con punta sono in linea con la richiesta del pacchetto RPG Greatswords 2. Il colore caldo bronzo + rubino è una variante voluta. Sembra dipinta dallo stesso autore delle altre spade di bronzo.

# Revisione: bronzo_spada_t1

**Verdetto:** PRONTO (con una verifica consigliata sulla presa in mano) — nessun difetto che il cliente rifiuterebbe. Rispetta le lezioni del T1: 12 cubi, lama a cubo unico, punta a rombo 45°, nessuna gemma, pomolo semplice.

> Nota: `brief.md` e `feedback.md` NON esistono per questo progetto. Ho giudicato in base a `notes.md` e `lessons.md` dello stile (in particolare la regola [CLIENTE] "Le spade di bronzo sono TIER 1"). Il brief potrebbe essere superato.

## Bloccanti
Nessuno.

## Importanti
- **Presa in mano da verificare** — render "in mano" (lato destro e 3/4), display thirdperson [0,-90,-10], transl [0,7.02,1.24], scala 0.57 — nei due render in mano l'estremità del braccio sembra cadere vicino al pomolo e alla parte bassa dell'impugnatura, non al centro della fascia rossa (y≈-4.5). La formula T usata è quella "classica" della lezione, quindi probabilmente è corretta. L'immagine in mano è però piccola e non ho potuto ingrandirla: lo `focus` ingrandisce solo il modello, non la vista in mano. Non lo considero un difetto confermato. Suggerimento: controllare il pugno in un render ravvicinato e, se la fascia risulta mezza sotto il pugno, aggiungere circa +0.5/+1 su `translation` y (lezione "Presa"). Il pomolo non deve finire dentro il polso.

## Minori
- **Riflesso chiaro a chiazza sulle ali** — wing_in_l/r `up` (rect g5 2×3) e wing_out `up` (riga g5) — nel 3/4 front-left le facce superiori delle ali risultano macchie giallo chiaro più nette del resto. Basta scurirle di un tono (g4/g3) o ridurre il rect g5.
- **Punta: faccia up e sporgenza in z** — blade_tip, spostata di +0.125 in z. Nello zoom 3/4 e di lato la sommità appare come un cappuccio leggermente avanzato, con la faccia `up` (b3) larga e piatta, e la vista laterale la mostra più chiara della lama. Non è un errore: è lo stesso spessore della lama e down/west sono nascosti, come da lezione. Si può rendere meno evidente scurendo `up` a b2 e `east` a b3.
- **Palette a 21 colori** (target dello stile 12–19) — rampe b (6), g (6), l (5), r (4). Il cliente accetta il warning palette. Se serve ridurre: togliere g0 o l4, poco usati.
- **Display gui/ground/fixed non verificati** — il render non mostra queste viste, quindi non posso confermare che l'icona nell'inventario stia dentro il riquadro con scala 0.42 e rot -45.

## Cosa funziona (da non toccare)
- **Sagoma T1 chiara e slanciata**: lama 3.5×24 (rapporto ~1:7, non a pala), circa 61% della lunghezza totale (39). Guardia ad ali corte e angolari a catena 22.5° → 45°, nucleo a rombo, ghiera, impugnatura con 2 anelli, pomolo a rombo. Sono 12 cubi, entro il limite T1 di 18.
- **Punta (confermata a vista, front/retro/lato/3/4)**: apice centrato, larghezza del rombo uguale alla lama alla spalla (i bordi a sx e dx coincidono con la lama), stesso spessore di 1. Nessuno scalino trasparente e nessuna parte più stretta o più fine della lama. `auto_checks` pulito, confermato.
- **Lama a cubo unico con soli pattern di texture**: filo chiaro di 1 px, scanalatura scura corta chiusa a punta, AO in fondo. Pulita, senza puntini né rumore. Nessun rilievo modellato sulla lama.
- **Guardia**: ali a catena continua senza vuoti al giunto tra wing_in e wing_out (zoom fronte, retro, 3/4). Simmetria corretta, con uvFrom/mirrorUv per risparmiare spazio UV.
- **Impugnatura**: cuoio scuro sopra e sotto, cordino bordeaux al centro tra gli anelli. Buon contrasto tra i 3 materiali (lama arancio-bronzo, finiture oro, cuoio/cordino bordeaux), con l'accento rosso come unico colore marcato. Bordi in luce a sinistra e in ombra a destra.
- **Pomolo a rombo** e nucleo con rombo dipinto: nessuna gemma modellata, come richiesto per il T1.
- **Texture 64×64 a 2 px/unità**, UV senza sovrapposizioni indesiderate (uv_map controllata: le isole condivise sono quelle volute), copertura 48%.
- **Nessun z-fighting visibile** nei render ravvicinati. Rotazioni tutte a multipli di 22.5°. Geometria dentro -16..32 (pomolo a circa -11.5, punta a circa 28.8).
- **Nessuna animazione** nello spec (bones vuoti): non c'è nulla da controllare su ali o gomiti.

## Controlli automatici
- **auto_checks**: nessuna segnalazione. Punta/lama controllate anche a vista, confermato.
- **validate**: 86/100, 0 errori.
  - ⚠ Pixel trasparenti su blade_tip.north/south (10/25) — **scartato**: sono i ritagli voluti del rombo (metà inferiore cancellata con erase, come da lezione). Guardato nei render: nessun buco visibile.
  - ⚠ Solo 64% dei pixel vicino alla palette dello stile — **accettato**: palette calda vivace richiesta dal cliente ([CLIENTE] colori saturi; il warning è dichiarato accettato nelle lezioni).
  - ℹ "blade non tocca nessun cubo" — **scartato**: la lama parte da y=3 dentro guard_core e il render mostra il raccordo corretto.
  - Metriche: 12 cubi, 21 colori, sat 0.65, contrasto 0.83, rumore 0.069, hue shift 13.5°.
- **compare_with_references** (bismuth, midnight greatsword + 3/4): il modello è molto più semplice e corto (39 contro ~46) e mantiene la lama slanciata e la guardia ad ali. La differenza di ricchezza è voluta dal T1 e la coerenza cromatica con le lezioni è rispettata, quindi non la conto come difetto. Le proporzioni lama/guardia/impugnatura sono leggibili alla stessa scala.

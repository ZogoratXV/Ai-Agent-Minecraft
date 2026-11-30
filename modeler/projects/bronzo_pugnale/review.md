# Revisione: bronzo_pugnale

**Verdetto:** DA CORREGGERE — lama, punta e presa sono in regola, ma pomolo e guardia sono sporchi e confusi. Il cliente ha già bocciato per questo genere di difetto.

Nota: `brief.md` non esiste. `feedback.md` ha una sola riga (2026-11-30: pugnale per il set di bronzo, stesse regole delle altre armi di bronzo). Ho quindi applicato le lezioni di rpg_armi del bronzo. Non ci sono animazioni (spec senza bone né animazioni), quindi i controlli su ali e gomiti non si applicano.

## Bloccanti — il cliente li rifiuterebbe
- Nessuno confermato con certezza. Il pomolo (vedi Importanti) è il candidato più forte: se il cliente guarda da vicino lo boccia.

## Importanti
- **Pomolo sporco e illeggibile** — cubi `pommel_a` (ruotato 45° su z), `pommel_b` (ruotato 45° su x), `pommel_spike` — evidenza: render con focus [5,0,6]–[11,5,10].
  - Di fronte e di dietro una linea scura orizzontale taglia il rombo. È il bordo del cubo ruotato su x che attraversa l'altro.
  - Di lato il pomolo è un patchwork di marrone e viola scuro con triangoli scuri sparsi, una macchia da "puntinato".
  - La lezione dice "pomoli sfaccettati a punta/rombo/goccia, mai pasticci".
  - Correzione: elimina `pommel_b`, che incrocia `pommel_a` e crea le due facce disordinate. Tieni un solo rombo ruotato su z più la punta, oppure un rombo e una goccia sullo stesso asse di rotazione. Ridipingi con fasce pulite (luce in alto a sinistra, ombra in basso a destra) e rimuovi i pixel sparsi bz4/bz2/bz1 su `pommel_a`. Dopo la modifica controlla che le facce ruotate non vadano in z-fighting (sposta di 0.125 se serve).
- **Guardia affollata e poco leggibile in piccolo** — `guard_throat_l/r` + `guard_wing_l/r` + `guard_tip_l/r` + `guard_core` — evidenza: render focus [3,10,6]–[13,17,10], viste fronte, retro e 3/4.
  - Sovrapposti di fronte ci sono 7 pezzi in due toni di marrone scuro (gb2/gb1) quasi uguali. Le gole 1×2 si sovrappongono alle ali e alla lama e formano un nodo.
  - Il 3/4 è un groviglio, molto meno pulito della guardia di `project:bronzo_spada` (confronto affiancato).
  - La lezione chiede guardie angolari e contrasto alto fra materiali. Qui la guardia è più scura dell'impugnatura e si perde.
  - Correzione:
    - Schiarisci le ali di un tono (rampa gb3/gb4 sulle facce frontali).
    - Dai alle ali una nervatura chiara (gb4) più marcata sul bordo superiore.
    - Valuta di togliere le gole, o di accorciarle, in modo che non attraversino le ali.
    - Il rombo `guard_core` in bz è l'unico punto luminoso: tienilo.

## Minori
- **Fasce `wrap_a/b` diagonali e sporgenti** — rotazione 22.5° su z, 2×0.5×2 contro grip 1.5 — evidenza: vista frontale, sembrano nastri staccati. La lezione dice "le diagonali sembrano un bastoncino di zucchero": preferisci anelli orizzontali 2×0.5×2 (come nella spada) oppure dipingi la diagonale sulla faccia. Se i pezzi diagonali restano, vanno bene come le altre spade del set: è una scelta coerente con la spada, quindi decidi tu.
- **Rosso dominante sull'impugnatura (3/4)** — la lezione chiede ~1/3 di cuoio scuro visibile. Di fronte è rispettata (scuro sopra e sotto), ma nel 3/4 le fasce diagonali sembrano allargare il rosso. Basta accorciare una fascia o scurire una riga.
- **Proporzioni lama** — lama 3.5 × (11 + punta 1.77), cioè rapporto ~1:3.7, più tozza della "lama slanciata" 1/8–1/10 dello stile. Come pugnale è accettabile e coerente con la lama a 7 px richiesta dalla lezione. Nel confronto con spada e spadone il pugnale risulta una "spada corta", ma la scala resta credibile. Nessuna correzione obbligatoria. Per distinguerlo di più dalla spada si potrebbe snellire a 3 di larghezza, ma allora la punta va ricalcolata (lato 2.0–2.5).
- **Bordi scuriti 0.25** (stile: 0–0.18) — viene dai bordi gb1/bz1 nelle ali e nel pomolo. Meglio ridurli quando riscrivi la texture del pomolo.
- **Ops duplicate in paint.json** — sul `grip` ci sono tre pattern sovrapposti, gli ultimi due riscrivono il precedente. Non si vede nel risultato, ma conviene ripulire il file.

## Cosa funziona (da non toccare)
- **Punta della lama**: rombo di lato 2.5 ruotato 45°, spessore 1 uguale alla lama, larghezza 3.5 uguale alla lama alla spalla (24.75). Dal render con focus la punta combacia, non è più stretta, non sporge e non ha scalini trasparenti. È lo scarto z di 0.125 previsto dalle lezioni; di lato si nota appena. `auto_checks` non segnala nulla.
- **Lama a cubo unico** con fasce '5430213', filo chiaro, scanalatura corta che finisce a punta e AO nelle ultime righe. Il risultato è pulito, senza puntinato e coerente con spada e spadone.
- **Presa**: il centro dell'impugnatura è a y=8. Nella vista "in mano" la mano cade sulla fascia rossa e la scala 0.57 è coerente con la spada a una mano.
- **Palette e materiali**: bronzo caldo, guardia scura, cuoio e rosso, colori vivaci come chiesto dal cliente. I colori unici sono 18, nel range 12–19.
- **Ghiere** `ferrule_top/bot`: pulite, con luce e ombra leggibili.
- **Coerenza col set**: il confronto affiancato con `project:bronzo_spada` e `project:bronzo_spadone` mostra lo stesso autore, e lo stile della lama è identico.

## Controlli automatici
- **auto_checks**: nessuna segnalazione. Per la punta ho verificato io il render con focus (fronte, retro, lato, 3/4): conferma OK.
- **validate**: 86/100.
  - Facce `blade_tip.north/south` con 10/25 px trasparenti: **scartato**, sono il ritaglio voluto della metà inferiore del rombo (op `erase`) e il render non mostra buchi.
  - "Solo 73% dei pixel vicino alla palette": **scartato**, il cliente ha approvato i colori vivaci (lezione [CLIENTE] colori saturi).
  - "Cubo `blade` non tocca nessun altro cubo": **scartato**. Il cubo è nel rombo `guard_core` e nelle gole ruotate, e il render con focus mostra la lama inserita nella guardia senza spazi.
  - Densità 2 px/u e 17 cubi (arma semplice 15–30): OK.

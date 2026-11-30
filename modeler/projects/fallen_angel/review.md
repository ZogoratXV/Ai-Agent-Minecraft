# Revisione: fallen_angel

**Verdetto:** DA CORREGGERE (lieve). Modello e texture sono solidi e coerenti con quanto approvato dal cliente. Restano da sistemare il possibile vuoto al gomito dell'ala sinistra in `fly` e i limiti di `death`, che sono proprio le categorie già bocciate in passato.

Nota: ho letto brief.md e feedback.md. Il feedback del 30/11 prevale sul brief:
- **Aureola:** rimossa su richiesta del cliente. Non l'ho segnalata come mancante. Nello spec non c'è nessun bone `Halo`, ed è corretto.
- **Presa della spada:** classica, con lama in avanti e verso l'alto e pomolo fuori dal polso.
- **Animazioni:** idle, walk, fly, attack, attack2, spawn e death fanno parte della consegna.

## Bloccanti — il cliente li rifiuterebbe
Nessun difetto bloccante confermato a occhio.

## Importanti
- **Possibile vuoto al gomito dell'ala sinistra (bruciata) in `fly`** — `wing_in_l` / `wing_out_l` (bone LeftWing / LeftWingTip), intorno a t≈1.0 s.
  - Evidenza: auto_checks misura 7.7 unità di distanza tra i due contorni visti da fronte e retro, con sovrapposizione a riposo di 10 px (da -30 a -20).
  - Nei fotogrammi di anteprima (front e back, t=1.00 s) l'ala sembra continua. La risoluzione è troppo bassa per escludere un taglio, quindi **non confermato né scartato a vista**.
  - Il cliente ha già bocciato questo difetto.
  - Correzione: ridurre la rotazione di LeftWingTip nei keyframe di `fly` attorno a 1.0 s (soprattutto Z, tenere Y piccolo). In alternativa allargare la sovrapposizione portando `wing_in_l` a -34 e `wing_out_l` fino a -22.
  - Poi riguardare `fly` da fronte e retro ai keyframe di massima apertura.
- **`death`: ali oltre il limite di 30° su Z** — RightWing 37° e LeftWing 32° a 1.5 s (warning di auto_checks).
  - Nei frame di `death` visti da dietro non ho notato vuoti evidenti, ma il margine è sotto il limite consigliato.
  - Correzione: portare le ali a ~30° al massimo su Z, con punte ≤12°, come nella lezione sulla caduta (poca chiusura su Y).

## Minori
- **Spada in `death` e `spawn`:** nei frame di `death` da t≈1.17 s la lama punta in basso a destra, all'altezza delle gambe. Nei primi frame di `spawn` (3/4) punta in basso e in avanti.
  - Non ho potuto verificare compenetrazioni con gambe o stoffa, perché la scala dell'anteprima è piccola.
  - Controllare che la spada non buchi gambe e gonnellino. Il pivot nel pugno e la rotazione inversa sono comunque corretti nello spec: il bone `Sword` ha pivot [6,15.5,0] e rotazione inversa di quella del braccio [8,0,12].
- **Punta della spada:** `sword_tip_a` è larga 2 e `sword_tip_b` larga 1, contro i 4 della lama. È un restringimento a gradini voluto e lo spessore resta 1 su tutta la lama.
  - Il controllo automatico non segnala nulla, ma non sono riuscito a isolare la punta con lo zoom (il filtro mostrava anche le ali). La verifica ravvicinata resta da fare.
- **Contrasto delle ali:** le ali nere hanno poco contrasto tra le penne e dal lato, da lontano, leggono come una massa scura. Rispetto al Serafino, dove ogni penna si distingue, qui il viola-blu delle linee di separazione potrebbe essere schiarito di un solo gradino (rp2/rs2).
  - Il cliente ha approvato la v2, quindi toccare solo se lo si ritiene necessario.
- **`anchor_r.west`:** faccia completamente nascosta, da aggiungere a `hideFaces` (info di validate).
- **Testa e viso:** non sono riuscito a vedere il viso e le corna in ingrandimento. Dai render d'insieme si vedono gli occhi ambra e le corna, con il corno sinistro rotto in modo asimmetrico.

## Cosa funziona (da non toccare)
- **Silhouette e proporzioni:** slanciata, spigolosa e minacciosa, con spallacci e corna. Altezza ~41 unità più corna, coerente con ~2,6 blocchi. Più compatta del Serafino ma nello stesso mondo.
- **Armatura:** crepe di luce ambra su petto, spallacci e bracciali, dipinte in texture. Palette nero/antracite con ambra saturi e senza marroni spenti.
- **Ali asimmetriche:**
  - Destra: quasi intera, rialzata e con piume nere viola-blu.
  - Sinistra: cadente, con penne bruciate color brace, ossa a vista e dito osseo `wdigit_l`.
  - Il racconto funziona già a riposo.
  - Nessuna "tenda": un piano con `feathers`, penne a ventaglio e bordo frastagliato.
  - Apertura a riposo contenuta, circa 2 volte il corpo.
- **Spada:** lama piatta, larghezza lungo Z e spessore 1. Di profilo si vede tutta la lama, che è pulita e senza rilievi.
  - Il pomolo sta sotto il pugno e il grip lo attraversa.
  - La guardia è sopra, con la lama a ~30° sopra l'orizzontale.
- **Catene:** `ChainL` sul polso sinistro e `ChainR` alla vita, a maglie alternate e semplici.
- **Animazioni:**
  - Idle, walk, attack e attack2 sono leggibili e con ritorno.
  - Le ali non mostrano buchi evidenti negli altri fotogrammi guardati.
  - In `attack` la spada ruota solo attorno al pugno.
  - In `fly` il battito resta contenuto.

## Controlli automatici
- **auto_checks:** 3 warning.
  - `death` RightWing 37° e LeftWing 32° su Z: **confermati sui numeri**, ridotti in "Importanti".
  - Vuoto al giunto LeftWing / LeftWingTip in `fly` a 1.01 s (7.7 unità): **non confermato a vista**, mantenuto come "Importante" in via cautelativa.
- **validate:** punteggio 93/100, 0 errori.
  - Warning sulle facce con pixel trasparenti (`wing_out_r`, `wing_in_r`, `wing_out_l`, `wing_in_l`, sia north sia south). **Scartato**: sono i ritagli voluti dei piani sottili delle ali e dai render non vedo buchi dove non dovrebbero esserci.
  - Info su `anchor_r.west` nascosta: valida, vedi Minori.
  - Copertura UV 43%, 76 cubi, nessun z-fighting segnalato.
  - Manca il profilo STYLE.md, quindi i controlli di stile sono solo tecnici.
- **Confronto con project:hooded_seraph:** stesso autore per tecnica (piano `feathers`, ossatura ad arco, rifiniture dorate). Il Fallen Angel è più compatto e scuro, come richiesto dal brief.
- **Non verificato:**
  - Vista in mano (non applicabile a questo formato).
  - Zoom ravvicinati su testa e punta della lama, perché il filtro non ha isolato quelle parti.

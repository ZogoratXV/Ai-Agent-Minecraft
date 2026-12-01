# Revisione: frassino_arco

**Verdetto:** DA CORREGGERE — il modello è pulito e leggibile, ma la presa in mano non cade al centro dell'impugnatura e la corda ha uno spessore da mixel. Mancano anche una verifica in mano a scala vera e la pulizia delle facce laterali dei flettenti.

Nota: `projects/frassino_arco/brief.md` e `feedback.md` NON esistono. Il brief potrebbe essere superato e non ho potuto controllare decisioni successive del cliente. Ho usato solo `notes.md` e `lessons.md` dello stile, in particolare la lezione "Arco ricurvo java_block (frassino_arco)" e quella sui "Flettenti d'arco larghi 3 px".

## Bloccanti — il cliente li rifiuterebbe
- **Presa in mano non al centro dell'impugnatura** — `display.thirdperson_righthand` (rot [0,-90,-72], transl [0,-1.5,0], scala 0.65) — nella vista "in mano" frontale e 3/4 il pugno cade sul bordo alto della fascia rossa. La fascia sporge quasi tutta sotto la mano. La lezione [CLIENTE] "Presa" chiede il CENTRO della fascia, con sotto il pugno solo il bordino inferiore. Il render in mano è piccolo, quindi la stima è approssimata: l'artista deve ricontrollarla ingrandita. Correzione: il centro dell'impugnatura è già a y=8 (4.5..11.5), perciò la traslazione y=-1.5 sposta la fascia verso il basso. Prova ty≈0 e ricontrolla il render. Il display è comunque segnato "provvisorio" nella lezione: va chiuso prima della consegna.

## Importanti
- **Corda con spessore da mixel** — cubo `string` 0.25×36×0.25 con UV da 1×72 px, cioè 4 px/unità contro i 2 dello stile (il validatore segnala 1 cubo con lati non interi in pixel). Correzione: portarla a 0.5×0.5 (1 px). Se il cliente la vuole sottile, tenere 0.5 e dipingerla di tono scuro.
- **Corda che sporge dal puntale** — `string` x 14.375–14.625 contro `tip_up`/`tip_low` che finiscono a x=14.5. Nello zoom sul puntale la corda esce di 0.125 dal lato esterno e si ferma a metà del puntale (y=26 e -10, mentre il puntale va 25–27.5 e -11.5…-9). Correzione: centrare la corda sul puntale (x 14.25–14.75 con spessore 0.5, oppure x 13–14 dentro il puntale) e farla finire dentro il corpo del puntale, senza vederla a filo del bordo.
- **Facce laterali dei flettenti poco definite o sporche** — vista east: le facce `limb_*` (rampa w6–w8, quasi bianche) sono beige-bianco chiaro con macchie grigie irregolari, quindi "bianco su bianco" con poca definizione. Vista west: macchie marrone a intervalli irregolari (`432`, `632/542`) che a distanza sembrano puntini casuali, cosa che le lezioni vietano ("niente puntinato", "graffi come linee intenzionali"). Correzione: sulle facce east/west tenere solo bordo luce/corpo/ombra a fasce pulite e ridurre a un solo nodo morbido per segmento. In east portare il tono più chiaro da w8 a w7, così resta contrasto con il bordo.

## Minori
- **Gradino alla giuntura `limb_*_2` → `limb_*_3`** — zoom "fronte": sul lato esterno, dove il segmento a 45° incontra quello verticale, resta un tassello chiaro che sporge. Il cuneo non è del tutto chiuso. Il vuoto è piccolo e non apre buchi trasparenti. Correzione: allungare `limb_*_2` o `limb_*_3` di 0.25–0.5 dentro la giuntura.
- **Forma dei flettenti angolare, a "Z"** — il segmento finale verticale (`limb_*_3`) dopo i 45° dà una piega netta verso i puntali. Per la lezione sul recurve (corda solo sui puntali) è accettabile, ma l'arco sembra più spezzato che curvo. Facoltativo: sostituire `limb_*_3` con un segmento ruotato a 22.5°. Verificare che la corda continui a toccare solo i puntali.
- **Metriche del validatore** — "hue shift 64°" e "bordi scuriti 0.43" sono alti rispetto allo stile (10° e 0). La saturazione di bronzo e rosso è voluta dal cliente (colori vivaci); i bordi scuriti vengono dalle righe di AO e dalle gole, non da outline neri veri. Nessuna azione obbligatoria.
- **Contrasto del legno** — a distanza e in mano il frassino è beige chiaro e regge bene accanto alle ghiere in bronzo e al cuoio rosso. Il rischio di "beige piatto" segnalato dalla lezione resta sulle facce laterali (vedi sopra).

## Cosa funziona (da non toccare)
- Silhouette e scala: arco di circa 40 unità (da -12.25 a 28.25, dentro il limite -16..32). Corda dritta che tocca solo i puntali, senza attraversare il legno.
- Impugnatura: cuoio scuro in alto e in basso, cordino rosso saturo al centro, due ghiere in bronzo, riser in legno. Struttura chiara in 3 parti e punto di colore forte. Nel render la parte rossa non domina troppo.
- Giunture dei flettenti viste da fronte, retro e 3/4: nessun vuoto trasparente tra i segmenti e nessuno z-fighting visibile. Lo spostamento di 0.125 in z del segmento a 45° funziona.
- Puntali: rombo in bronzo con punta ruotata 45°, leggibile e coerente con le ghiere. Simmetria alto/basso corretta.
- Rotazioni solo a 22.5° e 45°, 16 cubi (arma semplice), densità 2 px/u. Texture usata solo al 13%, senza sovrapposizioni UV.
- Nella vista in mano laterale la corda sta verso l'arciere e i flettenti curvano in avanti, cioè il verso dell'arco è corretto.

## Controlli automatici
- `auto_checks`: nessuna segnalazione. Il controllo non copre archi o punte di lama, quindi il risultato conta poco.
- `validate`: 86/100.
  - Lati non interi in pixel su 1 cubo: **confermato** (`string`, 0.25 → vedi Importanti).
  - Palette lontana dallo stile (56%): **scartato**, i colori vivaci sono decisione del cliente ([CLIENTE] "Colori vivaci e saturi", warning accettato).
  - Bordi scuriti 0.43, copertura UV 13%: informativi, scartati.
- Non verificati: i display `firstperson`, `gui`, `fixed`, `ground` e `head` (nessun render dedicato disponibile), nessuna animazione presente. Il confronto con i riferimenti (`galebow`, `demon_hunter_bow`) non permette giudizi sulla scala: sono molto più grandi e complessi. Lo stile è coerente con il resto del set (rampa a mano, fasce pulite, bronzo + cuoio).

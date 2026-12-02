# Revisione: frassino_bastone

**Verdetto:** DA CORREGGERE — struttura, scala e presa sono a posto e non ci sono bloccanti tecnici. Però il nodo sul fusto ripete due errori già registrati nelle lezioni (aspetto da bullone/cornice e fascia piatta di lato), e il burl sembra un cubo con una macchia a faccina. Il cliente li noterebbe.

_Nota sui documenti: `brief.md` non esiste. Ho usato `feedback.md` (6 voci, l'ultima del 2026-12-02), che vale come brief. Ho preso come stato attuale la voce 6: bastone lavorato, non un "ramo", con forcella e orb di bronzo, ramoscello `twig_up`, 2 fasce sull'impugnatura, bronzo solo su ghiere, anello, puntale e orb. Quindi non segnalo come difetti il ramoscello (`twig_up`), l'orb e le due fasce._

## Bloccanti — il cliente li rifiuterebbe
Nessun bloccante tecnico: niente z-fighting, buchi trasparenti, UV sovrapposte, parti fuori dal range -16..32 o impugnatura sbagliata.

## Importanti
- **Nodo `knot_low` letto come bullone/cornice** — cubo `knot_low`, facce north/south, viste fronte e retro (zoom su y -6..0). Il nodo è un rombo con anello chiaro chiuso (`5HHh/5abh/5bch/544h`) attorno a un 2x2 scuro. Sembra una cornice o un bullone appoggiato sul fusto. La lezione v4 dice di usare archi di crescita aperti: una riga chiara w6 che scende in diagonale e una di mezzo tono sotto, senza anello chiuso. Il cliente aveva già bocciato il "nodo a bullone" (feedback voce 5).
  - **Correzione:** ridipingere north/south di `knot_low` con archi aperti, senza cuore scuro isolato. Se serve il cuore, un 2x2 di mezzi toni (w3/h23/w2).
- **Faccia east del nodo = fascia piatta** — `knot_low` east, vista "lato" (a y≈-3). Di lato il nodo si legge come un cerotto o una fascia rettangolare che avvolge il fusto, con una banda scura orizzontale (le righe `3322` del down e il tono h34/h45 dell'east). La lezione v4 dice di tenere le facce east del nodo vicine al tono del fusto.
  - **Correzione:** dipingere east/down con lo stesso tono e le stesse colonne del fusto (east del `shaft_low`: w4/h34 con luce a sinistra), senza la banda scura in basso.
- **`burl` a scatola con macchia a faccina** — cubo `burl` (6x6x6 px, y 19.5–22.5), fronte e retro. È un blocco quadrato più largo del fusto (3 contro 2 unità), sotto una forcella molto sottile. Il disegno north (`BMMBRS`, `BBBMBS`) forma una macchia a zig-zag che sembra una faccina o un occhio. La lezione dice che sul burl non vanno anelli chiusi attorno a un cuore scuro, ma archi aperti. Il cliente vuole "un bastone vero, non un ramo", però il burl a cubo si legge come un blocco di pietra o una scatola.
  - **Correzione:** restringere un poco il burl (2.5x2.5 con un cubo ruotato 22.5° sotto la ghiera, oppure un cubo 2.5 con smusso). Ridipingere con 2 archi di crescita aperti w6/h45 che scendono in diagonale, senza macchie a due pixel affiancati.

## Minori
- **Orb sospeso e di lato a strisce** — `orb` (cubo 2x2 ruotato 45°, y 24–26). Nella vista frontale è incastrato tra i due rami e non tocca il burl, che finisce a 22.5: il rombo pende tra i rami come tenuto per gli angoli. Nella vista "lato" restano visibili solo due strisce arancio ai lati del ramo (l'orb è spesso 2, i rami 1.5), che sembrano pezzi staccati. Ricerca di solidità: abbassare l'orb di ~1 unità, o aggiungere un cubo di sostegno/castone tra i rami, così poggia sul burl. In alternativa dipingere la east/west dell'orb come legno scuro per ridurre le strisce arancio di profilo.
- **Rami della forcella quasi paralleli e simmetrici** — `prong_l`/`prong_r` con i loro `_tip`. La forcella è una Y/V ordinata. Il cliente aveva bocciato la "cima a Y simmetrica" (voce 5). Qui `prong_r` è più lungo (6 contro 4.5) e le punte sono a ±22.5° opposti, ma a distanza resta una V con una punta più alta. Se il cliente la rifiuta: accorciare un ramo di 1.5, inclinare una punta di 45° nel verso opposto, o aggiungere un moncone.
- **Impugnatura quasi nera** — cubo `grip`, colori l0–l4 (#24160f–#9a6f47) con fasce c1–c3 crema. A scala di gioco il cuoio è quasi nero accanto al legno chiaro e alle ghiere arancio; le due fasce crema sembrano cordino bianco. Il cliente vuole "colori vivaci e saturi, mai spenti" (lezione §1). Valutare cuoio più caldo (l2–l4 per il corpo) e una fascia di colore (bordeaux/rosso scuro come nell'arco).
- **Legno beige-grigio poco saturo** — rampa w0–w6 (es. w4 #bea47f). È coerente con l'arco (stesso frassino chiaro, richiesto in feedback voce 3), quindi lo lascio come nota: accanto al bronzo la saturazione è bassa. Se il cliente chiede più vivacità, scaldare w3–w5 di 1 passo di hue.
- **Puntale** — `butt_spike` (1.5 unità, rombo 45°). Dalla vista frontale compare un bordo chiaro di 1px sul margine destro del rombo, tipo contorno. Di lato (east) si vede un rettangolo piatto rosso/arancio sotto l'anello. Piccolo, ma ritoccare la east con una sfumatura, e togliere il pixel chiaro di bordo del rombo north (riga `633` / `864` / `895`).
- **Palette ampia** — 29 colori unici contro i 12–19 dello stile (p90 = 23). Il validatore non lo segnala. Si potrebbe togliere qualche mezzo tono duplicato (le rampe l0–l4 e c0–c3 sono quasi ridondanti con w e d).
- **Pattern ripetuti nel paint.json** — `burl` e `knot_low` east/down sono dipinti due volte (la seconda sovrascrive la prima). Non si vede nulla, ma conviene ripulire le op morte prima della consegna.
- **Facce tolte** — `burl.down` è completamente nascosta: metterla in `hideFaces` per risparmiare UV (info del validatore).

## Cosa funziona (da non toccare)
- Scala e presa: bastone di circa 41.5 unità a thirdperson 0.65, circa 1.63 blocchi; arriva all'altezza del mento. Nella vista in mano la mano cade sul centro dell'impugnatura (grip y 3.5–12.5, centro 8 = nessuna compensazione necessaria), il bastone è verticale e non ruotato dal braccio. La first-person non l'ho verificata da vicino: il render "in mano" mostra solo la terza persona.
- Silhouette: leggibile in 3 parti (puntale e fusto, impugnatura con ghiere, testa con anello/forcella/orb). Lo spessore del fusto varia, il ramoscello è sobrio, il bronzo è limitato alle ghiere, all'anello, al puntale e all'orb, come da feedback. Niente rosso vivo.
- Corteccia del fusto: fessure corte, a quote diverse nelle varie facce, senza puntinato e senza X nere; luce a sinistra e ombra a destra coerenti tra north/south.
- Ghiere e anello in bronzo: rampa d0–dA con luce in alto, gola scura sul bordo inferiore, contrasto chiaro con legno e cuoio.
- Coerenza col progetto `frassino_arco`: stesso legno, stesse ghiere, stesso autore (confermato nel confronto affiancato).
- Nessuna animazione nel progetto (spec senza animazioni): nessun controllo su ali/gomiti applicabile.

## Controlli automatici
- **auto_checks:** nessuna segnalazione. Non c'è lama, non ci sono ali e non ci sono animazioni; la regola arma/rotazione del braccio l'ho verificata a occhio nella vista in mano (confermata: bastone dritto).
- **validate (93/100):** nessun errore.
  - Warning "palette" (33% dei pixel vicino alla palette dello stile): accettato dal cliente per lo stile (lezione §1). Non lo conto.
  - Info `burl.down` nascosta: confermata, vedi Minori.
  - Copertura UV 30%, 18 cubi (stile "armi semplici" 15–30: ok), densità 2 px/u, rumore 0.067, bordi scuriti 0.14 (leggermente sopra lo 0 dello stile, ma nei render non vedo outline neri: scartato).
- Vista texture/UV: nessuna sovrapposizione né buco trasparente visibile.

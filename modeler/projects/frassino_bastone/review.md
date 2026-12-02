# Revisione: frassino_bastone

**Verdetto:** DA CORREGGERE (lievi) — nessun difetto da rifiuto immediato, ma tre cose il cliente le noterebbe: gradiente del legno troppo brusco (base viola-rosata contro cima crema), anello di bronzo sotto la cima quasi invisibile, puntale di bronzo ridotto a una macchia arancio.

_Nota: feedback.md esiste (5 voci, ultima = modello di legno rifatto con spessori variabili, bronzo solo su ferrule_top/ring/butt_spike). L'ho trattato come prioritario sul brief. Brief.md NON esiste. Non ho segnalato come difetti l'assenza di gemma, corona e colletto, e nemmeno la forma storta/zig-zag: sono richieste del cliente._

## Bloccanti — il cliente li rifiuterebbe
- Nessuno confermato. Tutto quello che ho trovato si corregge con ritocchi di texture o di posizione.

## Importanti
- **Gradiente del legno troppo brusco e colore della base fuori linea.** Cubi `low_c`, `low_b`, `root_l`, `root_r` — render fronte/3/4 e zoom sul fondo — la parte bassa è marrone-malva (w3/h23 con fessure w1 #5c3843 viola) e la cima è crema pallido (w5/w6, #dfbf88–#f2dcaa). Sembrano due legni diversi. La lezione chiede un gradiente "1 tono per segmento" con mezzi toni, e la rampa cliente è arancio-dorata (#9a5230 #cd8745 #e8b366). Correzione: alzare la base di 1–2 mezzi toni, cioè corpo da w3 a h34/w4. Per le fessure usare corpo −4 mezzi toni al posto di w1 (viola). Evitare il crema w6 sulle punte e fermarsi a h56. Questo recupera anche la saturazione richiesta dal cliente: oggi la cima è la zona meno satura e meno "vivace".
- **Anello di bronzo (`ring`) quasi invisibile.** Posizione from [9.05,22.14,7] / to [11.55,23.14,9], ruotato 22.5, pivot (10.296,17.643,8) — zoom 12..24: dentro `burl`/`up_b` spuntano solo uno o due angoli arancio, che sembrano pixel sparsi, non una fascia. Il cliente voleva "qualche richiamo di bronzo" come anello sotto la cima. Correzione: ricentrare l'anello sull'asse di `up_b` (stesso pivot e stessa rotazione) e allargarlo di 0.5 per lato, per esempio 3.25 di larghezza e 3.25 di profondità su z, in modo che cinga il legno. Se serve, spostarlo di 0.125 in z per evitare z-fighting.
- **Puntale (`butt_spike`) illeggibile.** Zoom 5..14, −12..5 — in fondo restano 3–4 pixel arancio incastrati fra `root_l` e `root_r`: sembrano una macchia, non una punta di metallo. Dal lato non si vede per niente. Correzione: allungare il puntale di circa 1 unità sotto le radici (il limite −16 lo permette), oppure ridurre le radici perché il rombo emerga. Controllare che resti un solo cubo ruotato a 45° e non un cubo che sbuca.

## Minori
- **Impugnatura (`grip`, `wrap_a`)**: le fasce da 3 righe si ripetono identiche e il tono più scuro è quasi nero (l0 #24140f). Dal vicino sembra un codice a barre e contrasta molto con il legno chiaro. Correzione: variare l'intervallo di una fascia e portare l0 a l1 nelle righe scure. `wrap_a` è un nastro beige molto sottile (1 unità) e non fa da fascia riconoscibile: valutare 1.5 di altezza e un colore di cuoio più saturo (rosso-bruno). Il cliente aveva chiesto in origine una fascia rossa, poi ha confermato il cuoio: quindi solo un ritocco.
- **`twig_mid_tip`** (validator: non tocca altri cubi): in render tocca di spigolo `twig_mid`, ma la punta sembra un moncone quadrato attaccato a un ramo diagonale, come un tappo. Correzione: spostarlo di 0.25–0.5 lungo il ramo in modo che le facce combacino, oppure farlo ruotare allo stesso angolo (−45) per prolungare il ramo senza scalino.
- **`knot_low`**: dal fronte è un piccolo quadrato che sporge a sinistra del fusto, più simile a un moncone che a un nodo naturale. Il cuore è chiaro, quindi non fa il "bullone", ma non si legge come nodo. Si può ingrandire a 2.5 oppure farlo affondare nel fusto.
- **Profondità**: tutti i rami stanno sul piano z≈8, quindi dal lato il bastone è una linea sottile (vista "lato") e il silhouette si impoverisce. Un ramo sfalsato di 0.5–1 in z darebbe volume in 3/4. Non urgente.
- Nessuna animazione richiesta, quindi non ne ho valutate.

## Cosa funziona (da non toccare)
- Sagoma complessiva organica e asimmetrica (zig-zag di `low_b`/`low_c`, rami `br_left`/`br_right` a uncino): rispetta la richiesta del cliente di un legno nodoso e non un bastone dritto, e risolve le bocciature del primo modello (tubi uguali, cima a Y simmetrica).
- Spessori variabili (basso 2.5–3, alto 1.5–2), radici corte, rigonfiamento `burl` sotto la cima: i volumi si leggono.
- Bronzo solo dove deciso dal cliente, nessun cristallo né rosso vivo.
- Cubi: 20, tutti con rotazioni a multipli di 22.5°. Misure con passo di 0.5/0.25.
- Scala in mano: altezza circa 1.6 blocchi (thirdperson 0.65, firstperson 0.6, gui 0.48 con −45°, ground 0.4) coerente con la lezione [CLIENTE]. Il modello è tra −10.6 e 30.8, dentro −16..32. Presa: centro del grip a y=8 con traslazione 0, quindi la mano cade sul centro (il render "in mano" mostra il bastone alla mano, ma il pugno non è ben visibile: non ho potuto verificarlo da vicino).
- Destra/sinistra speculari corrette (±90/±72).
- Texture pulita: fessure lunghe 3–5 righe senza pixel isolati, facce laterali con disegno diverso dalla north (le fessure non si allineano), `flow` a mezzo tono sotto le fessure.

## Controlli automatici
- **auto_checks**: nessuna segnalazione (controlla ali, punta lama e arma/rotazione: qui non applicabili al bastone, esito neutro).
- **validate**: 93/100, 0 errori.
  - Warning "solo 40% dei pixel vicino alla palette dello stile": **scartato**, è accettato dalla lezione [CLIENTE] (colori vivaci/legno a mano). Però conferma che la cima è pallida rispetto alla rampa cliente: vedi Importanti.
  - Info `twig_mid_tip` fluttuante: **confermato in parte** guardando lo zoom (tocca di spigolo, a vista sembra un tappo): vedi Minori.
  - Copertura UV 33%, densità 2 px/u, rumore 0.065, bordi scuriti 0: nessun problema; nessuno z-fighting visibile nei render.
- **compare_with_references** (con project:frassino_arco, unico confronto disponibile; per lo stile non ci sono riferimenti in lista): stessa famiglia di materiali (frassino + bronzo), ma il bastone è molto più scuro/malva in basso e più pallido in cima dell'arco, che ha una rampa miele più uniforme. Con la correzione del gradiente sembrerebbe dello stesso autore.

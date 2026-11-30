# Lezioni apprese (stile "mob")

Riordinata il 2026-11-30 (archivio completo in `lessons.archive.md`, non caricato dall'agente). **[CLIENTE]** = decisione del cliente, vincolante.
**[TECNICA]** = metodo verificato dall'artista (render + controlli automatici), non è un gusto del cliente.

## Decisioni del cliente
- **[CLIENTE] Ali piumate: mai un piano rettangolare a strisce verticali ("tenda")** e mai piume dipinte a mano (pixel/pattern/noise) né piani "a squame"
  separati per le copritrici (sembrano pelliccia con pixel orfani). Arco superiore con 2–3 segmenti d'osso ruotati ±22.5/45°, piano con ritaglio in trasparenza,
  bordo inferiore frastagliato a penne appuntite di lunghezze diverse, ventaglio che si apre dalla radice. Contrasto basso fra le linee delle penne nelle zone
  in luce, altrimenti diventa tratteggio. Qualità di riferimento: le ali del Hooded Seraph.
- **[CLIENTE] Cappucci**: non un cubo con un rettangolo nero. Corona più alta e arrotondata a strati (+ punta inclinata all'indietro), bordo frontale che sporge
  1–2 unità e crea ombra, faccia arretrata di ~4 unità, apertura sagomata (angoli superiori ristretti con piccoli cubi ad arco) con bordo d'oro ricamato, interno che
  sfuma al nero con gli occhi luminosi; la stoffa continua sulle spalle come mantellina (bone Body, non la testa).
- **[CLIENTE] Animazioni delle ali**: aperture contenute, mai molto oltre la posa di riposo; ala max ~30° su Z, punte soprattutto su Y con Z ≤ 10–15°; controllare
  sempre i vuoti al gomito da fronte e da retro (`auto_checks` li misura). Le due metà dell'ala si sovrappongono di qualche pixel al gomito.
- **[CLIENTE] Niente aureola** sull'angelo caduto. Presa dell'arma "vanilla" (vedi sotto).
- **[CLIENTE] Server**: mob NORMALI salvo richiesta esplicita di boss: niente BossBar, despawn normale, statistiche da mob comune. Mai ZOMBIE né scheletri
  come base (anche WITHER_SKELETON si incendia, e il fuoco compare sul modello): usare VINDICATOR e sempre `PreventSunburn: true`.
- **[CLIENTE] Danni ambientali** (FIRE, FIRE_TICK, LAVA, HOT_FLOOR, FALL, SUFFOCATION, DROWNING, CONTACT, FREEZE, CRAMMING): vanno ANNULLATI con
  `cancelevent{sync=true} @self ~onDamaged ?damagecause{cause=...}`, non solo azzerati con DamageModifiers: col danno a 0 l'evento resta e ModelEngine colora il
  modello di rosso (verificato in gioco). Il comando `pack` genera già tutto questo.

## Costruzione e animazione
- **[TECNICA] Ali con `feathers`**: UN piano grande (spessore 0) per ala, appeso sotto l'osso, con margine trasparente, e una op `feathers` per faccia (south = dorso
  più chiaro; north = ventre più grigio con x' = W − x e angoli negati). File: remiganti lunghe a ventaglio (w 7, ~7 penne, angoli ~8→42°), secondarie lungo
  l'avambraccio (w 7, angoli ~2→10°), copritrici corte (w 5.5) in due file che seguono l'osso. Radici ad almeno metà larghezza dal bordo. Linea di separazione
  grigio medio caldo. Apertura totale ≈ 2–2.5 volte l'altezza del corpo. Ala sinistra = uvFrom + mirrorUv (se le ali sono simmetriche).
- **[TECNICA] Ali asimmetriche** (una intera, una rotta): due tele uvOnly separate. Coordinate `feathers`: south dell'ala destra e north della sinistra hanno la radice a
  sinistra (angoli positivi verso la punta); le altre due facce x' = W − x e angoli negati. Ala rotta: file spezzate in gruppi con count piccolo, penne bruciate
  strette (w 4) e corte con luce color brace, ossa a vista grigio-cenere con crepe e un "dito" osseo. Intera leggermente sollevata (Z ~10), rotta cadente (Z ~4).
- **[TECNICA] Più ali / segmenti d'osso**: i cubi d'osso consecutivi ruotati solo su Z restano nello stesso piano z (z-fighting): sfalsa i range z (es. 2.7–4.7 e
  3.5–5.5). Con due paia d'ali: bassa davanti (z minore), alta dietro, rotazione Y dell'alta maggiore (−25 contro −12) per non incrociarle vicino alla radice.
- **[TECNICA] Convenzioni di animazione**: Y+ chiude l'ala destra all'indietro e apre la sinistra; Z+ alza la destra e abbassa la sinistra. Con il busto molto piegato
  in avanti (death, spawn, X ≥ 25°) le ali spostate indietro si sollevano a V: per farle afflosciare poca chiusura su Y (0–6) e molta caduta su Z (ala ~30°, punte
  ≤ 12°). Gambe come bone radice: abbassarle insieme al Body; passo in avanti ≤ 12–14° se il busto si piega, indietro ≤ 9° se c'è un drappo.
- **[TECNICA] Armi dei mob ("presa vanilla")**: l'arma passa DENTRO il pugno, pomolo sotto il pugno, guardia e lama sopra. Il bone dell'arma ha pivot al centro del
  pugno e rotazione = inversa esatta di quella del braccio (ZYX), l'inclinazione in avanti (≈ −60° su X) sta sui cubi. Piatto della lama di lato (larghezza lungo Z).
  Allunga l'impugnatura di 1–2 px finché la guardia non tocca il bracciale. Nelle animazioni si muove il braccio, l'arma ruota solo attorno al pugno. Mai lama di
  traverso né pomolo nel polso.

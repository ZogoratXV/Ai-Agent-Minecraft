# Lezioni apprese (stile "rpg_armi")

Versione riordinata il 2026-11-30: le lezioni superate o sostituite sono state tolte (l'elenco completo, con date e tentativi falliti, è in
`lessons.archive.md`, che l'agente non carica). Le voci marcate **[CLIENTE]** sono decisioni del cliente e vincolano. Le voci **[DA CONFERMARE]**
sono tecniche dell'artista che il cliente non ha ancora approvato esplicitamente. Se due voci sembrano contrastare, vale quella più specifica.

## 1. Decisioni del cliente (vincolanti)

- **[CLIENTE] Colori vivaci e saturi**, mai spenti. Legno caldo arancio-dorato (#6a2c26 #9a5230 #cd8745 #e8b366 #f5d48a), stoffa blu/indaco intensa
  (#2d2985 #4a4fd0 #6f8cf5), cristalli ciano/viola luminosi. Saturazione media ~0.6 va bene; il warning "palette" del validatore è accettato. Le rampe
  automatiche ad alto contrasto spingono il legno verso rosso/giallo acido: per il legno definisci i 5 toni a mano.
- **[CLIENTE] Scala in mano.** Non applicare la media dello stile (2.8 blocchi): armi base/novizio e bastoni arrivano a spalla/testa (1.6–1.9 blocchi).
  Bastone di ~43 unità: thirdperson 0.65, firstperson 0.6, gui 0.48 ruotato -45° su z, ground 0.4. Arma finale a due mani ~2.0–2.25 blocchi
  (spada a una mano thirdperson ~0.57, spadone ~0.75: le proporzioni si fanno con la scala di display, non con le misure del modello, che deve
  restare dentro -16..32).
- **[CLIENTE] Presa.** La mano stringe il CENTRO della fascia di stoffa/cuoio dell'impugnatura. Se l'impugnatura non è a y=8 compensa con
  display.translation y: la formula (8 − y_centro) × scala lascia la fascia mezza sotto il pugno, servono ~+2 unità in più (grip a y=4, scala 0.65 → y ≈ 4.8).
  Controlla sempre il render "in mano": sotto il pugno deve sporgere solo il bordino inferiore.
- **[CLIENTE] Bastoni/aste PULITI**: niente rametti, foglie o nodi modellati. Decorazione solo sulla testa (cristallo + radici/artigli) e sulla fascia
  dell'impugnatura; le venature del legno sono solo dipinte.
- **[CLIENTE] Punte delle lame sempre con cubi ruotati a 45°**, mai con scalini trasparenti nella texture (bordo seghettato rifiutato).
- **[CLIENTE] La punta deve combaciare con la lama** (spadone di bronzo, 2026-11-30: "più fina e un pelo sporgente"): lo stesso SPESSORE della lama e,
  all'altezza della spalla, larghezza del rombo = larghezza della lama (né più larga né più stretta). Larghezza del rombo alla spalla = 2·(s·√2/2 −
  |spalla − centro|). `auto_checks` lo verifica: eseguilo sempre.
- **[CLIENTE] Lame a fasce verticali pulite** (filo quasi bianco di 1px, tono medio, anima/scanalatura più scura, senza puntinato). Niente macchie,
  mimetico o marmorizzazione. Eccezione richiesta: il tier al crogiolo è un damascato, ma fatto SOLO con l'op `flow` (vedi §3).
- **[CLIENTE] Tier al crogiolo: TUTTA la spada in grigio netherite** (lama, elsa, quillons, ghiere, pomolo), niente giallo/ottone/oro, niente puntini sulla
  lama, scanalatura quasi nera. Più scura dell'acciaio normale, antracite caldo-neutro, non azzurro.
- **[CLIENTE] Punte a strisce diagonali (mithril)**: le strisce si fermano all'apice, non lo superano né si incrociano a X.
- **[CLIENTE] Oricalco v3 (arma finale)**: spadone a due mani con le forme slanciate e angolari della spada di BRONZO e contrasto forte. Bocciati: colori
  pallidi/smorti, rame-rosato + turchese, forme a blocchi (ottagoni, aureole, barre dritte), guardia a piume a ventaglio.
- **[CLIENTE] Lama piatta "a cubo unico"** (bronzo, 2026-11-28): niente listello/anima/strati sulla lama, tutta la profondità solo in texture.
- **[CLIENTE] Texture dello scudo di bronzo**: la v1 con piastra martellata a puntini, riflessi a strisce diagonali staccate e rivetti a puntini è stata
  bocciata. Scudi e piastre si dipingono come le lame, a fasce pulite (vedi §3).

## 2. Costruzione

- **Densità.** Le spade "paladin" seguono Paladin_Sword: 2 px/unità (texture 128×128). Il validatore segnala la mediana 1.27: scelta voluta. Usa multipli di
  0.5 (0.25 sui cubi ruotati) per evitare mixel.
- **Z-fighting fra cubi ruotati e dritti.** Sposta il cubo ruotato di 0.125 in z (from/to e pivot) tenendo lo stesso spessore, così la faccia sta fra il
  pezzo sotto e quello sopra. Per le lame a strati usa spessori diversi in scala 0.5 (filo piano 0 → punta filo 0.5 → listello 1 → punta listello 1.5 → anima
  2 → punta anima 2.5), centrati su z=8. Vale anche per la guardia (gola 3 e nucleo 2.5 più spessi dell'anima). Limite Java: from/to ≤ 32 e ≥ -16 anche per
  le punte ruotate e i pomoli a stella (abbassa il modello di 0.5 e compensa display.translation y).
- **Lama a cubo unico + punta** [DA CONFERMARE]: lama 5×L×1 (10 px); punta = cubo di lato 3.5 ruotato 45° su z, spesso 1, centrato sulla spalla e spostato
  di 0.125 in z; nascondi down e west; la metà inferiore del rombo si cancella con `erase`. Larghezza lama e lato del rombo vanno scelti insieme: il rombo va CENTRATO
  SULLA SPALLA e la lama deve essere larga almeno quanto la sua diagonale: lato 3.5 → diagonale 4.95 → lama larga 5 (verificato dal cliente sullo spadone e dall'approvata).
  Con lama 4.5 e centro sotto la spalla (spalla − 0.225) il punto più largo del rombo cade dentro la lama e sporge dai fianchi di 0.225: errore commesso e
  rilevato dal revisore il 2026-11-30, da non ripetere. Evita 5.5 e 4 con lato 3. `auto_checks` ora lo segnala.
- **Lama facettata a strati** (tier acciaio): filo piano spessore 0 (largo 4), listello 3×1, anima 2×1.5; punte a rombi ruotati di lato 2 e 1.5 (non 2.83/2.12,
  danno mixel). Raccordo guardia-lama: due pezzi 1×4×2 ruotati ±22.5 che convergono verso l'alto (la "gola").
- **Punte a strati a fasce di 1px** (adamantite, filo 5 / listello 4 / anima 3): rombi di lato 4, 3, 2.5 con centri 29.672 (spalla 30), 29.621 e 29.268 (spalla
  29.5); nascondi down e west del rombo del listello. Un rombo terminale di lato uguale allo spessore del braccio ruotato va in z-fighting: usa un lato diverso.
- **Lama rastremata continua**: 4 segmenti per strato (filo piano 0, listello 1, anima 2); ogni strato si restringe di 0.25 per lato alla STESSA quota
  (es. 2/9.5/16.5/23.5/30). Nascondi 'up' su tutti i segmenti dell'anima e 'down' sui superiori. Apice del rombo = spalla + metà larghezza; centro = spalla − (D − w)/2.
- **Punta lunga a 22.5° (mithril)**: lama a larghezza costante fino alla spalla, punta a COPPIE di fasce larghe 0.5 ruotate ±22.5, una coppia per strato
  (spessori 0.5 / 1.5 / 2.5); ogni fascia sinistra spostata di 0.125 in z; lunghezza L = multiplo di 0.5 appena sotto d/sin22.5 (filo 5.5, listello 4.5, anima
  3.0); apice chiuso da un rombino 45° di lato 0.5 (spessore = striscia + 0.5). Controlla con render zoom su fronte, lato e 3/4.
- **Guardia dell'oricalco v3**: V con ali ruotate di 22.5 su due livelli paralleli, ala alta più lunga (6) in platino, bassa più corta (4.5) in grafite con 'up'
  nascosto; terminali a rombo sottili (spessore 1); castone a rombo con gemma che lascia 1px di anello; pomolo a stella (rombo + gemma + 2 speroni + punta).
- **Spadone** [DA CONFERMARE]: impugnatura ~9 divisa in due zone da un anello, lama ~26 + punta, ricasso dipinto senza filo chiaro.
- **Scudo** [DA CONFERMARE]: forma a goccia = rettangolo + punta a rombo ruotato 45° (lato 8.5, spessore 0.5 dentro la piastra). Fronte a nord, maniglia a sud.
  Display come il vanilla: thirdperson destra e sinistra rot [0,-90,0] transl [4,-4,4] (y -5.5 se l'impugnatura è 1.5 sopra il centro); firstperson rot [0,0,-5]
  scala 1.25 transl ≈ [-1.1,-11.4,-2.5]; gui rot [15,155,5] scala 0.6; fixed scala 0.55; ground rot [0,180,0] scala 0.25. Bordi diagonali definiti nel frame del
  pivot del rombo, con lunghezze multiple di 0.5 che si toccano senza sovrapporsi.
- **Impugnatura**: fasce orizzontali cuoio/cordino (le diagonali sembrano un bastoncino di zucchero); 1.5×1.5 con anelli 2×0.5×2.

## 3. Texture

- **Metallo di un solo colore** (tier bronzo): sezione romboidale, lato sinistro chiaro (filo bz5, smusso bz4), destro in ombra (2–3 colonne scure); AO solo nelle
  ultime 2–4 righe contro la guardia (più alta = macchia di ruggine). Non usare l'op `shade` sulle lame lunghe (bande orizzontali). Guardia/pomolo in una
  rampa separata più scura. Anima in toni medio-scuri (bz2/bz1, scanalatura bz0 corta): il tono più scuro su più di 1 colonna fa sembrare la lama arrugginita.
- **Fasce della lama a cubo unico su 9 px** [DA CONFERMARE]: '543213214' (filo bz5, smusso bz4, piatto bz3, scanalatura bz2/bz1/bz3, ombra bz2/bz1, filo destro
  bz4); in cima '543342214'. Scanalatura che finisce a punta 3–5 righe sotto la spalla; 2 riflessi diagonali corti. Rombo della punta: north apice (0,0),
  triangolo u+v≤6; south apice (6,0), triangolo u≥v; fianco east bz4, west bz2.
- **Damasco fatto bene (crogiolo)**: SOLO con `flow` su base scura (anima nt2 #322d2e; flow colors [nt4 #7a726b, nt5 #b3ada5], spacing 3, amplitude 1.0,
  wavelength 24, margin 0, solo north/south dell'anima, larga ≥ 6 px). Spacing 2.5 sembra corteccia, wavelength 40 gessato. Filo e listelli a fasce pulite
  (listello nt3, colonna destra nt2). Rampa netherite: #141217 #211d21 #322d2e #4a4442 #7a726b #b3ada5 (#d2ccc3 solo per pochi riflessi); impugnatura cuoio
  bruno-violaceo (#2a1b28 #4a2f43 #6b4a60) con intreccio a rombi grigio. Warning su luminosità/saturazione/palette attesi e accettati.
- **Cristalli (siderale)**: `flow` spacing 3, amplitude 1, wavelength 12, colori [medio, chiaro] su base quasi nera. Le diagonali a mano fanno una cotta di maglia
  (da evitare); amplitude 0.3 dà solo un gessato. Argento: corpi sul tono medio (ag2), chiari solo sul bordo in luce.
- **Adamantite**: accento cremisi su netherite, intarsio di 1px cr2/cr1 nelle due scanalature ai lati della nervatura (ag3/ad4), ripetuto su gemme, canale delle
  ali, collare e cordino. Fascia colorata del listello: lato in luce un tono più chiaro, in ombra almeno cr2 (cr1 sparisce).
- **Oricalco v3**: rampa platino con ombre viola-grafite (#1d1526 #3a2e46 #685d70 #a39a9f #d3cabc #f0ebdf #fffdf6) ottenuta mappando gli indici della rampa
  del bronzo; fronte lama: filo pt6 | listello pt4 | anima [pt3, pt1, ametista 1px, pt0] | listello pt2 | filo pt5; guardia/pomolo in rampa grafite separata.
  Ametista (#7130b0 #9a55dd #c592f5) SOLO su gemme, intarsio di 1px e fasciatura: un canale largo 2px trasforma la lama in una striscia viola.
- **Piastre e scudi a fasce pulite** [DA CONFERMARE]: (1) metà sinistra un tono sopra la destra, divise dalla nervatura centrale (sx bz5/bz4, dx bz2/bz1);
  (2) gradiente dall'alto verso la punta a bande intere (sx bz4→bz3→bz2, dx bz3→bz2→bz1); (3) un solo riflesso bz5 corto nel campo in luce; (4) cornice incisa di
  1px a 3px dal bordo, due toni sotto; (5) bordo rialzato largo 3px (alto/sinistra: bz5, bz3, bz2; basso/destra: 421/321); (6) rivetti 2×2 (luce | due toni |
  ombra), umbone a rombi concentrici con AO solo in basso a destra; (7) retro in assi gb2 con giunti gb1 e un filo gb3 dopo ogni giunto. Sulle facce ruotate a
  45° niente giunti (diventano zig-zag): tinta unita.
- **Rombi ruotati di 45°**: luce in alto a sinistra sulla faccia north e lo stesso pattern specchiato sulla south (nella vista frontale +x sta a sinistra).
- [DA CONFERMARE] Lama a cubo unico stretta, 7 px (pugnale di bronzo): fasce '5430213' (scanalatura bz0 centrale di 1px, in cima '5433213' ×3 e '5431213' per la punta della scanalatura), AO '4320102' sulle ultime 3 righe. Rombo della punta 5×5: north '53333/5311./543../54.../5....', south '55555/.4443/..313/...13/....3'. Impugnatura corta: tieni ~1/3 di cuoio scuro visibile (righe in alto e in basso) come sulla spada, altrimenti il rosso domina. _(2026-11-30)_
- [DA CONFERMARE] Lama a cubo unico di bronzo da 9 px: con la ricetta '543213214' la scanalatura (bz2/bz1) sparisce a distanza di gioco e la lama sembra arancio uniforme. Usa '543203214' (anima della scanalatura bz0 su UNA sola colonna, come la spada approvata), chiusa a punta: in cima '543332214' x3, poi '543322214', '543312214', una riga con bz1 al centro e poi bz0. Niente pixel bz4 isolato al centro della cima: insieme alla luce della punta fa due riflessi staccati. _(2026-11-30)_

## Impugnatura in mano (cliente, spada bronzo team)
- Il render "in mano" segue la catena reale di Minecraft (braccio alzato 18°, item +Y = in avanti; verificato sui valori della spada vanilla: punta in avanti, leggermente in alto). Con display rotazione [0,-90,0] una lama dritta punta in avanti ~18° in alto, NON verso l'alto.
- Presa classica: rotazione destra [0,-90,-10] / sinistra [0,90,10] (lama ~28° in alto) e traslazione T = (0, 12.5·s·cos10°, 12.5·s·sin10°) con s = scala, così il centro dell'impugnatura (y≈-4.5) cade nella mano. Spada 0.57: T = (0, 7.02, 1.24); spadone 0.75: T = (0, 9.23, 1.63).
- Scudo tenuto: rotazione [-108,180,180] (sinistra [-108,-180,-180]), traslazione (0, 2.96, -4.64) per uno scudo con maniglia a z=11.5..13 e scala 1: piatto verticale, faccia in avanti, maniglia nella mano. Con rotazione 0 lo scudo si tiene come un vassoio orizzontale.
- [DA CONFERMARE] Scudo a goccia (punta = rombo 8.5 ruotato 45°, centro sulla base della piastra): sulla faccia north della punta la metà visibile è il triangolo u+v≥16 (apice in basso = (16,16), lato sx in vista = v>u), sulla south è u≤v. Non mettere confini di colore lungo diagonali locali (u=v o u+v=cost): diventano dentelli/puntini nel render (un AO 1px accanto alla nervatura sulla punta è stato tolto per questo). Bande, filetti e intarsi vanno paralleli ai bordi del rombo (righe o colonne locali). Un filetto a 2 px dall'orlo sulla piastra (colonne 4 e 19 di 24) prosegue senza scalino nella riga 13 / colonna 13 della punta. _(2026-12-01)_
- [DA CONFERMARE] Piastre/scudi "ricchi" (richiesta cliente stile Hooded Seraph, 2026-12-01): rampa metallo di 9-11 toni con hue-shift (ombre prugna #2b1120…, luci crema #fff0bc); la piastra si divide in 4 bande orizzontali per metà (metà sinistra un tono sopra la destra) e OGNI banda riceve un proprio `flow` verticale (spacing 3, amplitude 0.8, wavelength 30, margin 0, stesso seed) con due MEZZI TONI inventati fra la banda e i toni vicini: grana continua a contrasto bassissimo. Il flow con colori #rrggbbaa NON si fonde (scrive il colore pieno), quindi usa mezzi toni opachi. L'op `feathers` su una piastra 24x30 diventa poltiglia: le ali si disegnano a mano con `pattern`, cioè bordo d'attacco curvo chiaro (g5/g4) in alto, una fila di copritrici, 3 remiganti separate da linee scure g1, punte che si fermano 1 px sopra l'umbone, con 1 px di bronzo in ombra + 1 px AO fra ala e umbone. Penne verticali con le punte staccate in alto si leggono come un pettine o canne d'organo. Barbe tutte lunghe uguali sembrano una scala: vanno accorciate verso la punta. I rivetti a cubo si tolgono con `erase` su tutte le facce (warning di trasparenza atteso). _(2026-12-01)_
- [DA CONFERMARE] Punta a rombo di una lama a cubo unico: le fasce si ricavano dalla ricetta delle righe alte della lama (c0..c6, con la scanalatura già chiusa) con t = distanza dal filo sinistro / somma delle distanze dai due fili. Rombo 5x5 → north ['A c6 c6 c6 c6', 'c0 c3 c4 c5 .', 'c0 c2 c3 . .', 'c0 c1 . . .', 'c0 . . . .'], south ['c0 c0 c0 c0 A', '. c1 c2 c3 c6', '. . c3 c4 c6', '. . . c5 c6', '. . . . c6'], con A = apice = c0; la lama usa lo stesso pattern su north e su south. La ricchezza 'scudo D' su una lama stretta (7 px) si ottiene SENZA flow: rampa a 11 toni + una striscia verticale lunga di mezzo tono (h78 sul piatto, h45 sull'ombra) per 9-10 righe = grana a contrasto bassissimo, pulita. Sul pugnale: oro (g) per guardia e pomolo, bronzo (d) per lama e ghiere; a confronto, lame dorate o brunite perdono il contrasto con la guardia oppure sembrano arrugginite. _(2026-12-01)_ _(2026-12-01)_
- [DA CONFERMARE] Pomolo a disco piatto (cubo largo e basso, es. 2.5x1.5x2.5 = facce laterali 5x3): riga alta = smusso in luce (g5, angoli un tono sotto), riga centrale = corpo con un riflesso a 1 px dal bordo in luce, riga bassa = smusso in ombra (g1/g0, più scuro in basso a destra); east in luce e west in ombra; north con la luce a sinistra e south specchiata. Se sopra c'è una ghiera della stessa larghezza, scurisci la sua riga bassa (gola) o disco e ghiera si fondono in un unico blocco. Impugnatura corta (3x7) con due anelli: cuoio scuro sopra e sotto, cordino rosso fra gli anelli, 1 riga di AO sotto ogni anello. _(2026-12-01)_
- [DA CONFERMARE] Arco ricurvo java_block (frassino_arco, 2026-12-01): arco nel piano XY con l'impugnatura a (8,8,8), flettenti fatti di catene di segmenti 1.5x1.5 (∓22.5 L7 dal riser, poi ∓45 L4 allungato di 0.5 dentro il precedente così il cuneo esterno della giuntura si chiude, poi un segmento dritto dentro il puntale); il segmento a 45° va spostato di 0.125 in z perché le sue facce north/south si sovrappongono a quelle del segmento precedente (z-fighting). La corda dritta deve toccare solo i puntali: il punto più esterno dei flettenti va messo sui puntali (niente vero recurve verso l'esterno, altrimenti la corda attraversa il legno). Display provvisorio arco verticale: thirdperson rot [0,-90,-72], transl [0,-1.5,0], scala 0.65. _(2026-12-01)_
- [DA CONFERMARE] Gemma a rombo (cubo ruotato 45° su z) 6x6: sulla north l'angolo locale (0,0) è l'apice IN ALTO e la colonna 0 è il lato in alto a SINISTRA nella vista frontale; sulla south (0,0) è l'apice SINISTRO e la riga 0 è il lato in alto a sinistra. Per la luce in alto a sinistra: north 'W33332/4W3321/443211/442211/432210/322200', south = trasposta 'W44443/3W4432/333222/332222/321110/211100' (rampa r0..r4 + rw). Confini solo lungo righe/colonne locali (rombi concentrici), niente diagonali locali. Aste di legno strette (facce 3-4 px): smusso chiaro sulla colonna sinistra e ombra sulla destra, vena con `flow` limitato alle 2 colonne centrali (rect largo 2, spacing 3, amplitude 0.6-0.7, wavelength 22-28, mezzi toni a bassissimo contrasto), AO 2 righe contro ghiere/collo. (2026-12-01) _(2026-12-01)_
- [DA CONFERMARE] Flettenti d'arco larghi 3 px (frassino_arco, 2026-12-01): il `flow` non ci sta, quindi la vena va disegnata a mano con `pattern`. Una sola stringa di righe per segmento ('653' = luce|corpo|ombra, '643' = vena di mezzo tono, '632/542' = nodo morbido, '432' = riga di AO alla giuntura) e tre `key` diverse: north/south (la south con le righe specchiate), east un tono più chiaro, west un tono più scuro. Così le facce restano coerenti e cambiare variante vuol dire cambiare la key. Per il frassino chiaro la luce del bordo deve essere w7 (non w6): con contrasto basso a distanza l'arco sembra beige piatto accanto a spada e scudo. Riga di AO alle giunture a w4/w3/w2: w3/w1/w0 fa bande nere. Il miele + bronzo standard perde contrasto: il bronzo va abbassato di 1–2 toni o separato con una gola incisa d0/d1. _(2026-12-01)_
- [CLIENTE] Facce laterali (east/west) dei flettenti/aste strette da 3 px (frassino_arco, 2026-12-01): solo fasce pulite luce|corpo|ombra per tutta la lunghezza, UN solo nodo morbido per segmento ('LHS','BHD','LHS' con H = mezzo tono sul corpo, D = ombra più scura; sui segmenti corti solo 'LHS' x2), riga di AO 'HSD' solo alle giunture. Le vene e i nodi ripetuti della faccia north copiati sui lati sembrano puntini sparsi. East un tono più chiara (es. w7|w6|w4) ma MAI il tono più chiaro della rampa (w8): east w8|w7|w5 è stato bocciato come 'bianco su bianco'. West un tono più scura (w5|w4|w2). Corda di 1 px per faccia: east chiara, north/south tono medio, west in ombra, 2-3 righe di AO dove esce dai puntali. _(2026-12-01)_
- [DA CONFERMARE] Aste con un tratto storto (cubo ruotato 22.5 su z con fascetta sul giunto, frassino_bastone T1, 2026-12-02): se il tratto storto ha la stessa larghezza del fusto, dipingilo con la STESSA ricetta di colonne del fusto (north: luce|corpo|vena|ombra, south specchiata) e la vena sulla stessa colonna ai due lati del giunto, così legge come un unico legno; al massimo una deriva morbida di 1 colonna a metà tratto. AO di 1-2 righe sopra e sotto la fascetta e sotto il cappuccio. Su un T1 bastano rampa legno di 6 toni, vena di mezzo tono e lati (east/west) a fasce pulite senza vena. _(2026-12-02)_
- [DA CONFERMARE] Bastoni nodosi a segmenti larghi 4 px (frassino_bastone, 2026-12-02): la corteccia si dipinge a mano con `pattern`. Colonne luce|corpo|corpo|ombra, e fessure scure lunghe 3-5 righe nelle colonne centrali che a volte scendono di una colonna (mai pixel isolati). Le facce east/west hanno un disegno diverso da quello della north, altrimenti le fessure si allineano tutte alla stessa altezza. Il gradiente si fa per segmento (base 1 tono più scura, rami giovani 1 tono più chiari e quasi senza fessure). L'AO va solo sulla riga che tocca un altro materiale. Nelle pieghe legno-legno usa un tono più chiaro e solo sul segmento sotto: due righe scure che si incrociano formano una X nera. Il nodo è un anello chiaro a rombo con angoli di mezzo tono e il cuore scuro; un anello quadrato chiaro sembra un bullone. La corteccia fitta a creste alternate su 4 px (variante noce) a distanza diventa una scacchiera. _(2026-12-02)_

# Texture brief — frassino_bastone (java_block, 2 px/unità, texture 64x64, 20 cubi)

## Cosa vuole il cliente
- Bastone di frassino con finiture in bronzo, set "frassino" (gemello di frassino_arco), compatibile col set bronzo (bronzo_spada, bronzo_pugnale).
- Contrasto NETTO bronzo / legno chiaro. Colori vivaci e saturi (lezione cliente). Niente puntinato, niente rumore casuale: venature del legno come brevi linee verticali intenzionali, solo dipinte (asta PULITA, niente nodi).
- Punto focale: la gemma rossa a rombo nella corona.

## Zone e cubi
| Materiale | Cubi | Note |
|---|---|---|
| Legno di frassino (chiaro, caldo) | shaft_up (2x11.5, facce 4x23 px), shaft_low (1.5x13.5, facce 3x27 px) | facce lunghe e strette: venatura verticale a 1 px, luce a sinistra/ombra a destra; AO 1–2 righe sotto/sopra le ghiere. Asta affusolata: la parte bassa è più sottile (3 px), tienila semplice. |
| Bronzo (rampa d del pugnale) | ferrule_top, ferrule_bot (3x1x3, lati 6x2), butt_ring (lati 5x2), crown_neck (lati 5x2), crown_collar (3x1.5x3, lati 6x3), butt_spike (rombo 3x3) | ghiere come bronzo_pugnale: riga alta chiara, riga bassa in ombra. Sotto crown_neck gola scura per staccare dal legno. |
| Bronzo – corona a mezzaluna | arm_low_l/r (ruotati ±45, 1x3.5x1.5 → north 2x7), arm_mid_l/r (1x3x1, north 2x6), arm_tip_l/r (ruotati ∓22.5, 1x2x0.5 → north 2x4) | facce minuscole (2 px di larghezza): solo 2 colonne, luce sul lato esterno-alto, ombra all'interno verso la gemma. Spessore che cala verso le punte (1.5 → 1 → 0.5). |
| Foglie di frassino in bronzo | leaf_l, leaf_r (rombi 1.5 ruotati 45°, spessore 0.5, north/south 3x3) | MINUSCOLE: 3x3 px. Una nervatura centrale scura di 1 px lungo la diagonale verticale NO (diventa puntino): meglio metà luce / metà ombra come i rombi del set (luce in alto a sinistra su north, specchiato su south). Usare eventualmente un bronzo leggermente più verde/oro per distinguerle. |
| Cuoio (bordeaux/bruno scuro) | grip (2x9, facce 4x18 px; visibile y 4..12) | fasce ORIZZONTALI (no diagonali), cuoio scuro l0..l3 + fasce rosse dipinte fra i due anelli; il pugno sta al centro (y=8, riga ~9 della faccia). Tieni ~1/3 di cuoio scuro visibile sopra e sotto. |
| Rosso (fasce) | wrap_a, wrap_b (2.5x0.5x2.5, lati 5x1) | riga unica: r4 r3 r3 r2 come il pugnale; up r3 con bordo r4. |
| Gemma rossa | gem (rombo 3x3 ruotato 45°, spessore 2; north/south 6x6, lati 4x6) | unico colore davvero saturo; faccette a rombi concentrici, luce in alto a sinistra (rw/r4), ombra in basso a destra (r1/r0). Solo la metà superiore del rombo e i fianchi si vedono bene; l'angolo basso tocca il collare. |

## Palette suggerita (dal set)
- Legno (lezione cliente, toni a mano): #6a2c26 #9a5230 #cd8745 #e8b366 #f5d48a — base #e8b366, frassino = toni alti della rampa.
- Bronzo (bronzo_pugnale): d0..dA #2b1120 #45182a #622330 #823232 #a14530 #bd5c31 #d57636 #e69340 #f2b052 #fad07a #fff0bc.
- Cuoio: #160b12 #28141c #3e2026 #583030 #74443a. Rosso: #3d0a20 #6e1028 #a81c34 #e0383e #ff7a62 #ffe2d0.
- Attenzione: legno chiaro e bronzo sono entrambi arancio-caldi; il contrasto va dato col VALORE (bronzo più scuro/rossastro sui corpi, legno più chiaro e giallo) e con i riflessi quasi bianchi solo sul bronzo.

## Tele / UV
- Nessuna tela condivisa (uvGroup). Arms/leaves L e R hanno UV separate: dipingile specchiate (pattern speculari).
- Facce nascoste: up/down delle aste e dell'impugnatura, down dei bracci della corona, up di butt_spike e crown_neck.

# Texture brief — bronzo_spada_t1 (spada di bronzo a una mano, TIER 1)

**Cliente**: T1 = SEMPLICE e sobria. Le versioni rpg2 (gemme, penne, intarsi) sono state bocciate perché "troppo arricchite". Bronzo + cuoio + UN solo accento piccolo. Lama a fasce verticali pulite, niente puntinato, niente rumore casuale, niente outline neri. Guardia leggibile e a CONTRASTO con l'impugnatura.

Texture 64x64, 2 px/unità, 12 cubi. Colori attuali = blockout piatto (da sostituire).

## Zone e facce (rect = [x,y,w,h] px)
| Materiale | Cubi / facce | Dimensioni |
|---|---|---|
| Lama bronzo (rampa b) | blade north [2,0,7x48], south [11,0,7x48]; east [0,0,2x48] (luce), west [9,0,2x48] (ombra) | GRANDE: faccia principale 7x48 |
| Punta | blade_tip north [46,50,5x5], south [53,50,5x5], east [44,50,2x5], up [46,48,5x2]; west/down nascoste | rombo 5x5 a 45°, spostato 0.125 in z: cancellare con `erase` la metà inferiore (vedi lezioni: north triangolo u+v≤4 con apice (0,0), south u≥v con apice (4,0)) |
| Nucleo guardia (bronzo scuro/patina, rampa d o g scurita) | guard_core: north [39,5,7x7], south [51,5,7x7], east [34,5,5x7], west [46,5,5x7], up [39,0,7x5], down [46,0,7x5] | rombo 45°: in locale il quadrato 7x7 si vede come rombo |
| Accento (UNA sola gemma minuscola, rosso) | dipinta sul centro di guard_core north/south (ora quadrato 3x3 a [2,2] = rombo piccolo nel mondo) | Non c'è un cubo gemma: tenerla 3x3 o anche 2x2, cornice bronzo di 1 px |
| Ali della guardia (stesso metallo del nucleo) | wing_in_l (UV condivise con wing_in_r specchiata): north [3,61,8x3], south [14,61,8x3], up [3,58,8x3], down [11,58,8x3], west [11,61,3x3] — wing_out_l (condivise con _r): north [44,60,5x3], south [51,60,5x3], up [44,58,5x2], down [49,58,5x2], west [49,60,2x3] | PICCOLE: alte 3 px. Bastano luce sopra (riga 0) / corpo / ombra sotto (riga 2); punta west un tono più chiara |
| Ghiera + anelli (bronzo chiaro/oro, rampa g) | ferrule: sides [20..44,54, 6x3 ciascuna], up [26,48,6x6], down [32,48,6x6]; ring_a (=ring_b): sides 5x1 a y=63, up [27,58,5x5], down [32,58,5x5] | anelli alti 1 px: un solo tono per faccia (east chiaro, west scuro) |
| Impugnatura cuoio (rampa l + cordino c) | grip north [22,4,4x16], east [18,4], west [26,4], south [30,4] (4x16 ciascuna), down [26,0,4x4] | 2 fasce di avvolgimento ORIZZONTALI (no diagonali "a bastoncino di zucchero"); 1 riga AO sotto ghiera e anelli. Le righe 5 e 12 (dall'alto) sono sotto gli anelli |
| Pomolo (stesso metallo della guardia) | pommel: north [5,53,5x5], south [15,53,5x5], east [0,53,5x5], west [10,53,5x5], up [5,48,5x5], down [10,48,5x5] | rombo 45°, luce in alto a sinistra sulla north, specchiata sulla south |

## Palette suggerita (dalle lezioni, già approvata sulla spada di bronzo)
- Lama b: #4a1f30 #8c3a2c #c4612f #e8933c #f8c164 #fff2c0. Ricetta 7 px a cubo unico (lezioni §3): '5430213' con scanalatura corta, in cima '5433213'; AO '4322102'/'4321102' nelle ultime 2–3 righe. Rombo della punta: north '53333/5321./533../54.../5....', south '55555/.4333/..323/...13/....3'.
- Guardia/pomolo: bronzo scuro d (#26142a #4a2534 #6e3a38 #9a5a40 #c8844e) → deve staccarsi sia dalla lama chiara sia dal cuoio scuro: corpo d3/d4 con luce d4 e ombra d1.
- Ghiera/anelli: oro g4/g5 (#f8c164 #fff2c0) con ombra g2.
- Cuoio: #170f1c #2b1a26 #43282e #5e3a36; cordino rosso #9a1e34 #d6343c (stesso rosso dell'accento) SOLO su 1-2 fasce.
- Accento: #5a1230 #d6343c #ff6a55 (1 px di luce).

## Note
- Niente `shade` sulla lama (bande orizzontali). Niente `flow`: T1 sobrio.
- Le facce mirror (ali destre, ring_b) riusano le UV: dipingi solo le sinistre / ring_a.
- Warning "rumore 0" del validatore = blockout piatto, sparirà con la texture.
